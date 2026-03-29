import Image from "next/image";
import { Anime } from "../types/anime";

interface AnimeCardProps {
  anime: Anime;
}

export function AnimeCard({ anime }: AnimeCardProps) {
  return (
    <div className="group bg-neutral-900 rounded-2xl border border-neutral-800 overflow-hidden hover:-translate-y-2 hover:shadow-[0_8px_30px_rgb(168,85,247,0.15)] hover:border-purple-500/30 transition-all duration-300 flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-800">
        <Image
          src={anime.image || anime.thumb}
          alt={anime.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {(anime.status || anime.type) && (
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {anime.type && (
              <span className="bg-black/60 backdrop-blur-md text-white px-2 py-1 text-xs font-bold rounded-md uppercase tracking-wider">
                {anime.type}
              </span>
            )}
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
