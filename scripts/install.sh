#!/bin/bash
# Exit immediately on error, on undefined variables, and on error in pipelines
set -euo pipefail

# --------------------------------------------------------------------------------
# Variables
REPO_URL="https://github.com/andrewmzhang/free-sleep/archive/refs/heads/deploy.zip"
ZIP_FILE="free-sleep.zip"
REPO_DIR="/home/dac/free-sleep"
SERVER_DIR="$REPO_DIR/server"
USERNAME="dac"

# --------------------------------------------------------------------------------
# Argument parsing (runs before anything is stopped or changed)
usage() {
  cat <<EOF
Usage: $(basename "$0") [-h] [--repo-url URL]

Install or reinstall free-sleep.

Options:
  -h, --help        Show this help message and exit
  --repo-url URL    Download the free-sleep archive from URL
                    (default: $REPO_URL)
EOF
}

while [ $# -gt 0 ]; do
  case "$1" in
    -h|--help)
      usage
      exit 0
      ;;
    --repo-url)
      if [ $# -lt 2 ] || [ -z "$2" ]; then
        echo "Error: --repo-url requires a URL." >&2
        usage >&2
        exit 1
      fi
      REPO_URL="$2"
      shift 2
      ;;
    --repo-url=*)
      REPO_URL="${1#--repo-url=}"
      if [ -z "$REPO_URL" ]; then
        echo "Error: --repo-url requires a URL." >&2
        usage >&2
        exit 1
      fi
      shift
      ;;
    --)
      shift
      break
      ;;
    *)
      echo "Error: unknown option: $1" >&2
      usage >&2
      exit 1
      ;;
  esac
done

# Stop both services before replacing code or touching the database. Restore them on failure too.
services_to_restore=""
restore_services() {
  for service_name in $services_to_restore; do
    systemctl start "$service_name" || true
  done
}
trap restore_services EXIT
for service_name in free-sleep-stream free-sleep; do
  if systemctl is-active --quiet "$service_name"; then
    services_to_restore="$service_name $services_to_restore"
    systemctl stop "$service_name"
  fi
done

# --------------------------------------------------------------------------------
# Download the repository
echo "Downloading the repository..."
curl -L -o "$ZIP_FILE" "$REPO_URL"

echo ""
echo "Unzipping the repository..."
# Extract into a fresh temp directory so the archive's top-level directory name can be
# found without parsing the zip listing (device unzip is BusyBox, which lacks -Z).
STAGING_DIR="$(mktemp -d)"
unzip -o -q "$ZIP_FILE" -d "$STAGING_DIR"
STAGED_ENTRIES="$(ls -A "$STAGING_DIR")"
if [ -z "$STAGED_ENTRIES" ] || [ "$(printf '%s\n' "$STAGED_ENTRIES" | wc -l)" -ne 1 ]; then
  echo "Error: expected exactly one top-level directory in $ZIP_FILE." >&2
  rm -rf "$STAGING_DIR"
  exit 1
fi
STAGED_REPO_DIR="$STAGING_DIR/$STAGED_ENTRIES"
echo "Removing the zip file..."
rm -f "$ZIP_FILE"

# Move any existing install aside instead of deleting it, so its node_modules and
# package-lock.json can be reused below. It is removed only after the install succeeds.
echo "Setting up the installation directory..."
PREVIOUS_BACKUP_DIR=""
if [ -e "$REPO_DIR" ]; then
  PREVIOUS_BACKUP_DIR="$(dirname "$REPO_DIR")/free-sleep-backup-$(date +%Y%m%d-%H%M%S)"
  echo "Backing up existing installation to $PREVIOUS_BACKUP_DIR..."
  mv "$REPO_DIR" "$PREVIOUS_BACKUP_DIR"
fi
mv "$STAGED_REPO_DIR" "$REPO_DIR"
rmdir "$STAGING_DIR"
chown -R "$USERNAME":"$USERNAME" "$REPO_DIR"

# Synchronize installed biometrics before restarting services. Old updaters also
# download this installer, so this repairs environments created before new dependencies.
if [ -x /home/dac/venv/bin/python ]; then
  sh "$REPO_DIR/scripts/install_python_packages.sh"
fi

# --------------------------------------------------------------------------------
# Install or update Volta
# - We check once. If it’s not installed, install it.
echo "Checking if Volta is installed for user '$USERNAME'..."
if [ -d "/home/$USERNAME/.volta" ]; then
  echo "Volta is already installed for user '$USERNAME'."
else
  echo "Volta is not installed. Installing for user '$USERNAME'..."
  sudo -u "$USERNAME" bash -c 'curl https://get.volta.sh | bash'
  # Ensure Volta environment variables are in the DAC user’s profile:
  if ! grep -q 'export VOLTA_HOME=' "/home/$USERNAME/.profile"; then
    echo -e '\nexport VOLTA_HOME="/home/dac/.volta"\nexport PATH="$VOLTA_HOME/bin:$PATH"\n' \
      >> "/home/$USERNAME/.profile"
  fi
  echo "Finished installing Volta"
  echo ""
