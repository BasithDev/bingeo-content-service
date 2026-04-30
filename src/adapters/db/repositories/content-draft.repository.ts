import type { ContentStatus, IContentDraft } from '@domain/content/entities';
import type { IContentDraftRepository } from '@domain/content/ports';
import { ContentDraftModel } from '../models/content-draft.model';

export class MongooseContentDraftRepository implements IContentDraftRepository {
  async list(): Promise<IContentDraft[]> {
    const docs = await ContentDraftModel.find({}).sort({ updatedAt: -1 }).lean();
    return docs as unknown as IContentDraft[];
  }

  async findById(id: string): Promise<IContentDraft | null> {
    const doc = await ContentDraftModel.findOne({ id }).lean();
    return (doc as unknown as IContentDraft) ?? null;
  }

  async upsert(draft: IContentDraft): Promise<void> {
    await ContentDraftModel.updateOne({ id: draft.id }, { $set: draft }, { upsert: true });
  }

  async delete(id: string): Promise<void> {
    await ContentDraftModel.deleteOne({ id });
  }

  async updateStatus(id: string, status: ContentStatus, extra?: Partial<IContentDraft>): Promise<void> {
    const update: Record<string, unknown> = {
      status,
      updatedAt: new Date().toISOString(),
      ...extra,
    };
    await ContentDraftModel.updateOne({ id }, { $set: update });
  }
}
