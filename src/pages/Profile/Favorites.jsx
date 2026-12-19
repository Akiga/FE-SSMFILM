import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { getFavorites } from "../../services/favoriteService";
import { getMovieDetail } from "../../services/movieService";
import MovieCard from "../../components/movie/MovieCard";
import SkeletonMovieCard from "../../components/skeleton/SkeletonMovieCard";

export default function Favorites() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const res = await getFavorites();
        const favorites = res.data || [];

        const movieList = await Promise.all(
          favorites.map(async (item) => {
            const detail = await getMovieDetail(item.slug);
            return detail?.movie || null;
          })
        );

        setMovies(movieList.filter(Boolean));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadFavorites();
  }, []);

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0e0f14]/90 p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-3 border-b border-white/[0.06] pb-4">
        <Heart className="text-cinema-crimson-bright" size={22} />
        <h1 className="font-display text-2xl font-bold text-white">
          Phim yêu thích
        </h1>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonMovieCard key={i} />
          ))}
        </div>
      ) : movies.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Heart size={36} className="mb-3 text-neutral-600" />
          <p className="text-neutral-400">Bạn chưa lưu phim yêu thích nào.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-4">
          {movies.map((movie, i) => (
            <MovieCard key={movie.slug} movie={movie} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
