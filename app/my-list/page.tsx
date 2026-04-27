"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useMyList } from "../../hooks/useMyList";
import { AnimeModal } from "../../components/AnimeModal";
import { StarRating } from "../../components/StarRating";
import { Anime, WatchStatus, WATCH_STATUS_LABELS, WATCH_STATUS_ICONS } from "../../types/anime";

type FilterTab = "all" | "favorites" | WatchStatus;

const TABS: { value: FilterTab; label: string; icon: string }[] = [
  { value: "all", label: "Todos", icon: "📋" },
  { value: "favorites", label: "Favoritos", icon: "❤️" },
  { value: "watching", label: "Assistindo", icon: "▶" },
  { value: "watched", label: "Assistidos", icon: "✓" },
  { value: "plan_to_watch", label: "Quero Assistir", icon: "☆" },
];

export default function MyListPage() {
  const { animes, loading, activeTab, setActiveTab, refresh } = useMyList();
  const [selectedAnime, setSelectedAnime] = useState<Anime | null>(null);

  const handleSelectAnime = (item: typeof animes[0]) => {
    const anime: Anime = {
      _id: item.anime_id,
      title: item.anime_title,
      image: item.anime_image || "",
      thumb: item.anime_image || "",
      genres: item.anime_genres || undefined,
      type: item.anime_type || undefined,
    };
    setSelectedAnime(anime);
  };

  const handleCloseModal = () => {
    setSelectedAnime(null);
    refresh();
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-white p-6 md:p-12 font-sans selection:bg-purple-500/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors mb-4"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Voltar
              </Link>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                  Minha Lista
                </span>
              </h1>
              <p className="text-neutral-400 text-lg mt-2">
                Seus animes salvos, avaliados e acompanhados
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                  activeTab === tab.value
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/20"
                    : "bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
                }`}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-neutral-900 rounded-2xl border border-neutral-800 p-4 animate-pulse">
                <div className="flex gap-4">
                  <div className="w-20 h-28 bg-neutral-800 rounded-xl shrink-0" />
                  <div className="flex-1 space-y-3">
                    <div className="h-5 bg-neutral-800 rounded w-full" />
                    <div className="h-4 bg-neutral-800 rounded w-2/3" />
                    <div className="h-4 bg-neutral-800 rounded w-1/3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && animes.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center">
              <span className="text-3xl">
                {activeTab === "favorites" ? "❤️" : activeTab === "watching" ? "▶" : activeTab === "watched" ? "✓" : activeTab === "plan_to_watch" ? "☆" : "📋"}
              </span>
            </div>
            <p className="text-xl font-medium text-neutral-400">Nenhum anime aqui ainda</p>
            <p className="text-neutral-600 mt-2 mb-6">
              {activeTab === "favorites"
                ? "Favorite animes clicando no ❤️ nos cards"
                : "Explore e marque animes na página principal"}
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold text-white hover:from-purple-500 hover:to-pink-500 transition-all"
            >
              Explorar Animes
            </Link>
          </div>
        )}

        {/* List */}
        {!loading && animes.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {animes.map((item) => (
              <div
                key={item.id}
                onClick={() => handleSelectAnime(item)}
                className="group bg-neutral-900 rounded-2xl border border-neutral-800 p-4 hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/5 transition-all duration-300 cursor-pointer"
              >
                <div className="flex gap-4">
                  {/* Image */}
                  <div className="relative w-20 h-28 rounded-xl overflow-hidden bg-neutral-800 shrink-0">
                    {item.anime_image && (
                      <Image
                        src={item.anime_image}
                        alt={item.anime_title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="80px"
                      />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-bold text-base leading-tight mb-1 line-clamp-2 group-hover:text-purple-400 transition-colors">
                      {item.anime_title}
                    </h3>

                    {/* Status badges */}
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {item.is_favorite && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-500/10 text-red-400 text-xs rounded-full border border-red-500/20">
                          ❤️ Favorito
                        </span>
                      )}
                      {item.watch_status && item.watch_status !== "none" && (
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full border ${
                          item.watch_status === "watching"
                            ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                            : item.watch_status === "watched"
                            ? "bg-green-500/10 text-green-400 border-green-500/20"
                            : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        }`}>
                          {WATCH_STATUS_ICONS[item.watch_status]} {WATCH_STATUS_LABELS[item.watch_status]}
                        </span>
                      )}
                    </div>

                    {/* Rating */}
                    {item.rating > 0 && (
                      <StarRating rating={item.rating} onRate={() => {}} size="sm" readonly />
                    )}

                    {/* Genres */}
                    {item.anime_genres && item.anime_genres.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {item.anime_genres.slice(0, 2).map((g) => (
                          <span key={g} className="px-1.5 py-0.5 bg-neutral-800 text-neutral-500 text-[10px] rounded">
                            {g}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimeModal anime={selectedAnime} onClose={handleCloseModal} />
    </main>
  );
}
