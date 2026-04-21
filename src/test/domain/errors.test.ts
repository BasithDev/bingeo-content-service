import { describe, expect, it } from 'bun:test';
import { DomainError } from '@domain/shared/errors';

describe('DomainError', () => {
  it('should create error with message and code', () => {
    const error = new DomainError('Draft not found', 'DRAFT_NOT_FOUND');
    expect(error.message).toBe('Draft not found');
    expect(error.code).toBe('DRAFT_NOT_FOUND');
    expect(error).toBeInstanceOf(Error);
  });

  it('should accept optional meta', () => {
    const error = new DomainError('Conflict', 'DUPLICATE', { field: 'title' });
    expect(error.meta).toEqual({ field: 'title' });
  });

  it('should default meta to undefined', () => {
    const error = new DomainError('Bad', 'BAD');
    expect(error.meta).toBeUndefined();
  });
});
