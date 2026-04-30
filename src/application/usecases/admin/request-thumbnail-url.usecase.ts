import type { IContentDraftRepository, IPresignedUrlResult, IStoragePort } from '@domain/content/ports';
import { DomainError } from '@domain/shared/errors';

export interface IRequestThumbnailUrlInput {
  contentId: string;
  fileName: string;
  contentType: string;
}

export interface IRequestThumbnailUrlExecutor {
  execute(input: IRequestThumbnailUrlInput): Promise<IPresignedUrlResult>;
}

export class RequestThumbnailUrlUseCase implements IRequestThumbnailUrlExecutor {
  private readonly repo: IContentDraftRepository;
  private readonly storage: IStoragePort;

  constructor({ repo, storage }: { repo: IContentDraftRepository; storage: IStoragePort }) {
    this.repo = repo;
    this.storage = storage;
  }

  async execute(input: IRequestThumbnailUrlInput): Promise<IPresignedUrlResult> {
    const draft = await this.repo.findById(input.contentId);
    if (!draft) throw new DomainError('Draft not found', 'DRAFT_NOT_FOUND');

    return this.storage.generateThumbnailUrl(input.contentId, input.fileName, input.contentType);
  }
}
