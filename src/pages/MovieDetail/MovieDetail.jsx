import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Play,
  Heart,
  Share2,
  Calendar,
  Clock3,
  Globe,
  Star,
  Film,
  ArrowLeft,
} from "lucide-react";

import { getMovieDetail } from "../../services/movieService";
import { getImageUrl } from "../../utils/image";
import EpisodeList from "../../components/movie/EpisodeList";
import ActorList from "../../components/movie/ActorList";
import DetailSkeleton from "../../components/skeleton/DetailSkeleton";
import {
  addFavorite,
  removeFavorite,
  checkFavorite,
} from "../../services/favoriteService";

function MovieDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expand, setExpand] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        setExpand(false);

        const data = await getMovieDetail(slug);
        setMovie(data);

        const token = localStorage.getItem("token");
        if (token) {
          try {
            const res = await checkFavorite(slug);
            setIsFavorite(Boolean(res.isFavorite));
          } catch {
            setIsFavorite(false);
          }
        } else {
          setIsFavorite(false);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [slug]);

  const handleFavorite = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Vui lòng đăng nhập để lưu phim yêu thích.");
      navigate("/login");
      return;
    }

    try {
      setFavoriteLoading(true);

      if (isFavorite) {
        await removeFavorite(slug);
        setIsFavorite(false);
        toast.success("Đã xóa khỏi danh sách yêu thích.");
      } else {
        await addFavorite(slug);
        setIsFavorite(true);
        toast.success("Đã thêm vào danh sách yêu thích.");
      }
    } catch (err) {
      console.error(err);
      toast.error(
        err?.response?.data?.message ||
          "Không thể cập nhật danh sách yêu thích."
      );
    } finally {
      setFavoriteLoading(false);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Đã sao chép liên kết phim!");
    } catch {
      toast.error("Không thể sao chép liên kết.");
    }
  };

  if (loading) return <DetailSkeleton />;

  if (!movie?.movie) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-6 pt-24 text-center">
        <Film size={44} className="mb-4 text-neutral-600" />
        <h1 className="text-2xl font-bold text-white">Không tìm thấy phim</h1>
        <p className="mt-2 text-sm text-neutral-400">
          Bộ phim có thể đã bị gỡ hoặc đường dẫn không chính xác.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-cinema-gold px-6 py-2.5 text-sm font-semibold text-[#070709] transition hover:bg-cinema-gold-bright"
        >
          <ArrowLeft size={16} />
          Về trang chủ
        </Link>
      </div>
    );
  }

  const info = movie.movie;
  const firstEp = movie.episodes?.[0]?.server_data?.[0];
  const watchPath = firstEp
    ? `/watch/${slug}?tap=${firstEp.slug}`
    : `/watch/${slug}`;
  const rating = Number(info.imdb?.vote_average || info.tmdb?.vote_average) || 0;
  const thumbSrc = getImageUrl(info.thumb_url || info.poster_url);
  const posterSrc = getImageUrl(info.poster_url || info.thumb_url);

  return (
    <div className="min-h-screen bg-[#070709] text-neutral-100">
      {/* Cinematic Backdrop Header */}
      <section className="relative overflow-hidden pt-24 lg:pt-28">
        {thumbSrc && (
          <img
            src={thumbSrc}
            alt={info.name}
            className="absolute inset-0 h-full w-full scale-105 object-cover object-center opacity-30 blur-[2px]"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070709]/80 via-[#070709]/80 to-[#070709]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/55 to-[#070709]/80" />

        <div className="relative mx-auto max-w-7xl px-6 pb-14 pt-6">
          <div className="grid items-start gap-10 lg:grid-cols-[280px_1fr] lg:gap-12">
            {/* Poster */}
            <div className="mx-auto w-56 sm:w-64 lg:mx-0 lg:w-full">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#13151d] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.9)]">
                <img
                  src={posterSrc}
                  alt={info.name}
                  className="aspect-[2/3] w-full object-cover"
                />
              </div>
            </div>

            {/* Movie Info */}
            <div>
              {/* Eyebrow */}
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
                {info.quality && (
                  <span className="rounded-md bg-cinema-gold px-2.5 py-1 font-bold uppercase tracking-wide text-[#070709]">
                    {info.quality}
                  </span>
                )}
                {info.lang && (
                  <span className="rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-1 font-medium text-neutral-100 backdrop-blur">
                    {info.lang}
                  </span>
                )}
                {info.episode_current && (
                  <span className="rounded-md border border-cinema-gold/30 bg-cinema-gold/10 px-2.5 py-1 font-medium text-cinema-gold-bright">
                    {info.episode_current}
                  </span>
                )}
              </div>

              <h1 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                {info.name}
              </h1>

              {info.origin_name && (
                <p className="mt-2 text-base font-medium text-neutral-400 sm:text-lg">
                  {info.origin_name}
                </p>
              )}

              {/* Metadata row */}
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm text-neutral-300">
                {rating > 0 && (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-cinema-gold-bright">
                    <Star size={15} fill="currentColor" />
                    {rating.toFixed(1)}
                    <span className="font-normal text-neutral-500">IMDb</span>
                  </span>
                )}

                {info.year && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={15} className="text-neutral-500" />
                    {info.year}
                  </span>
                )}

                {info.time && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 size={15} className="text-neutral-500" />
                    {info.time}
                  </span>
                )}

                {info.country?.[0]?.name && (
                  <span className="inline-flex items-center gap-1.5">
                    <Globe size={15} className="text-neutral-500" />
                    {info.country[0].name}
                  </span>
                )}
              </div>

              {/* Genres */}
              {info.category?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {info.category.map((item) => (
                    <Link
                      key={item.id || item.slug}
                      to={`/category/${item.slug}`}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-xs font-medium text-neutral-300 transition hover:border-cinema-gold/40 hover:bg-cinema-gold/10 hover:text-cinema-gold-bright"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to={watchPath}
                  className="inline-flex items-center gap-2.5 rounded-full bg-cinema-gold px-8 py-3.5 text-sm font-bold text-[#070709] shadow-[0_14px_34px_-10px_rgba(229,185,92,0.55)] transition hover:-translate-y-0.5 hover:bg-cinema-gold-bright"
                >
                  <Play size={17} fill="currentColor" />
                  Xem ngay
                </Link>

                <button
                  type="button"
                  onClick={handleFavorite}
                  disabled={favoriteLoading}
                  className={`inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition disabled:opacity-60 ${
                    isFavorite
                      ? "border-rose-500/50 bg-rose-500/15 text-rose-400 hover:bg-rose-500/25"
                      : "border-white/15 bg-white/[0.06] text-white hover:border-white/30 hover:bg-white/[0.12]"
                  }`}
                >
                  <Heart
                    size={17}
                    fill={isFavorite ? "currentColor" : "none"}
                  />
                  {favoriteLoading
                    ? "Đang xử lý..."
                    : isFavorite
                      ? "Đã yêu thích"
                      : "Yêu thích"}
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.12]"
                >
                  <Share2 size={16} />
                  Chia sẻ
                </button>
              </div>

              {/* Synopsis */}
              {info.content && (
                <div className="mt-9 border-t border-white/[0.08] pt-6">
                  <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cinema-gold">
                    Nội dung phim
                  </h2>

                  <div
                    className={`prose-sm max-w-3xl text-sm leading-7 text-neutral-300 sm:text-[15px] ${
                      expand ? "" : "line-clamp-4"
                    }`}
                    dangerouslySetInnerHTML={{ __html: info.content }}
                  />

                  <button
                    type="button"
                    onClick={() => setExpand((prev) => !prev)}
                    className="mt-2.5 text-xs font-semibold text-cinema-gold transition hover:text-cinema-gold-bright hover:underline"
                  >
                    {expand ? "Thu gọn" : "Xem thêm"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Episodes */}
      <section className="mx-auto max-w-7xl px-6 py-8">
        <EpisodeList movie={movie} />
      </section>

      {/* Actors */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <ActorList actors={info.actor} />
      </section>
    </div>
  );
}

export default MovieDetail;
