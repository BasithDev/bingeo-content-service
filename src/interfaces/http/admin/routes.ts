import { Hono } from 'hono';
import type { AdminController } from './handlers';

export function createAdminRouter(controller: AdminController) {
  const router = new Hono();

  router.get('/drafts', controller.listDrafts);
  router.get('/drafts/:id', controller.getDraft);
  router.put('/drafts/:id', controller.saveDraft);
  router.delete('/drafts/:id', controller.deleteDraft);

  return router;
}
