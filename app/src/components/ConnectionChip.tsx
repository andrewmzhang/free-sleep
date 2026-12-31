import { Box, Chip } from '@mui/material';

type ConnectionChipProps = {
  connected: boolean;
  label: string;
};

// Status chip shared by the connection badges.
export default function ConnectionChip({ connected, label }: ConnectionChipProps) {
  return (
    <Chip
      size="small"
      color={ connected ? 'success' : 'default' }
      label={ label }
      icon={ <Box component="span" sx={ { width: 6, height: 6, borderRadius: '50%', bgcolor: 'currentColor' } }/> }
      sx={ { '& .MuiChip-icon': { ml: 1.25, mr: 0, color: 'inherit' } } }
    />
  );
}
