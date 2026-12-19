import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Film } from "lucide-react";

import MovieCard from "../../components/movie/MovieCard";
import Pagination from "../../components/common/Pagination";
import SkeletonMovieCard from "../../components/skeleton/SkeletonMovieCard";
import {
  getTopic,
  getListByCategory,
  getListByCountry,
} from "../../services/movieService";

const TOPIC_TITLES = {
  "phim-le": "Phim lẻ",
  "phim-bo": "Phim bộ",
  "hoat-hinh": "Hoạt hình",
  "tv-shows": "TV Shows",
};

function formatSlugLabel(slug = "") {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function ListMovie({ type }) {
  const { slug } = useParams();
  const routeKey = `${type}:${slug}`;

  const [movies, setMovies] = useState([]);
  const [titleLabel, setTitleLabel] = useState("");
  const [pageState, setPageState] = useState({ key: routeKey, page: 1 });
  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const currentPage = pageState.key === routeKey ? pageState.page : 1;
  const setCurrentPage = (page) => setPageState({ key: routeKey, page });

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        let data;
        if (type === "topic") {
          data = await getTopic(slug, currentPage);
        } else if (type === "category") {
          data = await getListByCategory(slug, currentPage);
        } else if (type === "country") {
          data = await getListByCountry(slug, currentPage);
        }

        setMovies(data?.items || []);
        setTitleLabel(data?.titlePage || "");

        const pagination = data?.params?.pagination;
        if (pagination?.totalItems && pagination?.totalItemsPerPage) {
          setTotalPage(
            Math.ceil(pagination.totalItems / pagination.totalItemsPerPage)
          );
        } else {
          setTotalPage(1);
        }
      } catch (error) {
        console.error(error);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug, currentPage, type]);

  const heading =
    titleLabel ||
    (type === "topic"
      ? TOPIC_TITLES[slug] || formatSlugLabel(slug)
      : type === "category"
        ? `Thể loại: ${formatSlugLabel(slug)}`
        : type === "country"
          ? `Quốc gia: ${formatSlugLabel(slug)}`
          : "Danh sách phim");

  return (
    <div className="mx-auto max-w-7xl px-6 pb-14 pt-24 lg:pt-28">
      <div className="mb-8 flex items-center gap-3 border-b border-white/[0.06] pb-4">
        <span className="h-7 w-[3px] rounded-full bg-cinema-gold" />
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            {heading}
          </h1>
          <p className="mt-0.5 text-xs text-neutral-500">
            Trang {currentPage} / {totalPage}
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
