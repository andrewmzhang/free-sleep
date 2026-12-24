import express from 'express';
import { BASE_PRESETS } from '../../8sleep/presets.js';
import { getTrimixBase } from '../../8sleep/trimixBaseControl.js';
import memoryDB from '../../db/memoryDB.js';
import logger from '../../logger.js';
import { BasePositionSchema, BasePresetSchema } from './baseControlSchema.js';
const router = express.Router();
// GET /api/base-control - last known position read from memory, plus whether a base is configured
router.get('/base-control', async (_req, res) => {
    try {
        // A base that was never initialized (no base config) is not configured.
        const base = getTrimixBase();
        const isConfigured = base ? await base.isConfigured() : false;
        if (!isConfigured) {
            return res.status(503).json({ error: 'Base control is not configured' });
        }
        const baseStatus = memoryDB.data?.baseStatus ?? {
            head: 0,
            feet: 0,
            isMoving: false,
            lastUpdate: new Date().toISOString(),
        };
        return res.status(200).json({ ...baseStatus, isConfigured });
    }
    catch (error) {
        logger.error('Error getting base status:', error);
        return res.status(500).json({ error: 'Failed to get base status' });
    }
});
// POST /api/base-control - move to an explicit head/feet angle
router.post('/base-control', async (req, res) => {
    const parsedPosition = BasePositionSchema.safeParse(req.body);
    if (!parsedPosition.success) {
        const details = parsedPosition.error.issues.map((issue) => issue.message).join(' ');
        res.status(400).json({ error: 'Validation error', details });
        return;
    }
    try {
        logger.info('Received base position: %s', parsedPosition.data);
        const base = getTrimixBase();
        if (!base) {
            res.status(503).json({ error: 'Base control is not configured' });
            return;
        }
        // Position and movement status are updated by BLE notifications, not here.
        await base.setPosition(parsedPosition.data);
        res.json({ success: true, position: parsedPosition.data });
    }
    catch (error) {
        logger.error('Error setting base position:', error);
        res.status(500).json({ error: 'Failed to set base position' });
    }
});
// POST /api/base-control/preset - move to one of the named presets
router.post('/base-control/preset', async (req, res) => {
    const parsedPreset = BasePresetSchema.safeParse(req.body?.preset);
    if (!parsedPreset.success) {
        res.status(400).json({ error: 'Invalid preset' });
        return;
    }
    const preset = parsedPreset.data;
    const position = BASE_PRESETS[preset];
    try {
        logger.info(`Setting base to ${preset} preset:`, position);
        const base = getTrimixBase();
        if (!base) {
            res.status(503).json({ error: 'Base control is not configured' });
            return;
        }
        await base.setPosition(position);
        res.json({ success: true, preset, position });
    }
    catch (error) {
        logger.error('Error setting base preset:', error);
        res.status(500).json({ error: 'Failed to set base preset' });
    }
});
// POST /api/base-control/stop - halt all motor movement
router.post('/base-control/stop', async (_req, res) => {
    try {
        logger.info('Emergency stop requested');
        const base = getTrimixBase();
        if (!base) {
            res.status(503).json({ error: 'Base control is not configured' });
            return;
        }
        await base.stop();
        res.json({ success: true, message: 'Stop command sent' });
    }
    catch (error) {
        logger.error('Error stopping base:', error);
        res.status(500).json({ error: 'Failed to stop base' });
    }
});
export default router;
