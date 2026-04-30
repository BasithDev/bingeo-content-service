import type { IContentDraft } from '@domain/content/entities';
import type { IContentDraftRepository } from '@domain/content/ports';
import { DomainError } from '@domain/shared/errors';

export interface IConfirmUploadInput {
  contentId: string;
  videoKey: string;
}

export interface IConfirmUploadExecutor {
  execute(input: IConfirmUploadInput): Promise<IContentDraft>;
}

export class ConfirmUploadUseCase implements IConfirmUploadExecutor {
  private readonly repo: IContentDraftRepository;

  constructor({ repo }: { repo: IContentDraftRepository }) {
    this.repo = repo;
  }

  async execute(input: IConfirmUploadInput): Promise<IContentDraft> {
    const draft = await this.repo.findById(input.contentId);
    if (!draft) throw new DomainError('Draft not found', 'DRAFT_NOT_FOUND');

    await this.repo.updateStatus(input.contentId, 'uploaded', {
      videoKey: input.videoKey,
    });

    return { ...draft, status: 'uploaded', videoKey: input.videoKey };
  }
}
