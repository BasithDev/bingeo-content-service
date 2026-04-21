import type { ContentStatus, ContentType, ICastMember, ISeason } from '@domain/content/entities';

export interface ISaveDraftInput {
  id: string;
  type: ContentType;
  title: string;
  plot: string;
  duration: string;
  genres: string[];
  cast: ICastMember[];
  seasons: ISeason[];
  posterUrl?: string;
  status: ContentStatus;
  createdAt: string;
  updatedAt: string;
}

export type DraftId = string;
