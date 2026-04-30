import type { IConfirmThumbnailExecutor } from '@application/usecases/admin/confirm-thumbnail.usecase';
import type { IConfirmUploadExecutor } from '@application/usecases/admin/confirm-upload.usecase';
import type { IDeleteDraftExecutor } from '@application/usecases/admin/delete-draft.usecase';
import type { IGetDraftExecutor } from '@application/usecases/admin/get-draft.usecase';
import type { IListDraftsExecutor } from '@application/usecases/admin/list-drafts.usecase';
import type { IMarkUpcomingExecutor } from '@application/usecases/admin/mark-upcoming.usecase';
import type { IRequestThumbnailUrlExecutor } from '@application/usecases/admin/request-thumbnail-url.usecase';
import type { IRequestUploadUrlExecutor } from '@application/usecases/admin/request-upload-url.usecase';
import type { ISaveDraftExecutor } from '@application/usecases/admin/save-draft.usecase';
import type { Context } from 'hono';
import { HttpStatus } from '../constants/http-status.enum';
import { ContentDraftSchema, RequestUploadUrlSchema, ConfirmUploadSchema, ConfirmThumbnailSchema } from './schemas';
import type { IAdminController } from './IAdminController';

interface Dependencies {
  listDraftsUC: IListDraftsExecutor;
  getDraftUC: IGetDraftExecutor;
  saveDraftUC: ISaveDraftExecutor;
  deleteDraftUC: IDeleteDraftExecutor;
  markUpcomingUC: IMarkUpcomingExecutor;
  requestUploadUrlUC: IRequestUploadUrlExecutor;
  confirmUploadUC: IConfirmUploadExecutor;
  requestThumbnailUrlUC: IRequestThumbnailUrlExecutor;
  confirmThumbnailUC: IConfirmThumbnailExecutor;
}

export class AdminController implements IAdminController {
  private readonly listDraftsUC: IListDraftsExecutor;
  private readonly getDraftUC: IGetDraftExecutor;
  private readonly saveDraftUC: ISaveDraftExecutor;
  private readonly deleteDraftUC: IDeleteDraftExecutor;
  private readonly markUpcomingUC: IMarkUpcomingExecutor;
  private readonly requestUploadUrlUC: IRequestUploadUrlExecutor;
  private readonly confirmUploadUC: IConfirmUploadExecutor;
  private readonly requestThumbnailUrlUC: IRequestThumbnailUrlExecutor;
  private readonly confirmThumbnailUC: IConfirmThumbnailExecutor;

  constructor({
    listDraftsUC,
    getDraftUC,
    saveDraftUC,
    deleteDraftUC,
    markUpcomingUC,
    requestUploadUrlUC,
    confirmUploadUC,
    requestThumbnailUrlUC,
    confirmThumbnailUC,
  }: Dependencies) {
    this.listDraftsUC = listDraftsUC;
    this.getDraftUC = getDraftUC;
    this.saveDraftUC = saveDraftUC;
    this.deleteDraftUC = deleteDraftUC;
    this.markUpcomingUC = markUpcomingUC;
    this.requestUploadUrlUC = requestUploadUrlUC;
    this.confirmUploadUC = confirmUploadUC;
    this.requestThumbnailUrlUC = requestThumbnailUrlUC;
    this.confirmThumbnailUC = confirmThumbnailUC;
  }

  listDrafts = async (c: Context) => {
    const drafts = await this.listDraftsUC.execute();
    return c.json({ data: drafts }, HttpStatus.OK);
  };

  getDraft = async (c: Context) => {
    const id = c.req.param('id');
    const draft = await this.getDraftUC.execute(id);
    return c.json({ data: draft }, HttpStatus.OK);
  };

  saveDraft = async (c: Context) => {
    const body = await c.req.json();
    const draft = ContentDraftSchema.parse(body);
    await this.saveDraftUC.execute(draft);
    return c.json({ message: 'Draft saved' }, HttpStatus.OK);
  };

  deleteDraft = async (c: Context) => {
    const id = c.req.param('id');
    await this.deleteDraftUC.execute(id);
    return c.body(null, HttpStatus.NO_CONTENT);
  };

  markUpcoming = async (c: Context) => {
    const id = c.req.param('id');
    const updated = await this.markUpcomingUC.execute(id);
    return c.json({ data: updated }, HttpStatus.OK);
  };

  requestUploadUrl = async (c: Context) => {
    const id = c.req.param('id');
    const body = await c.req.json();
    const { fileName, contentType } = RequestUploadUrlSchema.parse(body);
    const result = await this.requestUploadUrlUC.execute({
      contentId: id,
      fileName,
      contentType,
    });
    return c.json({ data: result }, HttpStatus.OK);
  };

  confirmUpload = async (c: Context) => {
    const id = c.req.param('id');
    const body = await c.req.json();
    const { videoKey } = ConfirmUploadSchema.parse(body);
    const updated = await this.confirmUploadUC.execute({
      contentId: id,
      videoKey,
    });
    return c.json({ data: updated }, HttpStatus.OK);
  };

  requestThumbnailUrl = async (c: Context) => {
    const id = c.req.param('id');
    const body = await c.req.json();
    const { fileName, contentType } = RequestUploadUrlSchema.parse(body); // Reusing the same schema
    const result = await this.requestThumbnailUrlUC.execute({
      contentId: id,
      fileName,
      contentType,
    });
    return c.json({ data: result }, HttpStatus.OK);
  };

  confirmThumbnail = async (c: Context) => {
    const id = c.req.param('id');
    const body = await c.req.json();
    const { thumbnailKey } = ConfirmThumbnailSchema.parse(body);
    const updated = await this.confirmThumbnailUC.execute({
      contentId: id,
      thumbnailKey,
    });
    return c.json({ data: updated }, HttpStatus.OK);
  };
}
