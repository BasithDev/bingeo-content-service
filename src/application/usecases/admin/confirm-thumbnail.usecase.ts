import type { IContentDraft } from '@domain/content/entities';
import type { IContentDraftRepository } from '@domain/content/ports';
import { DomainError } from '@domain/shared/errors';

export interface IConfirmThumbnailInput {
  contentId: string;
  thumbnailKey: string;
}

export interface IConfirmThumbnailExecutor {
  execute(input: IConfirmThumbnailInput): Promise<IContentDraft>;
}

export class ConfirmThumbnailUseCase implements IConfirmThumbnailExecutor {
  private readonly repo: IContentDraftRepository;

  constructor({ repo }: { repo: IContentDraftRepository }) {
    this.repo = repo;
  }

  async execute(input: IConfirmThumbnailInput): Promise<IContentDraft> {
    const draft = await this.repo.findById(input.contentId);
    if (!draft) throw new DomainError('Draft not found', 'DRAFT_NOT_FOUND');

    await this.repo.updateStatus(draft.id, draft.status, { thumbnailKey: input.thumbnailKey });

    return { ...draft, thumbnailKey: input.thumbnailKey };
  }
}
