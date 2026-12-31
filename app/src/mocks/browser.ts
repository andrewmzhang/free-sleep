import { setupWorker } from 'msw/browser';
import { useServerSelection } from '@api/serverSelection.ts';
import { handlers } from './handlers';
import { MOCK_PILLOW_URL } from './mockData';

// The mock pillow server lives at MOCK_PILLOW_URL, so that is the pillow default in the mock build.
useServerSelection.getState().setDefaultServerUrls({ pillowURL: MOCK_PILLOW_URL });

export const worker = setupWorker(...handlers);
