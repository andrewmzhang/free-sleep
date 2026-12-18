import express from 'express';
import { executeFunction } from '../../8sleep/deviceApi.js';
import { FRANKEN_COMMANDS } from '../../8sleep/frankenServer.js';
const router = express.Router();
router.post('/execute', async (req, res) => {
    const { command, arg } = req.body;
    // Basic validation
    if (typeof command !== 'string' || !Object.keys(FRANKEN_COMMANDS).includes(command)) {
        res.status(400).send('Invalid command');
        return;
    }
    // Execute the 8sleep command
    await executeFunction(command, arg || 'empty');
    // Respond with success
    res.json({ success: true, message: `Command '${command}' executed successfully.` });
    return;
});
export default router;
