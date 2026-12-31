import { useEffect } from 'react';
import type { SxProps, Theme } from '@mui/material';
import { Tab, Tabs } from '@mui/material';
import { useQueryClient } from '@tanstack/react-query';
import { usePillowAvailable } from '@api/pillow.ts';
import { ServerTarget, useServerSelection } from '@api/serverSelection.ts';

// Shows the server switch only when a pillow server is available, and falls back to base when it is not.
export function useServerSwitcher() {
  const queryClient = useQueryClient();
  const { data: isPillowAvailable } = usePillowAvailable();
  const target = useServerSelection((state) => state.target);
  const setTarget = useServerSelection((state) => state.setTarget);
  const showTabs = isPillowAvailable === true;

  // Switching servers refetches everything from the new origin. The availability check is excluded so the
  // switch does not unmount while it is being checked.
  const switchServer = (next: ServerTarget) => {
    if (next === target) return;
    setTarget(next);
    queryClient.resetQueries({ predicate: (query) => query.queryKey[0] !== 'pillowAvailable' });
  };

  useEffect(() => {
    if (!showTabs && target === 'pillow') switchServer('base');
  }, [showTabs, target]);

  return { showTabs, target, switchServer };
}

type ServerTabsProps = {
  target: ServerTarget;
  onChange: (target: ServerTarget) => void;
  sx?: SxProps<Theme>;
};

export function ServerTabs({ target, onChange, sx }: ServerTabsProps) {
  return (
    <Tabs
      value={ target }
      onChange={ (_, next: ServerTarget) => onChange(next) }
      variant="fullWidth"
      aria-label="Server"
      sx={ [
        { minHeight: 36, '& .MuiTab-root': { minHeight: 36, py: 0.5, textTransform: 'none', fontSize: 13 } },
        ...(Array.isArray(sx) ? sx : [sx]),
      ] }
    >
      <Tab value="base" label="Base" aria-label="Base server"/>
      <Tab value="pillow" label="Pillow" aria-label="Pillow server"/>
    </Tabs>
  );
}
