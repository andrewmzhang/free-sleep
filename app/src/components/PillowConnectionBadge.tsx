import { usePillowConfigured, usePillowDeviceStatus } from '@api/pillow.ts';
import ConnectionChip from './ConnectionChip';

// Status of the pillow server. Renders nothing unless a pillow address is configured.
export default function PillowConnectionBadge() {
  const configured = usePillowConfigured();
  const { data, isError } = usePillowDeviceStatus();
  if (!configured) return null;
  const connected = Boolean(data) && !isError;
  const label = isError ? 'Pillow unavailable' : connected ? 'Pillow connected' : 'Connecting';
  return <ConnectionChip connected={ connected } label={ label }/>;
}
