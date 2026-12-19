import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { SearchX } from "lucide-react";

import { searchMovies } from "../../services/movieService";
import MovieCard from "../../components/movie/MovieCard";
import Pagination from "../../components/common/Pagination";
import SkeletonMovieCard from "../../components/skeleton/SkeletonMovieCard";

function SearchMovie() {
  const [searchParams] = useSearchParams();
  const keyword = (searchParams.get("keyword") || "").trim();

  const [movies, setMovies] = useState([]);
  const [pageState, setPageState] = useState({ key: keyword, page: 1 });
  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(Boolean(keyword));

  const currentPage = pageState.key === keyword ? pageState.page : 1;
  const setCurrentPage = (page) => setPageState({ key: keyword, page });

  useEffect(() => {
    if (!keyword) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await searchMovies(keyword, currentPage);
        setMovies(data?.items || []);
        setTotalPage(data?.totalPage || 1);
      } catch (err) {
        console.error(err);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [keyword, currentPage]);

  const showMovies = keyword ? movies : [];
  const showLoading = Boolean(keyword) && loading;

  return (
    <div className="mx-auto max-w-7xl px-6 pb-14 pt-24 lg:pt-28">
      <div className="mb-8 flex items-center gap-3 border-b border-white/[0.06] pb-4">
        <span className="h-7 w-[3px] rounded-full bg-cinema-gold" />
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            {keyword ? `Kết quả cho "${keyword}"` : "Tìm kiếm phim"}
          </h1>
          <p className="mt-0.5 text-xs text-neutral-500">
            {!showLoading && showMovies.length > 0
              ? `Tìm thấy ${showMovies.length} phim ở trang ${currentPage}`
              : "Nhập từ khóa trên thanh tìm kiếm"}
          </p>
        </div>
      </div>

      {showLoading ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <SkeletonMovieCard key={i} />
          ))}
        </div>
      ) : showMovies.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <SearchX size={44} className="mb-4 text-neutral-600" />
          <h2 className="text-xl font-semibold text-white">
            Không tìm thấy phim
          </h2>
          <p className="mt-2 text-sm text-neutral-400">
            {keyword
              ? `Không có kết quả nào phù hợp với "${keyword}".`
              : "Hãy nhập tên phim hoặc từ khóa để tìm kiếm."}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {showMovies.map((movie, i) => (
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

export default SearchMovie;
