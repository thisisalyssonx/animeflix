"use client";

import { useState, useEffect, useCallback } from "react";
import { Anime, UserAnimeData, WatchStatus } from "../types/anime";
import { userAnimeService } from "../services/userAnimeService";

export function useUserAnime(anime: Anime | null) {
  const [data, setData] = useState<UserAnimeData | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!anime) {
      setData(null);
      return;
    }

    let active = true;

    const fetch = async () => {
      setLoading(true);
      const result = await userAnimeService.getUserAnimeData(anime._id);
      if (active) {
        setData(result);
        setLoading(false);
      }
    };

    fetch();
    return () => {
      active = false;
    };
  }, [anime]);

  const toggleFavorite = useCallback(async () => {
    if (!anime) return;
    const result = await userAnimeService.toggleFavorite(anime, data?.is_favorite ?? false);
    if (result) setData(result);
  }, [anime, data?.is_favorite]);

  const setRating = useCallback(
    async (rating: number) => {
      if (!anime) return;
      const result = await userAnimeService.setRating(anime, rating);
      if (result) setData(result);
    },
    [anime]
  );

  const setWatchStatus = useCallback(
    async (status: WatchStatus) => {
      if (!anime) return;
      const result = await userAnimeService.setWatchStatus(anime, status);
      if (result) setData(result);
    },
    [anime]
  );

  return {
    data,
    loading,
    isFavorite: data?.is_favorite ?? false,
    rating: data?.rating ?? 0,
    watchStatus: (data?.watch_status ?? "none") as WatchStatus,
    toggleFavorite,
    setRating,
    setWatchStatus,
  };
}
