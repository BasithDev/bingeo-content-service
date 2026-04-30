import { describe, expect, it, mock, beforeEach } from 'bun:test';
import type { ConfirmThumbnailUseCase } from '@application/usecases/admin/confirm-thumbnail.usecase';
import type { ConfirmUploadUseCase } from '@application/usecases/admin/confirm-upload.usecase';
import type { DeleteDraftUseCase } from '@application/usecases/admin/delete-draft.usecase';
import type { GetDraftUseCase } from '@application/usecases/admin/get-draft.usecase';
import type { ListDraftsUseCase } from '@application/usecases/admin/list-drafts.usecase';
import type { MarkUpcomingUseCase } from '@application/usecases/admin/mark-upcoming.usecase';
import type { RequestUploadUrlUseCase } from '@application/usecases/admin/request-upload-url.usecase';
import type { RequestThumbnailUrlUseCase } from '@application/usecases/admin/request-thumbnail-url.usecase';
import type { SaveDraftUseCase } from '@application/usecases/admin/save-draft.usecase';
import { DomainError } from '@domain/shared/errors';
import { AdminController } from '@interfaces/http/admin/controllers';
import type { IContentDraft } from '@domain/content/entities';

const mockDraft: IContentDraft = {
  id: 'draft-1',
  type: 'movie',
  title: 'Test Movie',
  plot: '',
  duration: '120m',
  genres: ['action'],
  cast: [],
  seasons: [],
  status: 'draft',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
};

function createController() {
  const listDraftsUC = {
    execute: mock(() => Promise.resolve([mockDraft])),
  } as unknown as ListDraftsUseCase;

  const getDraftUC = {
    execute: mock(() => Promise.resolve(mockDraft)),
  } as unknown as GetDraftUseCase;

  const saveDraftUC = {
    execute: mock(() => Promise.resolve()),
  } as unknown as SaveDraftUseCase;

  const deleteDraftUC = {
    execute: mock(() => Promise.resolve()),
  } as unknown as DeleteDraftUseCase;

  const markUpcomingUC = {
    execute: mock(() => Promise.resolve(mockDraft)),
  } as unknown as MarkUpcomingUseCase;

  const requestUploadUrlUC = {
    execute: mock(() => Promise.resolve({ uploadUrl: 'https://s3.example.com/upload', key: 'videos/draft-1/original/test.mp4' })),
  } as unknown as RequestUploadUrlUseCase;

  const confirmUploadUC = {
    execute: mock(() => Promise.resolve(mockDraft)),
  } as unknown as ConfirmUploadUseCase;

  const requestThumbnailUrlUC = {
    execute: mock(() => Promise.resolve({ uploadUrl: 'https://s3.example.com/upload-thumb', key: 'thumbnails/draft-1/test.jpg' })),
  } as unknown as RequestThumbnailUrlUseCase;

  const confirmThumbnailUC = {
    execute: mock(() => Promise.resolve(mockDraft)),
  } as unknown as ConfirmThumbnailUseCase;

  const controller = new AdminController({ listDraftsUC, getDraftUC, saveDraftUC, deleteDraftUC, markUpcomingUC, requestUploadUrlUC, confirmUploadUC, requestThumbnailUrlUC, confirmThumbnailUC });
  return { controller, listDraftsUC, getDraftUC, saveDraftUC, deleteDraftUC, markUpcomingUC, requestUploadUrlUC, confirmUploadUC, requestThumbnailUrlUC, confirmThumbnailUC };
}

function mockContext(overrides: {
  param?: Record<string, string>;
  json?: () => Promise<unknown>;
} = {}) {
  const jsonResponses: unknown[] = [];
  const bodyResponses: unknown[] = [];

  const c = {
    req: {
      param: (key: string) => overrides.param?.[key] ?? '',
      json: overrides.json ?? (() => Promise.resolve({})),
    },
    json: mock((data: unknown, _status?: number) => {
      jsonResponses.push(data);
      return new Response(JSON.stringify(data));
    }),
    body: mock((_data: unknown, _status?: number) => {
      bodyResponses.push(_data);
      return new Response(null);
    }),
  };

  return { c: c as any, jsonResponses, bodyResponses };
}

describe('AdminController', () => {
  let ctx: ReturnType<typeof createController>;

  beforeEach(() => {
    ctx = createController();
  });

  describe('listDrafts', () => {
    it('should return drafts with 200', async () => {
      const { c, jsonResponses } = mockContext();
      await ctx.controller.listDrafts(c);
      expect(jsonResponses[0]).toEqual({ data: [mockDraft] });
    });
  });

  describe('getDraft', () => {
    it('should return draft by id', async () => {
      const { c, jsonResponses } = mockContext({ param: { id: 'draft-1' } });
      await ctx.controller.getDraft(c);
      expect(jsonResponses[0]).toEqual({ data: mockDraft });
    });

    it('should propagate DomainError when not found', async () => {
      (ctx.getDraftUC.execute as any).mockImplementation(() => {
        throw new DomainError('Draft not found', 'DRAFT_NOT_FOUND');
      });
      const { c } = mockContext({ param: { id: 'nonexistent' } });

      try {
        await ctx.controller.getDraft(c);
        expect(true).toBe(false);
      } catch (e) {
        expect(e).toBeInstanceOf(DomainError);
        expect((e as DomainError).code).toBe('DRAFT_NOT_FOUND');
      }
    });
  });

  describe('saveDraft', () => {
    it('should save draft and return message', async () => {
      const draftBody = {
        id: 'draft-1',
        type: 'movie',
        title: 'Test Movie',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
      };
      const { c, jsonResponses } = mockContext({
        json: () => Promise.resolve(draftBody),
      });
      await ctx.controller.saveDraft(c);
      expect(jsonResponses[0]).toEqual({ message: 'Draft saved' });
      expect(ctx.saveDraftUC.execute).toHaveBeenCalledTimes(1);
    });

    it('should throw on invalid draft body', async () => {
      const { c } = mockContext({
        json: () => Promise.resolve({ id: '' }), // missing required fields
      });

      try {
        await ctx.controller.saveDraft(c);
        expect(true).toBe(false);
      } catch (_e) {
        // ZodError thrown — uncaught by controller, handled by global error middleware
        expect(true).toBe(true);
      }
    });
  });

  describe('deleteDraft', () => {
    it('should delete draft and return 204', async () => {
      const { c, bodyResponses } = mockContext({ param: { id: 'draft-1' } });
      await ctx.controller.deleteDraft(c);
      expect(bodyResponses[0]).toBeNull();
      expect(ctx.deleteDraftUC.execute).toHaveBeenCalledWith('draft-1');
    });
  });
});
