/**
 * HTTP Routes
 * Route definitions using Hono
 */

import { Hono } from 'hono';
import * as handlers from './handlers.js';

export const app = new Hono();

app.get('/health', handlers.healthCheck);

// Add your routes here
