import { config } from '@config/env';
import mongoose from 'mongoose';
import { logger } from '../../../shared/logger';

let connected = false;

export async function connectMongo(): Promise<void> {
  if (connected) return;
  await mongoose.connect(config.databaseUrl, {
    serverSelectionTimeoutMS: 5000,
  });
  connected = true;
  logger.info('MongoDB connected');
}

export async function disconnectMongo(): Promise<void> {
  if (!connected) return;
  await mongoose.disconnect();
  connected = false;
  logger.info('MongoDB disconnected');
}