fi


# --------------------------------------------------------------------------------
# Install (or update) Node via Volta
echo "Installing/ensuring Node 24.11.0 via Volta..."
sudo -u "$USERNAME" bash -c "source /home/$USERNAME/.profile && volta install node@24.11.0"

# --------------------------------------------------------------------------------
# Setup /persistent/free-sleep-data (migrate old configs, logs, etc.)
mkdir -p /persistent/free-sleep-data/logs/
mkdir -p /persistent/free-sleep-data/lowdb/

SRC_FILE="/opt/eight/bin/frank.sh"
DEST_FILE="/persistent/free-sleep-data/dac_sock_path.txt"

if [ -f "$DEST_FILE" ]; then
  echo "Destination file $DEST_FILE already exists, skipping copy."
else
  if [ -r "$SRC_FILE" ]; then
    echo "Found $SRC_FILE, searching for dac.sock path..."
    result=$(grep -oP '(?<=DAC_SOCKET=)[^ ]*dac\.sock' "$SRC_FILE" || true)
    if [ -n "$result" ]; then
      echo "$result" > "$DEST_FILE"
      echo "DAC socket path saved to $DEST_FILE"
    else
      echo "No dac.sock path found in $SRC_FILE, skipping write."
    fi
  else
    echo "File $SRC_FILE not found or not readable, checking for a dac.sock socket instead..."
    socket_found=""
    for candidate in /deviceinfo/dac.sock /persistent/deviceinfo/dac.sock; do
      if [ -S "$candidate" ]; then
        echo "$candidate" > "$DEST_FILE"
        echo "DAC socket path $candidate saved to $DEST_FILE"
        socket_found="true"
        break
      fi
    done
    if [ -z "$socket_found" ]; then
      echo "No dac.sock socket found at /deviceinfo/dac.sock or /persistent/deviceinfo/dac.sock, skipping write."
    fi
  fi
fi


# DO NOT REMOVE, OLD VERSIONS WILL LOSE settings & schedules
FILES_TO_MOVE=(
  "/home/dac/free-sleep-database/settingsDB.json:/persistent/free-sleep-data/lowdb/settingsDB.json"
  "/home/dac/free-sleep-database/schedulesDB.json:/persistent/free-sleep-data/lowdb/schedulesDB.json"
  "/home/dac/dac_sock_path.txt:/persistent/free-sleep-data/dac_sock_path.txt"
)

for entry in "${FILES_TO_MOVE[@]}"; do
  IFS=":" read -r SOURCE_FILE DESTINATION <<< "$entry"
  if [ -f "$SOURCE_FILE" ]; then
    mv "$SOURCE_FILE" "$DESTINATION"
    echo "Moved $SOURCE_FILE to $DESTINATION"
  fi
done

if [ -d /persistent/deviceinfo/ ]; then
  chown -R "$USERNAME":"$USERNAME" /persistent/deviceinfo/
fi

if [ -d /deviceinfo/ ]; then
  chown -R "$USERNAME":"$USERNAME" /deviceinfo/
fi

# Change ownership and permissions
chown -R "$USERNAME":"$USERNAME" /persistent/free-sleep-data/
chmod 770 /persistent/free-sleep-data/
chmod g+s /persistent/free-sleep-data/

# --------------------------------------------------------------------------------
# Install server dependencies

# Empty when there was no previous installation; the -f/-d checks below then fail safely.
BACKUP_PATH="${PREVIOUS_BACKUP_DIR:+$PREVIOUS_BACKUP_DIR/server/package-lock.json}"
NEW_PATH="$SERVER_DIR/package-lock.json"
NODE_MODULES_BACKUP="${PREVIOUS_BACKUP_DIR:+$PREVIOUS_BACKUP_DIR/server/node_modules}"
NODE_MODULES_NEW="$SERVER_DIR/node_modules"

echo "Reviewing npm dependencies for changes..."
if [ -f "$BACKUP_PATH" ] && [ -f "$NEW_PATH" ]; then
  BACKUP_HASH=$(sha256sum "$BACKUP_PATH" | awk '{print $1}')
  NEW_HASH=$(sha256sum "$NEW_PATH" | awk '{print $1}')

  echo "Backup hash: $BACKUP_HASH"
  echo "New hash: $NEW_HASH"

  if [ "$BACKUP_HASH" != "$NEW_HASH" ]; then
    echo "package-lock.json changed — running npm ci..."
    sudo -u "$USERNAME" bash -c "cd '$SERVER_DIR' && /home/$USERNAME/.volta/bin/npm ci"
  else
    echo "package-lock.json unchanged — restoring node_modules from backup..."
    if [ -d "$NODE_MODULES_BACKUP" ]; then
      mv "$NODE_MODULES_BACKUP" "$NODE_MODULES_NEW"
      chown -R "$USERNAME:$USERNAME" "$NODE_MODULES_NEW" || true
      echo "node_modules restored from backup."
    else
      echo "Backup node_modules not found, running npm ci instead..."
      sudo -u "$USERNAME" bash -c "cd '$SERVER_DIR' && /home/$USERNAME/.volta/bin/npm ci"
    fi
  fi
