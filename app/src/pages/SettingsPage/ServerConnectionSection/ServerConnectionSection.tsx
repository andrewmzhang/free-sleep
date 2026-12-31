import { FormEvent, useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import DnsOutlinedIcon from '@mui/icons-material/DnsOutlined';
import { useQueryClient } from '@tanstack/react-query';
import Section from '../Section.tsx';
import SettingsHint from '../SettingsHint.tsx';
import { PILLOW_AVAILABLE_QUERY_KEY } from '@api/pillow.ts';
import { normalizeServerUrl, useServerSelection } from '@api/serverSelection.ts';

type ParsedAddress = { ok: true; value: string | null } | { ok: false };

const POD_PORT = 3000;

// Accepts a full address (http://192.168.1.50:3000) or just the pod's IP or host name (192.168.1.50, pod.local:3000).
// A bare host uses http and the pod's port (3000).
const normalizePodAddress = (input: string): string | null => {
  const trimmed = input.trim();
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed)) return normalizeServerUrl(trimmed);
  if (/^[a-z0-9.-]+(:\d+)?$/i.test(trimmed)) {
    return normalizeServerUrl(`http://${trimmed.includes(':') ? trimmed : `${trimmed}:${POD_PORT}`}`);
  }
  return null;
};

// An empty field means "use the default". The default itself is stored as null, so it is never kept as an override.
const parseAddress = (
  input: string,
  defaultValue: string,
  normalize: (input: string) => string | null = normalizeServerUrl,
): ParsedAddress => {
  const trimmed = input.trim();
  if (trimmed === '') return { ok: true, value: null };
  const origin = normalize(trimmed);
  if (origin === null) return { ok: false };
  return { ok: true, value: origin === defaultValue ? null : origin };
};

export default function ServerConnectionSection() {
  const queryClient = useQueryClient();
  const defaultBaseURL = useServerSelection((state) => state.defaultBaseURL);
  const defaultPillowURL = useServerSelection((state) => state.defaultPillowURL);
  const baseURL = useServerSelection((state) => state.baseURL);
  const pillowURL = useServerSelection((state) => state.pillowURL);
  const setServerUrls = useServerSelection((state) => state.setServerUrls);

  const [baseInput, setBaseInput] = useState(baseURL);
  const [pillowInput, setPillowInput] = useState(pillowURL);
  const [hasError, setHasError] = useState(false);

  const isDirty = baseInput.trim() !== baseURL || pillowInput.trim() !== pillowURL;
  const isDefault = baseURL === defaultBaseURL && pillowURL === defaultPillowURL;

  // Everything fetched so far came from the old addresses, so it is refetched from the new ones.
  // The pillow availability check keeps its previous answer until the new one arrives.
  const applyAddresses = (urls: { baseURL: string | null; pillowURL: string | null }) => {
    setServerUrls(urls);
    queryClient.resetQueries({ predicate: (query) => query.queryKey[0] !== PILLOW_AVAILABLE_QUERY_KEY[0] });
    queryClient.invalidateQueries({ queryKey: PILLOW_AVAILABLE_QUERY_KEY });
  };

  const save = () => {
    const base = parseAddress(baseInput, defaultBaseURL, normalizePodAddress);
    const pillow = parseAddress(pillowInput, defaultPillowURL);
    if (!base.ok || !pillow.ok) {
      setHasError(true);
      return;
    }
    setHasError(false);
    applyAddresses({ baseURL: base.value, pillowURL: pillow.value });
    setBaseInput(base.value ?? defaultBaseURL);
    setPillowInput(pillow.value ?? defaultPillowURL);
  };

  const resetToDefaults = () => {
    setHasError(false);
    setBaseInput(defaultBaseURL);
    setPillowInput(defaultPillowURL);
    applyAddresses({ baseURL: null, pillowURL: null });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isDirty) save();
  };

  return (
    <Section title="Server connection" icon={ <DnsOutlinedIcon/> }>
      <Box
        component="form"
        onSubmit={ handleSubmit }
        noValidate
        sx={ { display: 'flex', flexDirection: 'column', gap: 2 } }>
        <TextField
          size="small"
          fullWidth
          type="url"
          label="Base server (pod IP)"
          value={ baseInput }
          placeholder={ defaultBaseURL }
          helperText={ `Pod IP or address. Default: ${defaultBaseURL}` }
          error={ hasError && !parseAddress(baseInput, defaultBaseURL, normalizePodAddress).ok }
          onChange={ (event) => setBaseInput(event.target.value) }
        />
        <TextField
          size="small"
          fullWidth
          type="url"
          label="Pillow server"
          value={ pillowInput }
          placeholder={ defaultPillowURL }
          helperText={ `Default: ${defaultPillowURL}` }
          error={ hasError && !parseAddress(pillowInput, defaultPillowURL).ok }
          onChange={ (event) => setPillowInput(event.target.value) }
        />
        { hasError && (
          <Typography variant="body2" role="alert" sx={ { color: 'error.main', fontSize: 12 } }>
            Enter a pod IP such as 192.168.1.50, or a full address such as http://192.168.1.50:3000. Use http or https,
            with no path.
          </Typography>
        ) }
        <Box sx={ { display: 'flex', justifyContent: 'flex-end', gap: 1 } }>
          <Button variant="text" onClick={ resetToDefaults } disabled={ isDefault && !isDirty }>
              Reset to defaults
          </Button>
          <Button type="submit" variant="contained" disabled={ !isDirty }>
              Save
          </Button>
        </Box>
        <SettingsHint>
            Saved in this browser only. Point these at another Free Sleep server on your network.
            Leave a field empty to use its default. Changing the base server reloads all data from it.
        </SettingsHint>
      </Box>
    </Section>
  );
}
