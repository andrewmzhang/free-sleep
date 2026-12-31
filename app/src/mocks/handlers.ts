import { http, HttpResponse } from 'msw/http';
import { delay } from 'msw/utils/delay';
import { sse } from 'msw/sse';
import type { SleepRecord } from '@api/sleepSchema.ts';
import type { Jobs } from '@api/jobs.ts';
import { BASE_PRESETS, type BasePosition, type BasePreset } from '@api/baseControl.ts';
import {
  filterByQuery,
  getBaseStatus,
  getDeviceStatus,
  getLogFiles,
  getPillowDeviceStatus,
  getSchedules,
  getServerStatus,
  getServices,
  getSettings,
  handleJobs,
  listLogs,
  listMovementRecords,
  listSleepRecords,
  listVitalsRecords,
  MOCK_PILLOW_URL,
  setSleepRecords,
  simulateBaseMovement,
  stopSimulatedBaseMovement,
  updateDeviceStatus,
  updateSchedules,
  updateServices,
  updateSettings,
} from './mockData';

type Side = 'left' | 'right';

type Filters = {
  startTime?: string;
  endTime?: string;
  side?: Side;
};

const deepClone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

const toFilters = (request: Request): Filters => {
  const url = new URL(request.url);
  const startTime = url.searchParams.get('startTime') ?? undefined;
  const endTime = url.searchParams.get('endTime') ?? undefined;
  const sideParam = url.searchParams.get('side') ?? undefined;
  const side = sideParam === 'left' || sideParam === 'right' ? sideParam : undefined;
  return { startTime, endTime, side };
};

const notFound = (message: string) => HttpResponse.json({ message }, { status: 404 });

// Stream existing and newly appended demo log entries until the viewer disconnects.
const streamLogs: Parameters<typeof sse>[1] = ({ params, request, client }) => {
  const filename = String(params.filename);
  const logStore = listLogs();
  const initialLogs = deepClone(logStore[filename] ?? []);
  if (!logStore[filename]) {
    client.send({ event: 'message', data: JSON.stringify({ message: 'Log file not found' }) });
    client.close();
    return;
  }

  initialLogs.forEach((entry) => {
    client.send({ event: 'message', data: JSON.stringify({ message: entry }) });
  });
  let lastIndex = initialLogs.length;
  const interval = setInterval(() => {
    const latest = listLogs()[filename] ?? [];
    if (latest.length > lastIndex) {
      latest.slice(lastIndex).forEach((entry) => {
        client.send({ event: 'message', data: JSON.stringify({ message: entry }) });
      });
      lastIndex = latest.length;
    }
  }, 2000);
  request.signal.addEventListener('abort', () => clearInterval(interval), { once: true });
};

