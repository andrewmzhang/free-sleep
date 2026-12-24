import { Box, Typography } from '@mui/material';

const formatCommitDate = (isoDate: string) => {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  // No timeZone option: formats in the viewer's local timezone and labels it (e.g. "CST").
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  });
};

export default function BuildInfo() {
  return (
    <Box component="footer" sx={ { px: 2.5, py: 2, textAlign: 'center' } }>
      <Typography variant="caption" color="text.secondary" component="p" title={ __APP_COMMIT_HASH__ }>
          Commit { __APP_COMMIT_HASH__.slice(0, 7) } · { formatCommitDate(__APP_COMMIT_DATE__) }
      </Typography>
    </Box>
  );
}
