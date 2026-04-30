import { z } from 'zod';

export const DraftTypeSchema = z.enum(['movie', 'series', 'special']);
export const DraftStatusSchema = z.enum(['draft', 'upcoming', 'uploaded', 'processing', 'ready']);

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
  posterUrl: z.url().optional(),
  thumbnailKey: z.string().optional(),
  videoKey: z.string().optional(),
  status: DraftStatusSchema.default('draft'),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

export const RequestUploadUrlSchema = z.object({
  fileName: z.string().min(1),
  contentType: z.string().min(1),
});

export const ConfirmUploadSchema = z.object({
  videoKey: z.string().min(1),
});

export const ConfirmThumbnailSchema = z.object({
  thumbnailKey: z.string().min(1),
});
