import { describe, expect, it, mock } from 'bun:test';
import { DomainError } from '@domain/shared/errors';
import { globalErrorHandler } from '@interfaces/http/middleware/error.middleware';
import { z } from 'zod';

function makeMockContext() {
  const jsonResponses: Array<{ data: unknown; status: number }> = [];

  const c = {
    json: mock((data: unknown, status: number) => {
      jsonResponses.push({ data, status });
      return new Response(JSON.stringify(data), { status });
    }),
  };

  return { c: c as any, jsonResponses };
}

describe('globalErrorHandler', () => {
  it('should call next on success', async () => {
    const { c } = makeMockContext();
    const next = mock(() => Promise.resolve());

    await globalErrorHandler(c, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(c.json).not.toHaveBeenCalled();
  });

  it('should handle ZodError with 400 VALIDATION_ERROR', async () => {
    const { c, jsonResponses } = makeMockContext();
    const next = mock(() => {
      const { error } = z.object({ title: z.string().min(1, 'Title is required') }).safeParse({ title: '' });
      throw error;
    });

    await globalErrorHandler(c, next);

    expect(jsonResponses).toHaveLength(1);
    expect(jsonResponses[0].status).toBe(400);
    expect((jsonResponses[0].data as any).code).toBe('VALIDATION_ERROR');
  });

  it('should handle DomainError DRAFT_NOT_FOUND with 404', async () => {
    const { c, jsonResponses } = makeMockContext();
    const next = mock(() => {
      throw new DomainError('Draft not found', 'DRAFT_NOT_FOUND');
    });

    await globalErrorHandler(c, next);

    expect(jsonResponses).toHaveLength(1);
    expect(jsonResponses[0].status).toBe(404);
    expect((jsonResponses[0].data as any).code).toBe('DRAFT_NOT_FOUND');
  });

  it('should handle unknown DomainError with 400', async () => {
    const { c, jsonResponses } = makeMockContext();
    const next = mock(() => {
      throw new DomainError('Something bad', 'UNKNOWN_CODE');
    });

    await globalErrorHandler(c, next);

    expect(jsonResponses[0].status).toBe(400);
  });

  it('should handle DomainError with meta', async () => {
    const { c, jsonResponses } = makeMockContext();
    const next = mock(() => {
      throw new DomainError('Conflict', 'DUPLICATE', { field: 'title' });
    });

    await globalErrorHandler(c, next);

    expect((jsonResponses[0].data as any).field).toBe('title');
  });

  it('should handle generic errors with 500', async () => {
    const { c, jsonResponses } = makeMockContext();
    const next = mock(() => {
      throw new Error('Something exploded');
    });

    await globalErrorHandler(c, next);

    expect(jsonResponses[0].status).toBe(500);
    expect((jsonResponses[0].data as any).error).toBe('Internal server error');
  });
});
