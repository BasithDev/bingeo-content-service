import type { IContentDraft } from '@domain/content/entities';
import type { IContentDraftRepository } from '@domain/content/ports';
import { DomainError } from '@domain/shared/errors';

export interface IMarkUpcomingExecutor {
  execute(id: string): Promise<IContentDraft>;
}

export class MarkUpcomingUseCase implements IMarkUpcomingExecutor {
  private readonly repo: IContentDraftRepository;

  constructor({ repo }: { repo: IContentDraftRepository }) {
    this.repo = repo;
  }

  async execute(id: string): Promise<IContentDraft> {
    const draft = await this.repo.findById(id);
    if (!draft) throw new DomainError('Draft not found', 'DRAFT_NOT_FOUND');
    if (draft.status !== 'draft') {
      throw new DomainError(
        `Cannot mark as upcoming: content is in "${draft.status}" state`,
        'INVALID_STATE_TRANSITION',
      );
    }

    await this.repo.updateStatus(id, 'upcoming');
    return { ...draft, status: 'upcoming' };
  }
}
