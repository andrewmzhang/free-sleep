import { useDeviceStatus } from '@api/deviceStatus.ts';
import ConnectionChip from './ConnectionChip';

export default function ConnectionBadge() {
  const { data, isError } = useDeviceStatus();
  const connected = Boolean(data) && !isError;
  const label = isError ? 'Pod unavailable' : connected ? 'Pod connected' : 'Connecting';
  return <ConnectionChip connected={ connected } label={ label }/>;
}
