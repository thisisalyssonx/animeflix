"use client";

import { useAnimes } from "../hooks/useAnimes";
import { AnimeCard } from "../components/AnimeCard";
import { Pagination } from "../components/Pagination";
import { Skeleton } from "../components/Skeleton";

const PAGE_SIZES = [5, 10, 20, 50];

export default function Home() {
  const { animes, loading, error, page, size, setPage, changeSize } = useAnimes(1, 10);

  return (
    <main className="min-h-screen bg-neutral-950 text-white p-6 md:p-12 font-sans selection:bg-purple-500/30">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
              AnimeFlix
            </span>{" "}
          </h1>
          <p className="text-neutral-400 text-lg">
            Descubra e acompanhe seus animes favoritos
          </p>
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

        {/* Feedback states */}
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
            : animes.map((anime) => <AnimeCard key={anime._id} anime={anime} />)}
        </div>

        {!loading && animes.length === 0 && !error && (
          <div className="text-center text-neutral-500 py-20">
            <p className="text-xl">Nenhum anime encontrado.</p>
          </div>
        )}
      </div>
    </main>
  );
}
