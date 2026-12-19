# Free Sleep — Local Control for 8 Sleep Pods

This fork currently contains personal modifications and features, including:

- All features of upstream
- Base Control

Parity w/ upstream features are maintained manually. Currently on parity with:

-
Commit: [c6235c090c07c651fb18414bc9b8756e24c03c27](/https://github.com/throwaway31265/free-sleep/tree/c6235c090c07c651fb18414bc9b8756e24c03c27)
  - i.e.: [github:throwaway31265/free-sleep](https://github.com/throwaway31265/free-sleep) main branch
  - on: 2026-19-12

**Disclaimers**:

- Server biometrics not tests
- scripts/ are not all tested

---

## 🛠️ [Installation Instructions](./INSTALLATION.md) 🛠

---

## Overview

Free Sleep is an open-source project that lets you control your Eight Sleep Pod locally — without relying on the cloud or the official app.
Each Pod actually runs a small Linux computer inside it. Free Sleep installs a lightweight server on that computer, giving you full local control.

- **Server**: Runs directly on the Pod and talks to its hardware using custom APIs.
- **App**: A simple, user-friendly web interface for changing temperatures, schedules, alarms, and settings.

## Compatibility

- Pod 5
- Other Pods are not personally tested

---

## Technical details

### Server

- REST API for managing device settings, schedules, and status.
- Modular design with routes for `deviceStatus`, `settings`, `schedules`, and `execute`.
- Uses Node.js and Express for lightweight, fast operations.

## Tech stack

- **Server**: Node.js, Express, TypeScript.
- **App**: React, Material-UI, Zustand, React Query.
- **Database**: LowDB for simple JSON-based storage.

## Developing

- [Front-end](app/README_APP.md)
- [Back-end](server/README_SERVER.md)

## Running tests

Run these from the repository root unless noted.

- **Server** (from `cd server/`): `npm test`
  - Runs everything under `server/tests/` with Node's built-in test runner.
  - To run one file (from `server/`):

    ```bash
    FRANKEN_DUMMY=true ENV=local DATA_FOLDER=./test-data/ node --loader ts-node/esm --test tests/baseControl/baseControlApi.test.ts
    ```

- **Scheduling time math** (Node 24):

  ```bash
  node --test tests/scheduling.test.mjs
  ```

- **Biometrics** (Python 3.9/3.10):

  ```bash
  python -m unittest discover -s biometrics/tests -v
  ```

- **Install/maintenance scripts**:

  ```bash
  python -m unittest discover -s scripts/tests -v
  ```

- **App** (from `cd app/`):
  - **Run tests**: `npm run test`
  - **Build and preview with mock data**:

    ```bash
    npm run build:demo && VITE_ENV=demo npm run preview
    ```

---

## License

All rights reserved.
