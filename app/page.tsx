"use client";

import { useState } from "react";
import { useAnimes } from "../hooks/useAnimes";
import { AnimeCard } from "../components/AnimeCard";
import { Pagination } from "../components/Pagination";
import { Skeleton } from "../components/Skeleton";
import { SearchBar } from "../components/SearchBar";
import { AnimeModal } from "../components/AnimeModal";
import { Anime } from "../types/anime";
import Link from "next/link";

const PAGE_SIZES = [5, 10, 20, 50];

export default function Home() {
  const { animes, loading, error, page, size, search, setPage, changeSize, handleSearch } = useAnimes(1, 10);
  const [selectedAnime, setSelectedAnime] = useState<Anime | null>(null);

  return (
    <main className="min-h-screen bg-neutral-950 text-white p-6 md:p-12 font-sans selection:bg-purple-500/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
            <div>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-2">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                  AnimeFlix
                </span>
              </h1>
              <p className="text-neutral-400 text-lg">
                Descubra e acompanhe seus animes favoritos
              </p>
            </div>
            <Link
              href="/my-list"
              className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold text-white hover:from-purple-500 hover:to-pink-500 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25 hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              Minha Lista
            </Link>
          </div>

          {/* Search */}
          <SearchBar onSearch={handleSearch} initialValue={search} />
        </header>

        <Pagination
          page={page}
          size={size}
          loading={loading}
          hasMoreResults={animes.length >= size}
          pageSizes={PAGE_SIZES}
          onPageChange={setPage}
          onSizeChange={changeSize}
        />

        {/* Search info */}
        {search && !loading && (
          <div className="mb-6 text-neutral-400 text-sm">
            Resultados para <span className="text-purple-400 font-semibold">&quot;{search}&quot;</span>
            {" · "}{animes.length} encontrado{animes.length !== 1 ? "s" : ""}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-6 rounded-2xl text-center backdrop-blur-sm animate-in fade-in zoom-in duration-300">
            <p className="font-semibold text-lg mb-1">Ops! Ocorreu um erro</p>
            <p className="text-red-400/80">{error}</p>
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {loading
            ? Array.from({ length: size }).map((_, i) => <Skeleton key={i} />)
            : animes.map((anime) => (
                <AnimeCard key={anime._id} anime={anime} onSelect={setSelectedAnime} />
              ))}
        </div>

        {!loading && animes.length === 0 && !error && (
          <div className="text-center text-neutral-500 py-20">
            <svg className="w-16 h-16 mx-auto mb-4 text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p className="text-xl font-medium">Nenhum anime encontrado.</p>
            {search && <p className="text-neutral-600 mt-2">Tente buscar por outro termo.</p>}
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimeModal anime={selectedAnime} onClose={() => setSelectedAnime(null)} />
    </main>
  );
}
