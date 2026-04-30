import { DomainError } from '@domain/shared/errors';
import type { ContentfulStatusCode } from 'hono/utils/http-status';
import { Hono } from 'hono';
import { ZodError } from 'zod';
import { HttpStatus } from '../constants/http-status.enum';
import type { IAdminController } from './IAdminController';

const STATUS_MAP: Record<string, ContentfulStatusCode> = {
  DRAFT_NOT_FOUND: HttpStatus.NOT_FOUND,
  INVALID_STATE_TRANSITION: HttpStatus.CONFLICT,
};

export function createAdminRouter(controller: IAdminController) {
  const router = new Hono();

  router.onError((err, c) => {
    if (err instanceof ZodError) {
      const messages = err.issues.map((i) => i.message);
      return c.json({ error: messages.join(', '), code: 'VALIDATION_ERROR' }, HttpStatus.BAD_REQUEST);
    }
    if (err instanceof DomainError) {
      const status = STATUS_MAP[err.code] ?? HttpStatus.BAD_REQUEST;
      return c.json({ error: err.message, code: err.code, ...(err.meta || {}) }, status);
    }
    console.error('[admin-router] Unhandled error', err);
    return c.json({ error: 'Internal server error' }, HttpStatus.INTERNAL_SERVER_ERROR);
  });

  router.get('/drafts', controller.listDrafts);
  router.get('/drafts/:id', controller.getDraft);
  router.put('/drafts/:id', controller.saveDraft);
  router.delete('/drafts/:id', controller.deleteDraft);
  router.post('/drafts/:id/upcoming', controller.markUpcoming);
  router.post('/drafts/:id/upload-url', controller.requestUploadUrl);
  router.post('/drafts/:id/upload-complete', controller.confirmUpload);
  router.post('/drafts/:id/thumbnail-url', controller.requestThumbnailUrl);
  router.post('/drafts/:id/thumbnail-complete', controller.confirmThumbnail);

  return router;
}
