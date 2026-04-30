import type { IContentDraft } from '@domain/content/entities';
import type { IContentDraftRepository } from '@domain/content/ports';
import { DomainError } from '@domain/shared/errors';

export interface IGetDraftExecutor {
  execute(id: string): Promise<IContentDraft>;
}

export class GetDraftUseCase implements IGetDraftExecutor {
  private readonly repo: IContentDraftRepository;

  constructor({ repo }: { repo: IContentDraftRepository }) {
    this.repo = repo;
  }

  async execute(id: string): Promise<IContentDraft> {
    const draft = await this.repo.findById(id);
    if (!draft) throw new DomainError('Draft not found', 'DRAFT_NOT_FOUND');
    return draft;
  }
}
