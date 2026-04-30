import type { Context } from 'hono';

export interface IAdminController {
  listDrafts(c: Context): Promise<Response>;
  getDraft(c: Context): Promise<Response>;
  saveDraft(c: Context): Promise<Response>;
  deleteDraft(c: Context): Promise<Response>;
  markUpcoming(c: Context): Promise<Response>;
  requestUploadUrl(c: Context): Promise<Response>;
  confirmUpload(c: Context): Promise<Response>;
  requestThumbnailUrl(c: Context): Promise<Response>;
  confirmThumbnail(c: Context): Promise<Response>;
}
