import { describe, expect, it, mock, beforeEach } from 'bun:test';
import { DeleteDraftUseCase } from '@application/usecases/admin/delete-draft.usecase';
import type { IContentDraftRepository } from '@domain/content/ports';

function makeRepo(): IContentDraftRepository {
  return {
    list: mock(() => Promise.resolve([])),
    findById: mock(() => Promise.resolve(null)),
    upsert: mock(() => Promise.resolve()),
    delete: mock(() => Promise.resolve()),
    updateStatus: mock(() => Promise.resolve()),
  };
}

describe('DeleteDraftUseCase', () => {
  let repo: IContentDraftRepository;
  let uc: DeleteDraftUseCase;

  beforeEach(() => {
    repo = makeRepo();
    uc = new DeleteDraftUseCase(repo);
  });

  it('should call repo.delete with the given id', async () => {
    await uc.execute('draft-1');
    expect(repo.delete).toHaveBeenCalledTimes(1);
    expect(repo.delete).toHaveBeenCalledWith('draft-1');
  });

  it('should resolve without returning a value', async () => {
    const result = await uc.execute('draft-1');
    expect(result).toBeUndefined();
  });
});
