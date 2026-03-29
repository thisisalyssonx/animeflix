import { useState, useEffect } from "react";
import { Anime } from "../types/anime";
import { animeService } from "../services/animeService";

export function useAnimes(initialPage = 1, initialSize = 10) {
  const [page, setPage] = useState(initialPage);
  const [size, setSize] = useState(initialSize);
  const [animes, setAnimes] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchAnimes = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await animeService.fetchAnimes(page, size);
        
        if (!active) return; // Prevent state update if component unmounted

        if (data.message) {
          setError(data.message);
          setAnimes([]);
        } else {
          setAnimes(data.data || []);
        }
      } catch (err) {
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
  }, [page, size]);

  const changeSize = (newSize: number) => {
    setSize(newSize);
    setPage(1); // volta para a primeira página ao mudar o tamanho
  };

  return {
    animes,
    loading,
    error,
    page,
    size,
    setPage,
    changeSize,
  };
}
