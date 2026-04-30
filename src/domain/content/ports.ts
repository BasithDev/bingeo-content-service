import type { ContentStatus, IContentDraft } from './entities';

export interface IContentDraftRepository {
  list(): Promise<IContentDraft[]>;
  findById(id: string): Promise<IContentDraft | null>;
  upsert(draft: IContentDraft): Promise<void>;
  delete(id: string): Promise<void>;
  updateStatus(id: string, status: ContentStatus, extra?: Partial<IContentDraft>): Promise<void>;
}

export interface IPresignedUrlResult {
  uploadUrl: string;
  key: string;
}

export interface IStoragePort {
  generateUploadUrl(contentId: string, fileName: string, contentType: string): Promise<IPresignedUrlResult>;
  generateThumbnailUrl(contentId: string, fileName: string, contentType: string): Promise<IPresignedUrlResult>;
  deleteObject(key: string): Promise<void>;
}
