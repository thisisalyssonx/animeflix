"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Anime, UserAnimeData, WATCH_STATUS_ICONS } from "../types/anime";
import { userAnimeService, getDeviceId } from "../services/userAnimeService";

interface AnimeCardProps {
  anime: Anime;
  onSelect?: (anime: Anime) => void;
}

export function AnimeCard({ anime, onSelect }: AnimeCardProps) {
  const [userData, setUserData] = useState<UserAnimeData | null>(null);

  useEffect(() => {
    if (!getDeviceId()) return;
    let active = true;

    userAnimeService.getUserAnimeData(anime._id).then((data) => {
      if (active) setUserData(data);
    });

    return () => {
      active = false;
    };
  }, [anime._id]);

  const handleFavorite = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const result = await userAnimeService.toggleFavorite(anime, userData?.is_favorite ?? false);
    if (result) setUserData(result);
  };

  const isFavorite = userData?.is_favorite ?? false;
  const watchStatus = userData?.watch_status ?? "none";
  const rating = userData?.rating ?? 0;

  return (
    <div
      className="group bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden hover:-translate-y-2 hover:shadow-[0_8px_30px_rgb(168,85,247,0.15)] hover:border-purple-500/30 transition-all duration-300 flex flex-col cursor-pointer"
      onClick={() => onSelect?.(anime)}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-800">
        <Image
          src={anime.image || anime.thumb}
          alt={anime.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {anime.type && (
            <span className="bg-black/60 backdrop-blur-md text-white px-2 py-1 text-xs font-bold rounded-md uppercase tracking-wider">
              {anime.type}
            </span>
          )}
          {watchStatus !== "none" && (
            <span className={`backdrop-blur-md px-2 py-1 text-xs font-bold rounded-md ${
              watchStatus === "watching" ? "bg-blue-500/70 text-white" :
              watchStatus === "watched" ? "bg-green-500/70 text-white" :
              "bg-amber-500/70 text-white"
            }`}>
              {WATCH_STATUS_ICONS[watchStatus]} {watchStatus === "watching" ? "Assistindo" : watchStatus === "watched" ? "Assistido" : "Quero ver"}
            </span>
          )}
        </div>

        {/* Favorite heart */}
        <button
          onClick={handleFavorite}
          className={`absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 ${
            isFavorite
              ? "bg-red-500/20 text-red-400 border border-red-500/40"
              : "bg-black/40 text-white/50 border border-white/10 opacity-0 group-hover:opacity-100"
          }`}
        >
          <svg
            className="w-4 h-4"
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

        {/* Rating overlay */}
        {rating > 0 && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg">
            <svg className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <span className="text-white text-xs font-bold">{rating}</span>
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3
          className="text-white font-bold text-lg leading-tight mb-2 line-clamp-2 group-hover:text-purple-400 transition-colors"
          title={anime.title}
        >
          {anime.title}
        </h3>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {anime.genres?.slice(0, 3).map((genre) => (
            <span
              key={genre}
              className="px-2 py-0.5 bg-neutral-800 text-neutral-300 text-xs rounded-full border border-neutral-700"
            >
              {genre}
            </span>
          ))}
          {anime.genres && anime.genres.length > 3 && (
            <span className="px-2 py-0.5 bg-neutral-800/50 text-neutral-400 text-xs rounded-full">
              +{anime.genres.length - 3}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
