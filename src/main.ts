import './shared/instrumentation';

import { connectMongo, disconnectMongo } from '@adapters/db/client/mongo.client';
import { serve } from 'bun';
import { config } from './config/env.js';
import { app } from './interfaces/http/routes.js';
import { logger } from './shared/logger';

logger.info(`🚀 Content Service starting on port ${config.port}`);

await connectMongo();

serve({
  fetch: app.fetch,
  port: config.port,
  hostname: '0.0.0.0',
});

async function shutdown(signal: string): Promise<void> {
  logger.info({ signal }, '[content-service] Shutting down...');
  try {
    await disconnectMongo();
  } catch {
    logger.error('Error while closing DB pool');
  }
  process.exit(0);
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
