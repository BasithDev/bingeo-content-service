/**
 * Application Entry Point
 * Composition root - wire up dependencies and start server
 */

import { serve } from 'bun';
import { app } from './http/routes.js';

const port = parseInt(process.env.PORT || '3000', 10);

console.log(`🚀 bingeo-content-service running on port ${port}`);

serve({
  fetch: app.fetch,
  port,
});
