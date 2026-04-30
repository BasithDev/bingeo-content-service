import type { IContentDraftRepository, IPresignedUrlResult, IStoragePort } from '@domain/content/ports';
import { DomainError } from '@domain/shared/errors';

export interface IRequestUploadUrlInput {
  contentId: string;
  fileName: string;
  contentType: string;
}

export interface IRequestUploadUrlExecutor {
  execute(input: IRequestUploadUrlInput): Promise<IPresignedUrlResult>;
}

export class RequestUploadUrlUseCase implements IRequestUploadUrlExecutor {
  private readonly repo: IContentDraftRepository;
  private readonly storage: IStoragePort;

  constructor({ repo, storage }: { repo: IContentDraftRepository; storage: IStoragePort }) {
    this.repo = repo;
    this.storage = storage;
  }

  async execute(input: IRequestUploadUrlInput): Promise<IPresignedUrlResult> {
    const draft = await this.repo.findById(input.contentId);
    if (!draft) throw new DomainError('Draft not found', 'DRAFT_NOT_FOUND');

    const allowed = ['draft', 'upcoming', 'uploaded'];
    if (!allowed.includes(draft.status)) {
      throw new DomainError(
        `Cannot request upload URL: content is in "${draft.status}" state`,
        'INVALID_STATE_TRANSITION',
      );
    }

    return this.storage.generateUploadUrl(input.contentId, input.fileName, input.contentType);
  }
}