else
  echo "One or both package-lock.json files missing, running npm ci..."
  sudo -u "$USERNAME" bash -c "cd '$SERVER_DIR' && /home/$USERNAME/.volta/bin/npm ci"
fi
echo ""

# --------------------------------------------------------------------------------
# Run Prisma migrations (disabled)

# SRC="/persistent/free-sleep-data/free-sleep.db"
# DEST="/persistent/free-sleep-data/free-sleep-copy.db"
#
# backup_failed="false"
# if [ -f "$SRC" ]; then
#   echo "Verifying and backing up the database prior to migrations..."
#   # Under set -e a failing python3 would stop the install, so check its status explicitly and keep going
#   if ! python3 "$REPO_DIR/scripts/sqlite_maintenance.py" backup "$SRC" "$DEST" --checkpoint; then
#     backup_failed="true"
#     echo -e "\033[33mWARNING: Database backup failed; continuing without a pre-migration backup. \033[0m"
#   fi
# else
#   echo "Source database not found, skipping copying database."
# fi
#
# migration_failed="false"
#
# echo "Running Prisma migrations..."
# if sudo -u "$USERNAME" bash -c "cd '$SERVER_DIR' && /home/$USERNAME/.volta/bin/npm run migrate deploy"; then
#   echo "Prisma migrations completed successfully."
# else
#   migration_failed="true"
#   echo -e "\033[33mWARNING: Prisma migrations failed! \033[0m"
# fi

# Status flags are still read by the summary at the end of the script.
backup_failed="false"
migration_failed="false"


echo ""

# --------------------------------------------------------------------------------
# Create systemd service

SERVICE_FILE="/etc/systemd/system/free-sleep.service"

echo "Creating systemd service file at $SERVICE_FILE..."

cat > "$SERVICE_FILE" <<EOF
[Unit]
Description=Free Sleep Server
After=network.target

[Service]
ExecStart=/home/$USERNAME/.volta/bin/npm run start
WorkingDirectory=$SERVER_DIR
Restart=always
User=$USERNAME
Environment=PILLOW_URL=http://192.168.3.41:3000
Environment=NODE_ENV=production
Environment=LOG_LEVEL=warn
Environment=VOLTA_HOME=/home/$USERNAME/.volta
Environment=PATH=/home/$USERNAME/.volta/bin:/usr/local/bin:/usr/bin:/bin:/usr/local/sbin:/usr/sbin:/sbin

[Install]
WantedBy=multi-user.target
EOF

echo "Reloading systemd daemon and enabling the service..."
systemctl daemon-reload
systemctl enable free-sleep.service

echo "Starting free-sleep.service..."
systemctl start free-sleep.service

# Recover an enabled streamer even if it was already failing before the update.
if systemctl is-enabled --quiet free-sleep-stream.service; then
  systemctl reset-failed free-sleep-stream.service
  systemctl restart free-sleep-stream.service
fi

echo "Checking free-sleep service status..."
systemctl status free-sleep.service --no-pager || true
echo ""

# -----------------------------------------------------------------------------------------------------
# Create systemd service for updating

UPDATE_SERVICE_FILE="/etc/systemd/system/free-sleep-update.service"
echo "Creating systemd service file at $UPDATE_SERVICE_FILE..."

cat > "$UPDATE_SERVICE_FILE" <<EOF
[Unit]
Description=Free Sleep Updater
After=free-sleep.service

[Service]
Type=oneshot
ExecStart=/home/dac/free-sleep/scripts/update_service.sh
User=root
Group=root
KillMode=process
# Also capture logs at the unit level (append so your file grows)
StandardOutput=append:/persistent/free-sleep-data/logs/free-sleep-update.log
StandardError=append:/persistent/free-sleep-data/logs/free-sleep-update.log

EOF
# --------------------------------------------------------------------------------
# Graceful device time update (optional)

echo "Attempting to update device time from Google..."
# If the curl fails or is blocked, skip with a warning but don't fail the entire script
if date_string="$(curl -s --head http://google.com | grep '^Date: ' | sed 's/Date: //g')" && [ -n "$date_string" ]; then
  date -s "$date_string" || echo "WARNING: Unable to update system time"
else
  echo -e "\033[0;33mWARNING: Unable to retrieve date from Google... Skipping time update.\033[0m"
