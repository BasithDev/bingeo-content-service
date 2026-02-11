/**
 * HTTP Handlers
 * Thin controllers that delegate to usecases
 */

import type { Context } from 'hono';

export const healthCheck = (c: Context) => {
  return c.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
};

// Add your handlers here
