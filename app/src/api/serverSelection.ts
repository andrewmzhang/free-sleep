import { create } from 'zustand';
import { defaultBaseURL, defaultPillowURL } from './api';

export type ServerTarget = 'base' | 'pillow';

const TARGET_KEY = 'serverTarget';
const BASE_URL_KEY = 'baseUrl';
const PILLOW_URL_KEY = 'pillowUrl';

const readStoredTarget = (): ServerTarget => {
  try {
    return localStorage.getItem(TARGET_KEY) === 'pillow' ? 'pillow' : 'base';
  } catch {
    return 'base';
  }
};

// Returns the origin (scheme, host, port) for a user-entered address, or null when it is not one.
// Paths, queries and fragments are rejected because the API client appends `/api/` to the origin.
export const normalizeServerUrl = (input: string): string | null => {
  let url: URL;
  try {
    url = new URL(input.trim());
  } catch {
    return null;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
  if (url.pathname !== '/' || url.search || url.hash) return null;
  return url.origin;
};

const readStoredUrl = (key: string): string | null => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? normalizeServerUrl(stored) : null;
  } catch {
    return null;
  }
};

const writeStoredUrl = (key: string, value: string | null) => {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable (private mode); the change still applies for this session.
  }
};

type ServerSelectionState = {
  target: ServerTarget;
  setTarget: (target: ServerTarget) => void;
  // Defaults for each address. They start as the build-time values and can be replaced at startup (see setDefaultServerUrls).
  defaultBaseURL: string;
  defaultPillowURL: string;
  // Effective addresses. Each one is its default unless the user has overridden it.
  baseURL: string;
  pillowURL: string;
  // Pass null for either address to restore its default.
  setServerUrls: (urls: { baseURL: string | null; pillowURL: string | null }) => void;
  // Replaces a default. An address the user has overridden keeps its override.
  setDefaultServerUrls: (urls: { baseURL?: string; pillowURL?: string }) => void;
};

// Which server the app talks to. Read at request time via getActiveOrigin, so no hook is needed in API functions.
export const useServerSelection = create<ServerSelectionState>((set, get) => ({
  target: readStoredTarget(),
  setTarget: (target: ServerTarget) => {
    set({ target });
    try {
      localStorage.setItem(TARGET_KEY, target);
    } catch {
      // Storage can be unavailable (private mode); the selection still applies for this session.
    }
  },
  defaultBaseURL,
  defaultPillowURL,
  baseURL: readStoredUrl(BASE_URL_KEY) ?? defaultBaseURL,
  pillowURL: readStoredUrl(PILLOW_URL_KEY) ?? defaultPillowURL,
  setServerUrls: ({ baseURL, pillowURL }) => {
    writeStoredUrl(BASE_URL_KEY, baseURL);
    writeStoredUrl(PILLOW_URL_KEY, pillowURL);
    const { defaultBaseURL, defaultPillowURL } = get();
    set({
      baseURL: baseURL ?? defaultBaseURL,
      pillowURL: pillowURL ?? defaultPillowURL,
    });
  },
  setDefaultServerUrls: (urls) => {
    const defaultBaseURL = urls.baseURL ?? get().defaultBaseURL;
    const defaultPillowURL = urls.pillowURL ?? get().defaultPillowURL;
    set({
      defaultBaseURL,
      defaultPillowURL,
      baseURL: readStoredUrl(BASE_URL_KEY) ?? defaultBaseURL,
      pillowURL: readStoredUrl(PILLOW_URL_KEY) ?? defaultPillowURL,
    });
  },
}));

export const getActiveOrigin = (): string => {
  const { target, baseURL, pillowURL } = useServerSelection.getState();
  return target === 'pillow' ? pillowURL : baseURL;
};