fi

echo ""
# --------------------------------------------------------------------------------
# Setup passwordless sudo scripts for dac user

SUDOERS_FILE="/etc/sudoers.d/$USERNAME"
echo "Setting up sudoers rules..."
# Reboot
SUDOERS_RULE="$USERNAME ALL=(ALL) NOPASSWD: /sbin/reboot"
if sudo grep -Fxq "$SUDOERS_RULE" "$SUDOERS_FILE" 2>/dev/null; then
  echo "Rule for '$USERNAME' reboot permissions already exists."
else
  echo "$SUDOERS_RULE" | sudo tee "$SUDOERS_FILE" > /dev/null
  sudo chmod 440 "$SUDOERS_FILE"
  echo "Passwordless permission for reboots granted to '$USERNAME'."
fi

# Updates
SUDOERS_UPDATE_RULE="$USERNAME ALL=(root) NOPASSWD: /bin/systemctl start free-sleep-update.service --no-block"
if sudo grep -Fxq "$SUDOERS_UPDATE_RULE" "$SUDOERS_FILE" 2>/dev/null; then
  echo "Rule for '$USERNAME' update permissions already exists."
else
  echo "$SUDOERS_UPDATE_RULE" | sudo tee -a "$SUDOERS_FILE" >> /dev/null
  sudo chmod 440 "$SUDOERS_FILE"
  echo "Passwordless permission for updates granted to '$USERNAME'."
fi
chmod 755 /home/dac/free-sleep/scripts/update_service.sh

# Keep the update guard outside the downloaded checkout, including across older installers.
MAINTENANCE_DIR="/persistent/free-sleep-maintenance"
mkdir -p "$MAINTENANCE_DIR" /etc/systemd/system/free-sleep-update.service.d
cp "$REPO_DIR/scripts/update_service.sh" "$MAINTENANCE_DIR/update_service.sh"
cp "$REPO_DIR/scripts/sqlite_maintenance.py" "$MAINTENANCE_DIR/sqlite_maintenance.py"
chown -R root:root "$MAINTENANCE_DIR"
chmod 755 "$MAINTENANCE_DIR" "$MAINTENANCE_DIR/update_service.sh"
chmod 644 "$MAINTENANCE_DIR/sqlite_maintenance.py"
cat > /etc/systemd/system/free-sleep-update.service.d/sqlite-maintenance.conf <<EOF
[Service]
ExecStart=
ExecStart=$MAINTENANCE_DIR/update_service.sh
EOF
systemctl daemon-reload


# Biometrics enablement
SUDOERS_BIOMETRICS_RULE="$USERNAME ALL=(ALL) NOPASSWD: /bin/sh /home/dac/free-sleep/scripts/enable_biometrics.sh"
if sudo grep -Fxq "$SUDOERS_BIOMETRICS_RULE" "$SUDOERS_FILE" 2>/dev/null; then
  echo "Rule for '$USERNAME' biometrics permissions already exists."
else
  echo "$SUDOERS_BIOMETRICS_RULE" | sudo tee -a "$SUDOERS_FILE" >> /dev/null
  sudo chmod 440 "$SUDOERS_FILE"
  echo "Passwordless permission for biometrics granted to '$USERNAME'."
fi

echo ""

sh /home/dac/free-sleep/scripts/add_shortcuts.sh

# The new installation is complete, so the previous one is no longer needed.
if [ -n "$PREVIOUS_BACKUP_DIR" ] && [ -d "$PREVIOUS_BACKUP_DIR" ]; then
  echo "Removing previous installation backup at $PREVIOUS_BACKUP_DIR..."
  rm -rf "$PREVIOUS_BACKUP_DIR"
fi

# --------------------------------------------------------------------------------
# Finish
echo "This is your dac.sock path (if it doesn't end in dac.sock, contact support):"
cat /persistent/free-sleep-data/dac_sock_path.txt 2>/dev/null || echo "No dac.sock path found."

echo -e "\033[0;32mInstallation complete! The Free Sleep server is running and will start automatically on boot.\033[0m"
echo -e "\033[0;32mSee logs with: journalctl -u free-sleep --no-pager --output=cat\033[0m"

if [ "$backup_failed" = "true" ]; then
  echo -e "\033[33mWARNING: The pre-migration database backup failed, so no backup was saved to /persistent/free-sleep-data/free-sleep-copy.db \033[0m"
fi

if [ "$migration_failed" = "true" ]; then
  if [ "$backup_failed" = "true" ]; then
    echo -e "\033[33mWARNING: Prisma migrations failed! No pre-migration backup is available. \033[0m"
  else
    echo -e "\033[33mWARNING: Prisma migrations failed! A backup of your database prior to the migration was saved to /persistent/free-sleep-data/free-sleep-copy.db \033[0m"
  fi
fi
