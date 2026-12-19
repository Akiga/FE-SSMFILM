import { useState } from "react";
import { Link } from "react-router-dom";
import { Play, Star, Film } from "lucide-react";
import { getImageUrl } from "../../utils/image";

function MovieCard({ movie, index = 0 }) {
  const [imgError, setImgError] = useState(false);
  const rating = Number(movie.imdb?.vote_average || movie.tmdb?.vote_average) || 0;
  const posterSrc = getImageUrl(movie.poster_url || movie.thumb_url);

  return (
    <Link
      to={`/movie/${movie.slug}`}
      style={{ "--i": index }}
      className="card-in group flex flex-col"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#13151d] transition-all duration-300 group-hover:border-cinema-gold/45 group-hover:shadow-[0_18px_38px_-14px_rgba(0,0,0,0.85)]">
        {posterSrc && !imgError ? (
          <img
            src={posterSrc}
            alt={movie.name || movie.origin_name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#13151d] text-neutral-600">
            <Film size={28} strokeWidth={1.5} />
            <span className="px-3 text-center text-[11px]">Không có ảnh</span>
          </div>
        )}

        {/* Bottom scrim for badges */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

        {/* Hover play overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/45">
          <span className="flex h-12 w-12 scale-75 items-center justify-center rounded-full border border-cinema-gold/60 bg-black/65 text-cinema-gold opacity-0 backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-hover:bg-cinema-gold group-hover:text-[#070709]">
            <Play size={18} fill="currentColor" className="ml-0.5" />
          </span>
        </div>

        {/* Rating badge */}
        {rating > 0 && (
          <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md border border-cinema-gold/30 bg-black/70 px-1.5 py-0.5 text-[11px] font-semibold text-cinema-gold-bright backdrop-blur-md">
            <Star size={10} fill="currentColor" />
            {rating.toFixed(1)}
          </span>
        )}

        {/* Episode / quality badge */}
        {movie.episode_current && (
          <span className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-md border border-white/10 bg-black/70 px-2 py-0.5 text-[11px] font-medium text-neutral-100 backdrop-blur-md">
            {movie.episode_current}
          </span>
        )}
      </div>

      {/* Text meta */}
      <div className="mt-2.5 px-0.5">
        <h3
          title={movie.name}
          className="truncate text-[14px] font-semibold text-neutral-100 transition-colors group-hover:text-cinema-gold"
        >
          {movie.name}
        </h3>
        <div className="mt-0.5 flex items-center justify-between gap-2 text-xs text-neutral-500">
          <span className="truncate">{movie.origin_name || movie.year}</span>
          {movie.year && movie.origin_name && (
            <span className="shrink-0 tabular-nums">{movie.year}</span>
          )}
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
