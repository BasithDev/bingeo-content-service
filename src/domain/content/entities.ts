export type ContentType = 'movie' | 'series' | 'special';
export type ContentStatus = 'draft' | 'uploading' | 'published';

export interface IEpisode {
  number: number;
  title: string;
  plot: string;
  duration: string;
}

export interface ISeason {
  number: number;
  title: string;
  episodes: IEpisode[];
}

export interface ICastMember {
  id: number;
  name: string;
  character: string;
  profilePath: string;
}

export interface IContentDraft {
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
