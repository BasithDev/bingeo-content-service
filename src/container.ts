import { MongooseContentDraftRepository } from '@adapters/db/repositories/content-draft.repository';
import { DeleteDraftUseCase } from '@application/usecases/admin/delete-draft.usecase';
import { GetDraftUseCase } from '@application/usecases/admin/get-draft.usecase';
import { ListDraftsUseCase } from '@application/usecases/admin/list-drafts.usecase';
import { SaveDraftUseCase } from '@application/usecases/admin/save-draft.usecase';
import { config } from '@config/env';
import { AdminController } from '@interfaces/http/admin/handlers';
import { createAdminRouter } from '@interfaces/http/admin/routes';
import { asClass, asValue, createContainer, InjectionMode } from 'awilix';
import { Hono } from 'hono';

const container = createContainer({
  injectionMode: InjectionMode.CLASSIC,
});

container.register({
  port: asValue(config.port),
  repo: asClass(MongooseContentDraftRepository).singleton(),
  listDraftsUC: asClass(ListDraftsUseCase).singleton(),
  getDraftUC: asClass(GetDraftUseCase).singleton(),
  saveDraftUC: asClass(SaveDraftUseCase).singleton(),
  deleteDraftUC: asClass(DeleteDraftUseCase).singleton(),
  adminController: asClass(AdminController).singleton(),
});

const adminRouter = createAdminRouter(container.resolve<AdminController>('adminController'));

const apiRouter = new Hono();
apiRouter.route('/admin', adminRouter);

export { apiRouter, container };
