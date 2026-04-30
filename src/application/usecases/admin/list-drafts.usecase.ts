import type { IContentDraft } from '@domain/content/entities';
import type { IContentDraftRepository } from '@domain/content/ports';

export interface IListDraftsExecutor {
  execute(): Promise<IContentDraft[]>;
}

export class ListDraftsUseCase implements IListDraftsExecutor {
  private readonly repo: IContentDraftRepository;

  constructor({ repo }: { repo: IContentDraftRepository }) {
    this.repo = repo;
  }

  async execute(): Promise<IContentDraft[]> {
    return this.repo.list();
  }
}
