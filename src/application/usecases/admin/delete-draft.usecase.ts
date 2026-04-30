import type { IContentDraftRepository } from '@domain/content/ports';

export interface IDeleteDraftExecutor {
  execute(id: string): Promise<void>;
}

export class DeleteDraftUseCase implements IDeleteDraftExecutor {
  private readonly repo: IContentDraftRepository;

  constructor({ repo }: { repo: IContentDraftRepository }) {
    this.repo = repo;
  }

  async execute(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
