import { describe, expect, it } from 'bun:test';
import {
  ContentDraftSchema,
  CastMemberSchema,
  EpisodeSchema,
  SeasonSchema,
  DraftTypeSchema,
  DraftStatusSchema,
} from '@interfaces/http/admin/schemas';

describe('DraftTypeSchema', () => {
  it('should accept movie, series, special', () => {
    expect(DraftTypeSchema.parse('movie')).toBe('movie');
    expect(DraftTypeSchema.parse('series')).toBe('series');
    expect(DraftTypeSchema.parse('special')).toBe('special');
  });

  it('should reject invalid type', () => {
    expect(() => DraftTypeSchema.parse('documentary')).toThrow();
  });
});

describe('DraftStatusSchema', () => {
  it('should accept all valid content statuses', () => {
    expect(DraftStatusSchema.parse('draft')).toBe('draft');
    expect(DraftStatusSchema.parse('upcoming')).toBe('upcoming');
    expect(DraftStatusSchema.parse('uploaded')).toBe('uploaded');
    expect(DraftStatusSchema.parse('processing')).toBe('processing');
    expect(DraftStatusSchema.parse('ready')).toBe('ready');
  });

  it('should reject invalid status', () => {
    expect(() => DraftStatusSchema.parse('archived')).toThrow();
  });
});

describe('CastMemberSchema', () => {
  it('should parse valid cast member', () => {
    const result = CastMemberSchema.parse({ id: 1, name: 'Actor' });
    expect(result.id).toBe(1);
    expect(result.name).toBe('Actor');
    expect(result.character).toBe('');
    expect(result.profilePath).toBe('');
  });

  it('should reject missing name', () => {
    expect(() => CastMemberSchema.parse({ id: 1 })).toThrow();
  });

  it('should reject non-integer id', () => {
    expect(() => CastMemberSchema.parse({ id: 1.5, name: 'Actor' })).toThrow();
  });
});

describe('EpisodeSchema', () => {
  it('should parse valid episode', () => {
    const result = EpisodeSchema.parse({ number: 1, title: 'Pilot' });
    expect(result.number).toBe(1);
    expect(result.title).toBe('Pilot');
    expect(result.plot).toBe('');
    expect(result.duration).toBe('');
  });

  it('should reject episode number < 1', () => {
    expect(() => EpisodeSchema.parse({ number: 0, title: 'Ep' })).toThrow();
  });
});

describe('SeasonSchema', () => {
  it('should parse valid season with episodes', () => {
    const result = SeasonSchema.parse({
      number: 1,
      title: 'Season 1',
      episodes: [{ number: 1, title: 'Pilot' }],
    });
    expect(result.number).toBe(1);
    expect(result.episodes).toHaveLength(1);
  });

  it('should default episodes to empty array', () => {
    const result = SeasonSchema.parse({ number: 1, title: 'S1' });
    expect(result.episodes).toEqual([]);
  });
});

describe('ContentDraftSchema', () => {
  const validDraft = {
    id: 'draft-1',
    type: 'movie',
    title: 'Test Movie',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  };

  it('should parse a minimal valid draft', () => {
    const result = ContentDraftSchema.parse(validDraft);
    expect(result.id).toBe('draft-1');
    expect(result.type).toBe('movie');
    expect(result.status).toBe('draft'); // default
    expect(result.genres).toEqual([]);
    expect(result.cast).toEqual([]);
    expect(result.seasons).toEqual([]);
    expect(result.plot).toBe('');
    expect(result.duration).toBe('');
  });

  it('should parse a full draft with all fields', () => {
    const full = {
      ...validDraft,
      plot: 'A great movie',
      duration: '120m',
      genres: ['action', 'drama'],
      cast: [{ id: 1, name: 'Actor', character: 'Hero', profilePath: '/img.jpg' }],
      seasons: [],
      posterUrl: 'https://example.com/poster.jpg',
      status: 'ready',
    };
    const result = ContentDraftSchema.parse(full);
    expect(result.plot).toBe('A great movie');
    expect(result.status).toBe('ready');
    expect(result.cast).toHaveLength(1);
    expect(result.posterUrl).toBe('https://example.com/poster.jpg');
  });

  it('should reject missing required fields', () => {
    expect(() => ContentDraftSchema.parse({})).toThrow();
    expect(() => ContentDraftSchema.parse({ id: 'x' })).toThrow();
  });

  it('should reject invalid posterUrl', () => {
    expect(() =>
      ContentDraftSchema.parse({ ...validDraft, posterUrl: 'not-a-url' }),
    ).toThrow();
  });

  it('should reject invalid datetime format', () => {
    expect(() =>
      ContentDraftSchema.parse({ ...validDraft, createdAt: 'not-a-date' }),
    ).toThrow();
  });
});
