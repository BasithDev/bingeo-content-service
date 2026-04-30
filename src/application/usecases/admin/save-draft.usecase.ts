import type { IContentDraft } from '@domain/content/entities';
import type { IContentDraftRepository } from '@domain/content/ports';

export interface ISaveDraftExecutor {
  execute(draft: IContentDraft): Promise<void>;
}

export class SaveDraftUseCase implements ISaveDraftExecutor {
  private readonly repo: IContentDraftRepository;

  constructor({ repo }: { repo: IContentDraftRepository }) {
    this.repo = repo;
  }

  async execute(draft: IContentDraft): Promise<void> {
    await this.repo.upsert(draft);
  }
}
