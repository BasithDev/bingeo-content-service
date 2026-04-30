import { describe, expect, it, mock, beforeEach } from 'bun:test';
import { GetDraftUseCase } from '@application/usecases/admin/get-draft.usecase';
import { DomainError } from '@domain/shared/errors';
import type { IContentDraft } from '@domain/content/entities';
import type { IContentDraftRepository } from '@domain/content/ports';

const mockDraft: IContentDraft = {
  id: 'draft-1',
  type: 'movie',
  title: 'Test Movie',
  plot: 'A test plot',
  duration: '120m',
  genres: ['action'],
  cast: [],
  seasons: [],
  status: 'draft',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
};

function makeRepo(draft: IContentDraft | null = mockDraft): IContentDraftRepository {
  return {
    list: mock(() => Promise.resolve([])),
    findById: mock(() => Promise.resolve(draft)),
    upsert: mock(() => Promise.resolve()),
    delete: mock(() => Promise.resolve()),
    updateStatus: mock(() => Promise.resolve()),
  };
}

describe('GetDraftUseCase', () => {
  let repo: IContentDraftRepository;
  let uc: GetDraftUseCase;

  beforeEach(() => {
    repo = makeRepo();
    uc = new GetDraftUseCase(repo);
  });

  it('should return draft when found', async () => {
    const result = await uc.execute('draft-1');
    expect(result.id).toBe('draft-1');
    expect(result.title).toBe('Test Movie');
    expect(repo.findById).toHaveBeenCalledWith('draft-1');
  });

  it('should throw DRAFT_NOT_FOUND when draft does not exist', async () => {
    repo = makeRepo(null);
    uc = new GetDraftUseCase(repo);

    try {
      await uc.execute('nonexistent');
      expect(true).toBe(false); // should not reach
    } catch (e) {
      expect(e).toBeInstanceOf(DomainError);
      expect((e as DomainError).code).toBe('DRAFT_NOT_FOUND');
    }
  });
});