export const handlers = [
  http.get('/api/services', async () => {
    await delay(120);
    return HttpResponse.json(deepClone(getServices()));
  }),
  http.post('/api/services', async ({ request }) => {
    const body = (await request.json()) as Partial<ReturnType<typeof getServices>>;
    const updated = updateServices(body);
    await delay(120);
    return HttpResponse.json(deepClone(updated));
  }),
  http.get('/api/schedules', async () => {
    await delay(120);
    return HttpResponse.json(deepClone(getSchedules()));
  }),
  http.post('/api/schedules', async ({ request }) => {
    const body = (await request.json()) as Partial<ReturnType<typeof getSchedules>>;
    const updated = updateSchedules(body);
    await delay(120);
    return HttpResponse.json(deepClone(updated));
  }),
  http.get('/api/settings', async () => {
    await delay(120);
    return HttpResponse.json(deepClone(getSettings()));
  }),
  http.post('/api/settings', async ({ request }) => {
    const body = (await request.json()) as Partial<ReturnType<typeof getSettings>>;
    const updated = updateSettings(body);
    await delay(120);
    return HttpResponse.json(deepClone(updated));
  }),
  http.get('/api/deviceStatus', async () => {
    await delay(120);
    return HttpResponse.json(deepClone(getDeviceStatus()));
  }),
  http.post('/api/deviceStatus', async ({ request }) => {
    const body = (await request.json()) as Partial<ReturnType<typeof getDeviceStatus>>;
    updateDeviceStatus(body);
    await delay(120);
    return new HttpResponse(null, { status: 204 });
  }),
  http.get('/api/serverStatus', async () => {
    await delay(150);
    return HttpResponse.json(deepClone(getServerStatus()));
  }),
  http.get('/api/base-control', async () => {
    await delay(100);
    return HttpResponse.json(deepClone(getBaseStatus()));
  }),
  // Mirrors the server: a move sets the target angles and reports success.
  http.post('/api/base-control', async ({ request }) => {
    const position = (await request.json()) as BasePosition;
    simulateBaseMovement({ head: position.head, feet: position.feet });
    await delay(120);
    return HttpResponse.json({ success: true, position });
  }),
  http.post('/api/base-control/preset', async ({ request }) => {
    const { preset } = (await request.json()) as { preset: BasePreset };
    if (!(preset in BASE_PRESETS)) {
      return HttpResponse.json({ error: 'Invalid preset' }, { status: 400 });
    }
    const position = BASE_PRESETS[preset];
    simulateBaseMovement({ head: position.head, feet: position.feet });
    await delay(120);
    return HttpResponse.json({ success: true, preset, position });
  }),
  http.post('/api/base-control/stop', async () => {
    stopSimulatedBaseMovement();
    await delay(80);
    return HttpResponse.json({ success: true, message: 'Stop command sent' });
  }),
  http.get('/api/metrics/sleep', async ({ request }) => {
    const filters = toFilters(request);
    const records = listSleepRecords();
    // @ts-expect-error
    const filtered = filterByQuery(records, filters, (record: SleepRecord) => Date.parse(record.entered_bed_at));
    await delay(150);
    return HttpResponse.json(deepClone(filtered));
  }),
  http.delete('/api/metrics/sleep/:id', async ({ params }) => {
    const id = Number(params.id);
    const records = listSleepRecords();
    const next = records.filter((record) => record.id !== id);
    if (next.length === records.length) {
      return notFound('Sleep record not found');
    }
    setSleepRecords(next);
    await delay(80);
    return new HttpResponse(null, { status: 204 });
  }),
  http.put('/api/metrics/sleep/:id', async ({ params, request }) => {
    const id = Number(params.id);
    const updates = (await request.json()) as Partial<SleepRecord>;
    const records = deepClone(listSleepRecords());
    const index = records.findIndex((record) => record.id === id);
    if (index === -1) {
      return notFound('Sleep record not found');
    }
    const updatedRecord = { ...records[index], ...updates } satisfies SleepRecord;
    records[index] = updatedRecord;
    setSleepRecords(records);
    await delay(80);
    return HttpResponse.json(updatedRecord);
  }),
  http.get('/api/metrics/movement', async () => {
    // const filters = toFilters(request);
    const records = listMovementRecords();
    // const filtered = filterByQuery(records, filters, (record: MovementRecord) => record.timestamp * 1000);
    await delay(120);
    return HttpResponse.json(records);
  }),
  http.get('/api/metrics/vitals', async () => {
    // const filters = toFilters(request);
    const records = listVitalsRecords();
    // const filtered = filterByQuery(records, filters, (record: VitalsRecord) => record.timestamp * 1000);
    await delay(120);
    return HttpResponse.json(records);
  }),
  http.get('/api/metrics/vitals/summary', async () => {
    await delay(120);
    return HttpResponse.json({
      avgHeartRate: 55,
      minHeartRate: 45,
      maxHeartRate: 68,
      avgHRV: 63,
      avgBreathingRate: 12,
    });
  }),
  http.post('/api/jobs', async ({ request }) => {
    const jobs = (await request.json()) as Jobs;
    handleJobs(jobs);
    await delay(150);
    return new HttpResponse(null, { status: 204 });
  }),
  http.get('/api/logs', async () => {
    await delay(120);
    return HttpResponse.json({ logs: getLogFiles() });
  }),
  sse('/api/logs/:filename', streamLogs),
  // Demo pillow server: its device status reports a pillow label, which makes the Base / Pillow switch appear.
  http.get(`${MOCK_PILLOW_URL}/api/deviceStatus`, async () => {
    await delay(120);
    return HttpResponse.json(deepClone(getPillowDeviceStatus()));
  }),
  sse(`${MOCK_PILLOW_URL}/api/logs/:filename`, streamLogs),
  // The pillow server has no base to control, so base-control routes fail there.
  http.all(`${MOCK_PILLOW_URL}/api/base-control`, () => notFound('Not found')),
  http.all(`${MOCK_PILLOW_URL}/api/base-control/*`, () => notFound('Not found')),
  // Every other pillow request is answered by the base handlers above, re-issued against the local origin.
  http.all(`${MOCK_PILLOW_URL}/api/*`, async ({ request }) => {
    const url = new URL(request.url);
    const body = request.method === 'GET' || request.method === 'HEAD' ? undefined : await request.text();
    return fetch(new URL(`${url.pathname}${url.search}`, window.location.origin), {
      method: request.method,
      headers: request.headers,
      body,
    });
  }),
];
