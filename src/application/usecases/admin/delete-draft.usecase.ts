import type { IContentDraftRepository } from '@domain/content/ports';

export interface IDeleteDraftExecutor {
  execute(id: string): Promise<void>;
}

export class DeleteDraftUseCase implements IDeleteDraftExecutor {
  constructor(private readonly repo: IContentDraftRepository) {}

  async execute(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
