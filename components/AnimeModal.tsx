"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Anime } from "../types/anime";
import { useUserAnime } from "../hooks/useUserAnime";
import { StarRating } from "./StarRating";
import { WatchStatusSelector } from "./WatchStatusSelector";

interface AnimeModalProps {
  anime: Anime | null;
  onClose: () => void;
}

export function AnimeModal({ anime, onClose }: AnimeModalProps) {
  const { isFavorite, rating, watchStatus, loading, toggleFavorite, setRating, setWatchStatus } =
    useUserAnime(anime);

  useEffect(() => {
    if (anime) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [anime]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!anime) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-neutral-900 border border-neutral-700/50 rounded-3xl shadow-2xl shadow-purple-500/10 animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-black/50 backdrop-blur-sm rounded-full text-white/70 hover:text-white hover:bg-black/70 transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header image */}
        <div className="relative w-full h-72 overflow-hidden rounded-t-3xl">
          <Image
            src={anime.image || anime.thumb}
            alt={anime.title}
            fill
            className="object-cover"
            sizes="(max-width: 672px) 100vw, 672px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent" />

          {/* Favorite button */}
          <button
            onClick={toggleFavorite}
            disabled={loading}
            className={`absolute top-4 left-4 w-12 h-12 flex items-center justify-center rounded-full backdrop-blur-sm transition-all duration-300 ${
              isFavorite
                ? "bg-red-500/20 text-red-400 border border-red-500/30 shadow-lg shadow-red-500/20"
                : "bg-black/40 text-white/60 border border-white/10 hover:text-red-400 hover:border-red-500/30"
            }`}
          >
            <svg
              className="w-6 h-6 transition-transform duration-200 active:scale-90"
              fill={isFavorite ? "currentColor" : "none"}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Title & Type */}
          <div>
            <div className="flex items-start gap-3 mb-2">
              {anime.type && (
                <span className="shrink-0 px-2.5 py-1 bg-purple-500/10 text-purple-400 text-xs font-bold rounded-lg uppercase tracking-wider border border-purple-500/20">
                  {anime.type}
                </span>
              )}
              {anime.status && (
                <span className="shrink-0 px-2.5 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-lg border border-emerald-500/20">
                  {anime.status}
                </span>
              )}
            </div>
            <h2 className="text-2xl font-bold text-white leading-tight">{anime.title}</h2>
          </div>

          {/* Genres */}
          {anime.genres && anime.genres.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {anime.genres.map((genre) => (
                <span
                  key={genre}
                  className="px-3 py-1 bg-neutral-800/80 text-neutral-300 text-xs rounded-full border border-neutral-700/50"
                >
                  {genre}
                </span>
              ))}
            </div>
          )}

          {/* Synopsis */}
          {anime.synopsis && (
            <div>
              <h3 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider mb-2">Sinopse</h3>
              <p className="text-neutral-300 text-sm leading-relaxed">{anime.synopsis}</p>
            </div>
          )}

          {/* Extra info */}
          <div className="flex gap-6 text-sm">
            {anime.episodes !== undefined && anime.episodes > 0 && (
              <div>
                <span className="text-neutral-500">Episódios</span>
                <p className="text-white font-semibold">{anime.episodes}</p>
              </div>
            )}
            {anime.ranking !== undefined && anime.ranking > 0 && (
              <div>
                <span className="text-neutral-500">Ranking</span>
                <p className="text-white font-semibold">#{anime.ranking}</p>
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-neutral-700 to-transparent" />

          {/* Rating */}
          <div>
            <span className="text-xs text-neutral-400 uppercase tracking-wider font-semibold block mb-2">
              Sua Avaliação
            </span>
            <StarRating rating={rating} onRate={setRating} size="lg" />
          </div>

          {/* Watch Status */}
          <WatchStatusSelector status={watchStatus} onChange={setWatchStatus} />
        </div>
      </div>
    </div>
  );
}
