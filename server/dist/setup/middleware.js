import express from 'express';
import cors from 'cors';
import logger from '../logger.js';
import os from 'os';
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN;
function getLocalIp() {
    const interfaces = os.networkInterfaces();
    for (const interfaceName in interfaces) {
        const networkInterface = interfaces[interfaceName];
        if (!networkInterface)
            continue;
        for (const network of networkInterface) {
            if (network.family === 'IPv4' && !network.internal) {
                return network.address;
            }
        }
    }
    return 'localhost'; // Default to localhost if LAN IP isn't found
}
// Loopback and private IPv4 ranges the app is served from. Each address is matched in full, not by prefix.
const PRIVATE_IPV4_PATTERNS = [
    /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
    /^192\.168\.\d{1,3}\.\d{1,3}$/,
    /^172\.16\.\d{1,3}\.\d{1,3}$/,
    /^10\.0\.\d{1,3}\.\d{1,3}$/,
];
function parseUrl(value) {
    try {
        return new URL(value);
    }
    catch {
        return undefined;
    }
}
/**
 * Check if the request origin is allowed, i.e., from localhost or LAN IP, or
 * matches the `ALLOWED_ORIGIN` environment variable. The function also allows
 * requests with no origin (e.g., `curl`).
 *
 * The origin is parsed and compared by hostname, so look-alike hosts such as
 * `http://localhost.example.com` or `http://192.168.1.1.example.com` are rejected.
 *
 * If `ALLOWED_ORIGIN` is set to a wildcard (`*`), all origins are allowed.
 *
 * @param origin - The origin to check.
 * @returns True if the origin is allowed, false otherwise.
 */
function isAllowedOrigin(origin) {
    if (!origin) {
        return true;
    }
    if (ALLOWED_ORIGIN === '*') {
        return true;
    }
    const parsedOrigin = parseUrl(origin);
    if (!parsedOrigin) {
        return false;
    }
    if (ALLOWED_ORIGIN && parseUrl(ALLOWED_ORIGIN)?.origin === parsedOrigin.origin) {
        return true;
    }
    if (parsedOrigin.protocol !== 'http:') {
        return false;
    }
    const host = parsedOrigin.hostname;
    // URL.hostname keeps the brackets on IPv6 literals.
    if (host === 'localhost' || host === '[::1]' || host === getLocalIp()) {
        return true;
    }
    return PRIVATE_IPV4_PATTERNS.some(pattern => pattern.test(host));
}
export default function (app) {
    app.use((req, res, next) => {
        const startTime = Date.now();
        // Hook into the response `finish` event to log after the response is sent
        res.on('finish', () => {
            const duration = Date.now() - startTime;
            logger.info(`${req.method} ${req.originalUrl} - ${res.statusCode} - ${duration}ms`);
        });
        next();
    });
    // CORS runs before the body parser, so rejected requests never get their bodies parsed.
    // Allow local development
    app.use(cors({
        origin: (origin, callback) => {
            if (isAllowedOrigin(origin)) {
                return callback(null, true);
            }
            // 403 instead of the default 500. The central error handler uses err.status.
            return callback(Object.assign(new Error('Not allowed by CORS'), { status: 403 }));
        }
    }));
    app.use(express.json());
    // Logging
    app.use((req, res, next) => {
        const clientIp = req.headers['x-forwarded-for'] || req.ip;
        const method = req.method;
        const endpoint = req.originalUrl;
        logger.debug(`${method} ${endpoint} - IP: ${clientIp}`);
        next();
    });
}
