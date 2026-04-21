import { DomainError } from '@domain/shared/errors';
import type { Context, Next } from 'hono';
import type { ContentfulStatusCode } from 'hono/utils/http-status';
import { ZodError } from 'zod';
import { HttpStatus } from '../constants/http-status.enum';

const STATUS_MAP: Record<string, ContentfulStatusCode> = {
  DRAFT_NOT_FOUND: HttpStatus.NOT_FOUND,
};

export async function globalErrorHandler(c: Context, next: Next) {
  try {
    await next();
    return;
  } catch (err) {
    if (err instanceof ZodError) {
      const messages = err.issues.map((i) => i.message);
      return c.json(
        { error: messages.join(', '), code: 'VALIDATION_ERROR' },
        HttpStatus.BAD_REQUEST,
      );
    }

    if (err instanceof DomainError) {
      const status = STATUS_MAP[err.code] ?? HttpStatus.BAD_REQUEST;
      return c.json({ error: err.message, code: err.code, ...(err.meta || {}) }, status);
    }
    console.error('Unhandled error', err);
    return c.json({ error: 'Internal server error' }, HttpStatus.INTERNAL_SERVER_ERROR);
  }
}
