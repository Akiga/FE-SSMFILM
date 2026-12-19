import { useEffect, useMemo, useRef, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  LightbulbOff,
  Server,
} from "lucide-react";

import { getWatchMovie } from "../../services/movieService";
import DetailSkeleton from "../../components/skeleton/DetailSkeleton";
import { addHistory } from "../../services/historyService";

function Watch() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const playerRef = useRef(null);
  const episodeSlug = searchParams.get("tap");

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lightsOff, setLightsOff] = useState(false);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        const data = await getWatchMovie(slug);
        setMovie(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [slug]);

  const serverIndex = useMemo(() => {
    if (!movie?.episodes?.length || !episodeSlug) return 0;
    const index = movie.episodes.findIndex((server) =>
      server.server_data.some((ep) => ep.slug === episodeSlug)
    );
    return index === -1 ? 0 : index;
  }, [movie, episodeSlug]);

  const currentServer = useMemo(() => {
    if (!movie?.episodes?.length) return null;
    return movie.episodes[serverIndex] ?? movie.episodes[0];
  }, [movie, serverIndex]);

  const currentEpisode = useMemo(() => {
    if (!currentServer) return null;
    return (
      currentServer.server_data.find((ep) => ep.slug === episodeSlug) ||
      currentServer.server_data[0]
    );
  }, [currentServer, episodeSlug]);

  // Only save watch history when signed in
  useEffect(() => {
    if (!movie?.movie || !currentEpisode) return;
    const token = localStorage.getItem("token");
    if (!token) return;

    addHistory({
      slug: movie.movie.slug,
      name: movie.movie.name,
      poster: movie.movie.poster_url,
      episode: currentEpisode.name,
    }).catch(() => {});
  }, [movie, currentEpisode]);

  const episodeIndex = useMemo(() => {
    if (!currentServer || !currentEpisode) return -1;
    return currentServer.server_data.findIndex(
      (ep) => ep.slug === currentEpisode.slug
    );
  }, [currentServer, currentEpisode]);

  const previousEpisode =
    episodeIndex > 0 ? currentServer?.server_data[episodeIndex - 1] : null;
  const nextEpisode =
    episodeIndex < (currentServer?.server_data.length ?? 0) - 1
      ? currentServer?.server_data[episodeIndex + 1]
      : null;

  useEffect(() => {
    if (!currentEpisode || !playerRef.current) return;
    playerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [currentEpisode]);

  if (loading) return <DetailSkeleton />;

  if (!movie || !currentServer || !currentEpisode) {
    return (
      <div className="mx-auto max-w-xl px-6 pb-20 pt-32 text-center">
        <p className="text-lg font-semibold text-white">
          Không tìm thấy dữ liệu phim.
        </p>
        <Link
          to="/"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-cinema-gold px-6 py-2.5 text-sm font-semibold text-[#070709]"
        >
          <ArrowLeft size={16} />
          Về trang chủ
        </Link>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pb-16 pt-20 lg:pt-24">
      {/* Theater lights-off overlay */}
      {lightsOff && (
        <div
          onClick={() => setLightsOff(false)}
          className="fixed inset-0 z-30 bg-black/92 transition-opacity"
        />
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Link
            to={`/movie/${slug}`}
            className="inline-flex items-center gap-2 text-sm text-neutral-400 transition hover:text-cinema-gold"
          >
            <ArrowLeft size={16} />
            Quay lại chi tiết phim
          </Link>

          <button
            type="button"
            onClick={() => setLightsOff((prev) => !prev)}
            className={`relative z-40 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
              lightsOff
                ? "border-cinema-gold bg-cinema-gold text-[#070709]"
                : "border-white/15 bg-white/[0.06] text-neutral-200 hover:border-cinema-gold/40 hover:text-cinema-gold"
            }`}
          >
            {lightsOff ? <Lightbulb size={14} /> : <LightbulbOff size={14} />}
            {lightsOff ? "Bật đèn" : "Tắt đèn"}
          </button>
        </div>

        {/* Cinema Player */}
        <div
          ref={playerRef}
          className={`scroll-mt-24 overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)] ${
            lightsOff ? "relative z-40" : ""
          }`}
        >
          <iframe
            src={currentEpisode.link_embed}
            title={`${movie.movie.name} - ${currentEpisode.name}`}
            allowFullScreen
            className="aspect-video w-full"
          />
        </div>

        {/* Episode navigation bar */}
        {currentServer.server_data.length > 1 && (
          <div className="mt-5 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={!previousEpisode}
              onClick={() =>
                navigate(`/watch/${slug}?tap=${previousEpisode.slug}`)
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#13151d] px-5 py-2.5 text-sm font-medium text-neutral-200 transition hover:border-cinema-gold/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
              Tập trước
            </button>

            <span className="hidden text-xs font-medium text-neutral-500 sm:block">
              Đang xem: <span className="text-cinema-gold">{currentEpisode.name}</span>
            </span>

            <button
              type="button"
              disabled={!nextEpisode}
              onClick={() => navigate(`/watch/${slug}?tap=${nextEpisode.slug}`)}
              className="inline-flex items-center gap-1.5 rounded-full bg-cinema-gold px-5 py-2.5 text-sm font-semibold text-[#070709] transition hover:bg-cinema-gold-bright disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-neutral-500"
            >
              Tập tiếp
              <ChevronRight size={16} />
            </button>
          </div>
        )}

        {/* Movie Title */}
        <div className="mt-8 border-b border-white/[0.08] pb-6">
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            {movie.movie.name}
          </h1>
          <p className="mt-1.5 text-sm text-neutral-400">
            {movie.movie.origin_name}
            {currentEpisode?.name && (
              <span className="ml-2 text-cinema-gold">
                · {currentEpisode.name}
              </span>
            )}
          </p>
        </div>

        {/* Servers */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0e0f14]/90 p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2.5">
            <Server size={18} className="text-cinema-gold" />
            <h2 className="font-display text-lg font-bold text-white">
              Chọn server
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {movie.episodes.map((server, index) => (
              <button
                key={server.server_name}
                type="button"
                onClick={() =>
                  navigate(`/watch/${slug}?tap=${server.server_data[0].slug}`)
                }
                className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
                  index === serverIndex
                    ? "border-cinema-gold bg-cinema-gold text-[#070709]"
                    : "border-white/10 bg-[#151822] text-neutral-300 hover:border-cinema-gold/40 hover:text-white"
                }`}
              >
                {server.server_name}
              </button>
            ))}
          </div>

          {/* Episodes Grid */}
          <div className="mt-7 border-t border-white/[0.06] pt-6">
            <h3 className="mb-4 font-display text-base font-bold text-white">
              {currentServer.server_data.length > 1
                ? "Danh sách tập"
                : "Phiên bản"}
            </h3>

            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-10">
              {currentServer.server_data.map((ep) => {
                const isActive = ep.slug === currentEpisode.slug;
                return (
                  <button
                    key={ep.slug}
                    type="button"
                    onClick={() => navigate(`/watch/${slug}?tap=${ep.slug}`)}
                    className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "border-cinema-gold bg-cinema-gold font-semibold text-[#070709]"
                        : "border-white/[0.08] bg-[#151822] text-neutral-300 hover:border-cinema-gold/40 hover:text-white"
                    }`}
                  >
                    {ep.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Description */}
        {movie.movie.content && (
          <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0e0f14]/90 p-5 sm:p-6">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cinema-gold">
              Nội dung phim
            </h2>
            <div
              className="text-sm leading-7 text-neutral-300 sm:text-[15px]"
              dangerouslySetInnerHTML={{ __html: movie.movie.content }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default Watch;
