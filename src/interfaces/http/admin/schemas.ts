import { z } from 'zod';

export const DraftTypeSchema = z.enum(['movie', 'series', 'special']);
export const DraftStatusSchema = z.enum(['draft', 'uploading', 'published']);

export const CastMemberSchema = z.object({
  id: z.number().int(),
  name: z.string().min(1),
  character: z.string().optional().default(''),
  profilePath: z.string().optional().default(''),
});

export const EpisodeSchema = z.object({
  number: z.number().int().min(1),
  title: z.string().min(1),
  plot: z.string().optional().default(''),
  duration: z.string().optional().default(''),
});

export const SeasonSchema = z.object({
  number: z.number().int().min(1),
  title: z.string().min(1),
  episodes: z.array(EpisodeSchema).default([]),
});

export const ContentDraftSchema = z.object({
  id: z.string().min(1),
  type: DraftTypeSchema,
  title: z.string().min(1),
  plot: z.string().optional().default(''),
  duration: z.string().optional().default(''),
  genres: z.array(z.string()).default([]),
  cast: z.array(CastMemberSchema).default([]),
  seasons: z.array(SeasonSchema).default([]),
  posterUrl: z.string().url().optional(),
  status: DraftStatusSchema.default('draft'),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
