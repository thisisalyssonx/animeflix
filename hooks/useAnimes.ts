import { useState, useEffect, useCallback } from "react";
import { Anime } from "../types/anime";
import { animeService } from "../services/animeService";

export function useAnimes(initialPage = 1, initialSize = 10) {
  const [page, setPage] = useState(initialPage);
  const [size, setSize] = useState(initialSize);
  const [search, setSearch] = useState("");
  const [animes, setAnimes] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchAnimes = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await animeService.fetchAnimes(page, size, search || undefined);

        if (!active) return;

        if (data.message) {
          setError(data.message);
          setAnimes([]);
        } else {
          setAnimes(data.data || []);
        }
      } catch {
        if (!active) return;
        setError("Erro ao buscar animes. Tente novamente mais tarde.");
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchAnimes();

    return () => {
      active = false;
    };
  }, [page, size, search]);

  const changeSize = (newSize: number) => {
    setSize(newSize);
    setPage(1);
  };

  const handleSearch = useCallback((query: string) => {
    setSearch(query);
    setPage(1);
  }, []);

  return {
    animes,
    loading,
    error,
    page,
    size,
    search,
    setPage,
    changeSize,
    handleSearch,
  };
}
