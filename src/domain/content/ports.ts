import type { IContentDraft } from './entities';

export interface IContentDraftRepository {
  list(): Promise<IContentDraft[]>;
  findById(id: string): Promise<IContentDraft | null>;
  upsert(draft: IContentDraft): Promise<void>;
  delete(id: string): Promise<void>;
}
