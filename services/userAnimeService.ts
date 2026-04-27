import { getSupabase } from "../lib/supabaseClient";
import { Anime, UserAnimeData, WatchStatus } from "../types/anime";

const DEVICE_ID_KEY = "animeflix_device_id";

function generateId(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function getDeviceId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem(DEVICE_ID_KEY);
  if (!id) {
    id = generateId();
    localStorage.setItem(DEVICE_ID_KEY, id);
  }
  return id;
}

export const userAnimeService = {
  async getUserAnimeData(animeId: string): Promise<UserAnimeData | null> {
    const deviceId = getDeviceId();
    if (!deviceId) return null;

    const { data, error } = await getSupabase()
      .from("user_anime_data")
      .select("*")
      .eq("device_id", deviceId)
      .eq("anime_id", animeId)
      .single();

    if (error && error.code !== "PGRST116") {
      console.error("Erro ao buscar dados do anime:", error);
    }

    return data as UserAnimeData | null;
  },

  async getAllUserAnimes(): Promise<UserAnimeData[]> {
    const deviceId = getDeviceId();
    if (!deviceId) return [];

    const { data, error } = await getSupabase()
      .from("user_anime_data")
      .select("*")
      .eq("device_id", deviceId)
      .order("updated_at", { ascending: false });

    if (error) {
      console.error("Erro ao buscar animes do usuário:", error);
      return [];
    }

    return (data as UserAnimeData[]) || [];
  },

  async upsertAnimeData(
    anime: Anime,
    updates: Partial<Pick<UserAnimeData, "is_favorite" | "rating" | "watch_status">>
  ): Promise<UserAnimeData | null> {
    const deviceId = getDeviceId();
    if (!deviceId) return null;

    const payload = {
      device_id: deviceId,
      anime_id: anime._id,
      anime_title: anime.title,
      anime_image: anime.image || anime.thumb || null,
      anime_genres: anime.genres || null,
      anime_type: anime.type || null,
      ...updates,
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await getSupabase()
      .from("user_anime_data")
      .upsert(payload, { onConflict: "device_id,anime_id" })
      .select()
      .single();

    if (error) {
      console.error("Erro ao salvar dados do anime:", error);
      return null;
    }

    return data as UserAnimeData;
  },

  async toggleFavorite(anime: Anime, currentState: boolean): Promise<UserAnimeData | null> {
    return this.upsertAnimeData(anime, { is_favorite: !currentState });
  },

  async setRating(anime: Anime, rating: number): Promise<UserAnimeData | null> {
    return this.upsertAnimeData(anime, { rating });
  },

  async setWatchStatus(anime: Anime, status: WatchStatus): Promise<UserAnimeData | null> {
    return this.upsertAnimeData(anime, { watch_status: status });
  },
};
