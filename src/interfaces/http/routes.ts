import { Hono } from 'hono';
import { apiRouter } from '../../container';
import { DomainError } from '@domain/shared/errors';
import type { ContentfulStatusCode } from 'hono/utils/http-status';
import { ZodError } from 'zod';
import { HttpStatus } from './constants/http-status.enum';

const STATUS_MAP: Record<string, ContentfulStatusCode> = {
  DRAFT_NOT_FOUND: HttpStatus.NOT_FOUND,
  INVALID_STATE_TRANSITION: HttpStatus.CONFLICT,
};

export const app = new Hono();

app.onError((err, c) => {
  if (err instanceof ZodError) {
    const messages = err.issues.map((i) => i.message);
    return c.json({ error: messages.join(', '), code: 'VALIDATION_ERROR' }, HttpStatus.BAD_REQUEST);
  }
  if (err instanceof DomainError) {
    const status = STATUS_MAP[err.code] ?? HttpStatus.BAD_REQUEST;
    return c.json({ error: err.message, code: err.code, ...(err.meta || {}) }, status);
  }
  console.error('[content-service] Unhandled error', err);
  return c.json({ error: 'Internal server error' }, HttpStatus.INTERNAL_SERVER_ERROR);
});

app.get('/health', (c) => c.json({ status: 'ok', service: 'content-service' }, HttpStatus.OK));
app.route('/api', apiRouter);
app.notFound((c) => c.json({ error: `Route not found: ${c.req.method} ${c.req.path}` }, HttpStatus.NOT_FOUND));
