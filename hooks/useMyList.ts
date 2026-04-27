"use client";

import { useState, useEffect, useCallback } from "react";
import { UserAnimeData, WatchStatus } from "../types/anime";
import { userAnimeService } from "../services/userAnimeService";

type FilterTab = "all" | "favorites" | WatchStatus;

export function useMyList() {
  const [allAnimes, setAllAnimes] = useState<UserAnimeData[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const fetchAll = useCallback(async () => {
    setLoading(true);
    const data = await userAnimeService.getAllUserAnimes();
    setAllAnimes(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const filtered = allAnimes.filter((item) => {
    if (activeTab === "all") {
      return item.is_favorite || item.watch_status !== "none" || item.rating > 0;
    }
    if (activeTab === "favorites") return item.is_favorite;
    return item.watch_status === activeTab;
  });

  return {
    animes: filtered,
    allAnimes,
    loading,
    activeTab,
    setActiveTab,
    refresh: fetchAll,
  };
}
