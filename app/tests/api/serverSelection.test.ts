import { afterEach, describe, expect, test } from 'vitest';
import { defaultBaseURL, defaultPillowURL } from '@api/api.ts';
import { getActiveOrigin, normalizeServerUrl, useServerSelection } from '@api/serverSelection.ts';

describe('normalizeServerUrl', () => {
  test('keeps scheme, host and port, and drops a trailing slash', () => {
    expect(normalizeServerUrl('http://192.168.1.50:3000/')).toBe('http://192.168.1.50:3000');
    expect(normalizeServerUrl('  https://pod.local  ')).toBe('https://pod.local');
  });

  test.each([
    ['no scheme', '192.168.1.50:3000'],
    ['a non-http scheme', 'ftp://192.168.1.50'],
    ['a path', 'http://192.168.1.50:3000/api'],
    ['a query', 'http://192.168.1.50:3000/?x=1'],
    ['a fragment', 'http://192.168.1.50:3000/#top'],
    ['an empty string', ''],
  ])('rejects %s', (_label, input) => {
    expect(normalizeServerUrl(input)).toBeNull();
  });
});

describe('getActiveOrigin', () => {
  afterEach(() => {
    useServerSelection.getState().setTarget('base');
    useServerSelection.getState().setServerUrls({ baseURL: null, pillowURL: null });
    localStorage.clear();
  });

  test('uses the base address for the base target and the pillow address for the pillow target', () => {
    useServerSelection.getState().setServerUrls({
      baseURL: 'http://192.168.1.50:3000',
      pillowURL: 'http://192.168.1.60:3000'
    });

    useServerSelection.getState().setTarget('base');
    expect(getActiveOrigin()).toBe('http://192.168.1.50:3000');

    useServerSelection.getState().setTarget('pillow');
    expect(getActiveOrigin()).toBe('http://192.168.1.60:3000');
  });

  test('persists overrides and restores the defaults when set to null', () => {
    useServerSelection.getState().setServerUrls({
      baseURL: 'http://192.168.1.50:3000',
      pillowURL: 'http://192.168.1.60:3000'
    });
    expect(localStorage.getItem('baseUrl')).toBe('http://192.168.1.50:3000');
    expect(localStorage.getItem('pillowUrl')).toBe('http://192.168.1.60:3000');

    useServerSelection.getState().setServerUrls({ baseURL: null, pillowURL: null });
    expect(useServerSelection.getState().baseURL).toBe(defaultBaseURL);
    expect(useServerSelection.getState().pillowURL).toBe(defaultPillowURL);
    expect(localStorage.getItem('baseUrl')).toBeNull();
    expect(localStorage.getItem('pillowUrl')).toBeNull();
  });
});
