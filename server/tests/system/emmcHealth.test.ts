// Covers eMMC wear parsing from sysfs attributes. Runs under npm test (mocha + tsx).
import { strict as assert } from 'node:assert';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadEmmcHealth } from '../../src/system/emmcHealth.js';

// Temporary sysfs stand-ins created by a test, removed after each test.
let temporaryDirectories: string[] = [];

// Creates a fake device folder, writing only the sysfs attributes that are provided.
async function createDevice(lifetime?: string, preEol?: string): Promise<string> {
  const devicePath = await mkdtemp(join(tmpdir(), 'free-sleep-emmc-'));
  temporaryDirectories.push(devicePath);
  if (lifetime !== undefined) {
    await writeFile(join(devicePath, 'life_time'), lifetime);
  }
  if (preEol !== undefined) {
    await writeFile(join(devicePath, 'pre_eol_info'), preEol);
  }
  return devicePath;
}

describe('eMMC health', () => {
  afterEach(async () => {
    await Promise.all(temporaryDirectories.map(directory => rm(directory, {recursive: true, force: true})));
    temporaryDirectories = [];
  });

  it('the Pod example reports healthy storage with both raw lifetime readings', async () => {
    const devicePath = await createDevice('0x01 0x01\n', '0x01\n');
    const health = await loadEmmcHealth(devicePath);
    assert.equal(health.name, 'eMMC wear');
    assert.equal(health.status, 'healthy');
    assert.match(health.description, /Type A: 0–10% lifetime used \(0x01\)/);
    assert.match(health.description, /Type B: 0–10% lifetime used \(0x01\)/);
    assert.match(health.description, /Pre end-of-life: Normal .*\(0x01\)/);
    assert.equal(health.message, '');
  });

  it('lifetime codes decode as endurance used in ten percent ranges', async () => {
    for (let code = 1; code <= 10; code++) {
      const rawValue = `0x${code.toString(16).padStart(2, '0')}`;
      const devicePath = await createDevice(` ${rawValue.toUpperCase()}\t0x00 \n`, '0x01');
      const health = await loadEmmcHealth(devicePath);
      assert.equal(health.status, 'healthy');
      assert.ok(health.description.includes(`Type A: ${(code - 1) * 10}–${code * 10}% lifetime used (${rawValue})`));
      assert.ok(health.description.includes('Type B: Not reported (0x00)'));
    }
  });

  it('reserve block warnings and urgent readings are reflected in health status', async () => {
    const cases: [string, string, string][] = [
      ['0x02', 'warning', 'Warning (80% of reserve blocks used) (0x02)'],
      ['0x03', 'failed', 'Urgent (90% of reserve blocks used) (0x03)'],
    ];
    for (const [preEol, status, label] of cases) {
      const devicePath = await createDevice('0x01 0x01', preEol);
      const health = await loadEmmcHealth(devicePath);
      assert.equal(health.status, status);
      assert.ok(health.description.includes(`Pre end-of-life: ${label}`));
    }
  });

  it('either lifetime estimate exceeding its limit overrides normal and warning pre-EOL', async () => {
    const cases: [string, string | undefined][] = [
      ['0x0b 0x01', '0x01'],
      ['0x01 0x0B', '0x02'],
      ['0x0b 0x00', undefined],
    ];
    for (const [lifetime, preEol] of cases) {
      const devicePath = await createDevice(lifetime, preEol);
      const health = await loadEmmcHealth(devicePath);
      assert.equal(health.status, 'failed');
      assert.ok(health.description.includes('Estimated lifetime exceeded (0x0b)'));
    }
  });

  it('missing sysfs attributes report unavailable without failing diagnostics', async () => {
    const devicePath = await createDevice();
    const health = await loadEmmcHealth(join(devicePath, 'missing-device'));
    assert.equal(health.status, 'unavailable');
    assert.match(health.description, /Type A: Unavailable/);
    assert.match(health.description, /Type B: Unavailable/);
    assert.match(health.description, /Pre end-of-life: Unavailable/);
  });

  it('partial readings preserve the available information and warnings', async () => {
    const lifetimeOnly = await createDevice('0x03 0x04');
    const lifetimeHealth = await loadEmmcHealth(lifetimeOnly);
    assert.equal(lifetimeHealth.status, 'unavailable');
    assert.match(lifetimeHealth.description, /Type A: 20–30% lifetime used/);
    assert.match(lifetimeHealth.description, /Type B: 30–40% lifetime used/);
    assert.match(lifetimeHealth.description, /Pre end-of-life: Unavailable/);

    const preEolOnly = await createDevice(undefined, '0x02');
    const preEolHealth = await loadEmmcHealth(preEolOnly);
    assert.equal(preEolHealth.status, 'warning');
    assert.match(preEolHealth.description, /Type A: Unavailable/);
    assert.match(preEolHealth.description, /Pre end-of-life: Warning/);
  });

  it('undefined and reserved register values never become healthy percentages', async () => {
    const cases: [string, string, string][] = [
      ['0x00 0x00', '0x00', 'Not reported (0x00)'],
      ['0x00 0x00', '0x01', 'Not reported (0x00)'],
      ['0x0c 0xff', '0x04', 'Unknown (reserved value) (0x0c)'],
    ];
    for (const [lifetime, preEol, expected] of cases) {
      const devicePath = await createDevice(lifetime, preEol);
      const health = await loadEmmcHealth(devicePath);
      assert.equal(health.status, 'unavailable');
      assert.ok(health.description.includes(`Type A: ${expected}`));
      assert.ok(!health.description.includes('% lifetime used'));
    }
  });

  it('malformed and unreadable attributes do not suppress valid warnings', async () => {
    for (const lifetime of ['', '0x01', '0x01 0x01 extra', '0x01 nope', '0x01 0x100']) {
      const devicePath = await createDevice(lifetime, '0x02');
      const health = await loadEmmcHealth(devicePath);
      assert.equal(health.status, 'warning');
      assert.match(health.description, /Type A: Unavailable/);
    }

    // A directory where a sysfs file is expected makes the read fail, which must count as unavailable.
    const devicePath = await createDevice(undefined, '0x03');
    await mkdir(join(devicePath, 'life_time'));
    const health = await loadEmmcHealth(devicePath);
    assert.equal(health.status, 'failed');
    assert.match(health.description, /Type A: Unavailable/);

    const malformedPreEol = await createDevice('0x01 0x01', '0x01 extra');
    const partialHealth = await loadEmmcHealth(malformedPreEol);
    assert.equal(partialHealth.status, 'unavailable');
    assert.match(partialHealth.description, /Type A: 0–10% lifetime used/);
    assert.match(partialHealth.description, /Pre end-of-life: Unavailable/);
  });
});
