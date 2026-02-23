import express from 'express';

import { healthCheckHandler } from '../controllers/healthController';

const router = express.Router();

// Health check endpoint only
router.get('/health', healthCheckHandler);

export default router;

