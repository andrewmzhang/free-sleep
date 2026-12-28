import { create } from 'zustand';
import { baseURL, pillowURL } from './api';

export type ServerTarget = 'base' | 'pillow';

const TARGET_KEY = 'serverTarget';

const readStoredTarget = (): ServerTarget => {
  try {
    return localStorage.getItem(TARGET_KEY) === 'pillow' ? 'pillow' : 'base';
  } catch {
    return 'base';
  }
};

type ServerSelectionState = {
  target: ServerTarget;
  setTarget: (target: ServerTarget) => void;
};

// Which server the app talks to. Read at request time via getActiveOrigin, so no hook is needed in API functions.
export const useServerSelection = create<ServerSelectionState>((set) => ({
  target: readStoredTarget(),
  setTarget: (target: ServerTarget) => {
    set({ target });
    try {
      localStorage.setItem(TARGET_KEY, target);
    } catch {
      // Storage can be unavailable (private mode); the selection still applies for this session.
    }
  },
}));

export const getActiveOrigin = (): string =>
  useServerSelection.getState().target === 'pillow' ? pillowURL : baseURL;
