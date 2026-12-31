import { afterEach, describe, expect, test } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import { renderWithProviders } from '../helpers/renderWithProviders';
import ServerConnectionSection from '../../src/pages/SettingsPage/ServerConnectionSection/ServerConnectionSection.tsx';
import { useServerSelection } from '@api/serverSelection.ts';

const pillowField = () => screen.getByLabelText('Pillow server') as HTMLInputElement;
const baseField = () => screen.getByLabelText('Base server (pod IP)') as HTMLInputElement;

describe('ServerConnectionSection', () => {
  afterEach(() => {
    useServerSelection.getState().setServerUrls({ baseURL: null, pillowURL: null });
    localStorage.clear();
  });

  test('saving a pillow address stores it and makes it the pillow origin', () => {
    renderWithProviders(<ServerConnectionSection/>);

    fireEvent.change(pillowField(), { target: { value: 'http://192.168.1.60:3000/' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(useServerSelection.getState().pillowURL).toBe('http://192.168.1.60:3000');
    expect(localStorage.getItem('pillowUrl')).toBe('http://192.168.1.60:3000');
    expect(screen.queryByRole('alert')).toBeNull();
  });

  test('a bare pod IP is saved as the base server on the pod port', () => {
    renderWithProviders(<ServerConnectionSection/>);

    fireEvent.change(baseField(), { target: { value: '192.168.1.50' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(useServerSelection.getState().baseURL).toBe('http://192.168.1.50:3000');
    expect(localStorage.getItem('baseUrl')).toBe('http://192.168.1.50:3000');
    expect(screen.queryByRole('alert')).toBeNull();
  });

  test('an invalid address is not saved and shows an error', () => {
    const before = useServerSelection.getState().baseURL;
    renderWithProviders(<ServerConnectionSection/>);

    fireEvent.change(baseField(), { target: { value: 'http://192.168.1.50:3000/api' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(screen.getByRole('alert').textContent).toContain('Enter a pod IP');
    expect(useServerSelection.getState().baseURL).toBe(before);
    expect(localStorage.getItem('baseUrl')).toBeNull();
  });

  test('reset to defaults clears saved overrides', () => {
    useServerSelection.getState().setServerUrls({ baseURL: 'http://192.168.1.50:3000', pillowURL: null });
    renderWithProviders(<ServerConnectionSection/>);

    fireEvent.click(screen.getByRole('button', { name: 'Reset to defaults' }));

    expect(localStorage.getItem('baseUrl')).toBeNull();
    expect(baseField().value).toBe(useServerSelection.getState().baseURL);
  });
});
