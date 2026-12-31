import { afterEach, describe, expect, test } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw/http';
import { mockApiServer } from '../helpers/setup';
import { renderWithProviders } from '../helpers/renderWithProviders';
import PillowConnectionBadge from '../../src/components/PillowConnectionBadge.tsx';
import { useServerSelection } from '@api/serverSelection.ts';
import { getDeviceStatus } from '../../src/mocks/mockData';

const PILLOW_URL = 'http://192.168.1.60:3000';

// The pillow server is another origin, so its responses need CORS headers for the browser-style request to succeed.
const CORS = { 'Access-Control-Allow-Origin': '*' };

describe('PillowConnectionBadge', () => {
  afterEach(() => {
    useServerSelection.getState().setServerUrls({ baseURL: null, pillowURL: null });
    localStorage.clear();
  });

  test('renders nothing when no pillow address is configured', () => {
    const { container } = renderWithProviders(<PillowConnectionBadge/>);
    expect(container.textContent).toBe('');
  });

  test('shows "Pillow connected" when the pillow server answers', async () => {
    useServerSelection.getState().setServerUrls({ baseURL: null, pillowURL: PILLOW_URL });
    mockApiServer.use(http.get(`${PILLOW_URL}/api/deviceStatus`, () => HttpResponse.json(getDeviceStatus(), { headers: CORS })));

    renderWithProviders(<PillowConnectionBadge/>);
    await waitFor(() => screen.getByText('Pillow connected'));
  });

  test('shows "Pillow unavailable" when the pillow server fails', async () => {
    useServerSelection.getState().setServerUrls({ baseURL: null, pillowURL: PILLOW_URL });
    mockApiServer.use(http.get(`${PILLOW_URL}/api/deviceStatus`, () => new HttpResponse(null, {
      status: 500,
      headers: CORS
    })));

    renderWithProviders(<PillowConnectionBadge/>);
    await waitFor(() => screen.getByText('Pillow unavailable'));
  });
});
