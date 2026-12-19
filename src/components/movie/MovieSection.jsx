import { NavLink } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import MovieCard from "./MovieCard";
import SkeletonMovieCard from "../skeleton/SkeletonMovieCard";

function MovieSection({ title, subtitle, movies = [], link, loading }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-9">
      <div className="mb-6 flex items-end justify-between gap-4 border-b border-white/[0.06] pb-4">
        <div className="flex items-center gap-3">
          <span className="h-6 w-[3px] rounded-full bg-cinema-gold" />
          <div>
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-0.5 text-xs text-neutral-500">{subtitle}</p>
            )}
          </div>
        </div>

        {link && (
          <NavLink
            to={link}
            className="group inline-flex shrink-0 items-center gap-1 text-xs font-medium text-neutral-400 transition-colors hover:text-cinema-gold sm:text-sm"
          >
            Xem tất cả
            <ChevronRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </NavLink>
        )}
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <SkeletonMovieCard key={i} />)
          : movies.map((movie, i) => (
              <MovieCard key={movie._id || movie.slug} movie={movie} index={i} />
            ))}
      </div>
    </section>
  );
}

export default MovieSection;
