import { describe, expect, it, mock, beforeEach } from 'bun:test';
import { ListDraftsUseCase } from '@application/usecases/admin/list-drafts.usecase';
import type { IContentDraft } from '@domain/content/entities';
import type { IContentDraftRepository } from '@domain/content/ports';

const mockDraft: IContentDraft = {
  id: 'draft-1',
  type: 'movie',
  title: 'Test Movie',
  plot: 'A test plot',
  duration: '120m',
  genres: ['action'],
  cast: [{ id: 1, name: 'Actor', character: 'Hero', profilePath: '/img.jpg' }],
  seasons: [],
  status: 'draft',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
};

function makeRepo(data: IContentDraft[] = [mockDraft]): IContentDraftRepository {
  return {
    list: mock(() => Promise.resolve(data)),
    findById: mock(() => Promise.resolve(null)),
    upsert: mock(() => Promise.resolve()),
    delete: mock(() => Promise.resolve()),
    updateStatus: mock(() => Promise.resolve()),
  };
}

describe('ListDraftsUseCase', () => {
  let repo: IContentDraftRepository;
  let uc: ListDraftsUseCase;

  beforeEach(() => {
    repo = makeRepo();
    uc = new ListDraftsUseCase(repo);
  });

  it('should return all drafts from repository', async () => {
    const result = await uc.execute();
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('draft-1');
    expect(repo.list).toHaveBeenCalledTimes(1);
  });

  it('should return empty array when no drafts exist', async () => {
    repo = makeRepo([]);
    uc = new ListDraftsUseCase(repo);
    const result = await uc.execute();
    expect(result).toHaveLength(0);
  });
});
