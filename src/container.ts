import { MongooseContentDraftRepository } from '@adapters/db/repositories/content-draft.repository';
import { S3StorageAdapter } from '@adapters/external/s3-storage.adapter';
import { ConfirmThumbnailUseCase } from '@application/usecases/admin/confirm-thumbnail.usecase';
import { ConfirmUploadUseCase } from '@application/usecases/admin/confirm-upload.usecase';
import { DeleteDraftUseCase } from '@application/usecases/admin/delete-draft.usecase';
import { GetDraftUseCase } from '@application/usecases/admin/get-draft.usecase';
import { ListDraftsUseCase } from '@application/usecases/admin/list-drafts.usecase';
import { MarkUpcomingUseCase } from '@application/usecases/admin/mark-upcoming.usecase';
import { RequestThumbnailUrlUseCase } from '@application/usecases/admin/request-thumbnail-url.usecase';
import { RequestUploadUrlUseCase } from '@application/usecases/admin/request-upload-url.usecase';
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
  awsRegion: asValue(config.awsRegion),
  awsAccessKeyId: asValue(config.awsAccessKeyId),
  awsSecretAccessKey: asValue(config.awsSecretAccessKey),
  s3BucketName: asValue(config.s3BucketName),
  s3PresignedUrlExpiry: asValue(config.s3PresignedUrlExpiry),

  // Adapters
  repo: asClass(MongooseContentDraftRepository).singleton(),
  storage: asClass(S3StorageAdapter).singleton(),

  // Use cases
  listDraftsUC: asClass(ListDraftsUseCase).singleton(),
  getDraftUC: asClass(GetDraftUseCase).singleton(),
  saveDraftUC: asClass(SaveDraftUseCase).singleton(),
  deleteDraftUC: asClass(DeleteDraftUseCase).singleton(),
  markUpcomingUC: asClass(MarkUpcomingUseCase).singleton(),
  requestUploadUrlUC: asClass(RequestUploadUrlUseCase).singleton(),
  confirmUploadUC: asClass(ConfirmUploadUseCase).singleton(),
  requestThumbnailUrlUC: asClass(RequestThumbnailUrlUseCase).singleton(),
  confirmThumbnailUC: asClass(ConfirmThumbnailUseCase).singleton(),

  // Controllers
  adminController: asClass(AdminController).singleton(),
});

const adminRouter = createAdminRouter(container.resolve<AdminController>('adminController'));

const apiRouter = new Hono();
apiRouter.route('/admin', adminRouter);

export { apiRouter, container };
