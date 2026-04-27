export interface Anime {
  _id: string;
  title: string;
  image: string;
  thumb: string;
  genres?: string[];
  status?: string;
  type?: string;
  synopsis?: string;
  ranking?: number;
  episodes?: number;
}

export type FetchAnimesResponse = {
  data?: Anime[];
  message?: string;
};

export type WatchStatus = "none" | "watching" | "watched" | "plan_to_watch";

export interface UserAnimeData {
  id?: string;
  device_id: string;
  anime_id: string;
  anime_title: string;
  anime_image: string | null;
  anime_genres: string[] | null;
  anime_type: string | null;
  is_favorite: boolean;
  rating: number;
  watch_status: WatchStatus;
  created_at?: string;
  updated_at?: string;
}

export const WATCH_STATUS_LABELS: Record<WatchStatus, string> = {
  none: "Não definido",
  watching: "Assistindo",
  watched: "Assistido",
  plan_to_watch: "Quero Assistir",
};

export const WATCH_STATUS_ICONS: Record<WatchStatus, string> = {
  none: "○",
  watching: "▶",
  watched: "✓",
  plan_to_watch: "☆",
};
