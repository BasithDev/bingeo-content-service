import { describe, expect, it, mock, beforeEach } from 'bun:test';
import { SaveDraftUseCase } from '@application/usecases/admin/save-draft.usecase';
import type { IContentDraft } from '@domain/content/entities';
import type { IContentDraftRepository } from '@domain/content/ports';

const mockDraft: IContentDraft = {
  id: 'draft-1',
  type: 'series',
  title: 'Test Series',
  plot: 'A series plot',
  duration: '',
  genres: ['drama'],
  cast: [],
  seasons: [{ number: 1, title: 'Season 1', episodes: [{ number: 1, title: 'Ep 1', plot: '', duration: '45m' }] }],
  status: 'draft',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
};

function makeRepo(): IContentDraftRepository {
  return {
    list: mock(() => Promise.resolve([])),
    findById: mock(() => Promise.resolve(null)),
    upsert: mock(() => Promise.resolve()),
    delete: mock(() => Promise.resolve()),
    updateStatus: mock(() => Promise.resolve()),
  };
}

describe('SaveDraftUseCase', () => {
  let repo: IContentDraftRepository;
  let uc: SaveDraftUseCase;

  beforeEach(() => {
    repo = makeRepo();
    uc = new SaveDraftUseCase(repo);
  });

  it('should call repo.upsert with the draft', async () => {
    await uc.execute(mockDraft);
    expect(repo.upsert).toHaveBeenCalledTimes(1);
    expect(repo.upsert).toHaveBeenCalledWith(mockDraft);
  });

  it('should resolve without returning a value', async () => {
    const result = await uc.execute(mockDraft);
    expect(result).toBeUndefined();
  });
});
