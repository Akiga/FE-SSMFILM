import { useEffect, useState } from "react";
import { Film } from "lucide-react";

import MovieCard from "../../components/movie/MovieCard";
import Pagination from "../../components/common/Pagination";
import SkeletonMovieCard from "../../components/skeleton/SkeletonMovieCard";
import { getList } from "../../services/movieService";

function ListMovie() {
  const [movies, setMovies] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const data = await getList(currentPage);
        setMovies(data.movies?.items || []);
        setTotalPage(data.totalPage || 1);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-14 pt-24 lg:pt-28">
      <div className="mb-8 flex items-center gap-3 border-b border-white/[0.06] pb-4">
        <span className="h-7 w-[3px] rounded-full bg-cinema-gold" />
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Danh sách phim
          </h1>
          <p className="mt-0.5 text-xs text-neutral-500">
            Kho phim cập nhật mới nhất mỗi ngày
          </p>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <SkeletonMovieCard key={i} />
          ))}
        </div>
      ) : movies.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <Film size={40} className="mb-3 text-neutral-600" />
          <p className="text-neutral-400">Không tìm thấy phim nào.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {movies.map((movie, i) => (
              <MovieCard key={movie._id || movie.slug} movie={movie} index={i} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPage={totalPage}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
}

export default ListMovie;
