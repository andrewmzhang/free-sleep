import { Outlet } from 'react-router-dom';
import { Box } from '@mui/material';
import Navbar from './Navbar';
import BuildInfo from './BuildInfo';

export default function Layout() {
  return (
    <Box id="Layout" sx={ { minHeight: '100dvh', bgcolor: 'background.default' } }>
      <Navbar/>
      <Box
        component="main"
        sx={ {
          ml: { md: '224px' }, minWidth: 0,
          // On mobile, clear the fixed server switcher bar (tabs + padding) below the safe area.
          pt: { xs: 'calc(60px + env(safe-area-inset-top))', md: 'env(safe-area-inset-top)' },
          pb: { xs: 'calc(88px + env(safe-area-inset-bottom))', md: 5 },
        } }
      >
        <Outlet/>
        <BuildInfo/>
      </Box>
    </Box>
  );
}
