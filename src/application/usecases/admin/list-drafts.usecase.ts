import type { IContentDraft } from '@domain/content/entities';
import type { IContentDraftRepository } from '@domain/content/ports';

export interface IListDraftsExecutor {
  execute(): Promise<IContentDraft[]>;
}

export class ListDraftsUseCase implements IListDraftsExecutor {
  constructor(private readonly repo: IContentDraftRepository) {}

  async execute(): Promise<IContentDraft[]> {
    return this.repo.list();
  }
}
