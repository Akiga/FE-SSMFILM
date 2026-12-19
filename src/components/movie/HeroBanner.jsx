import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Info, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { getImageUrl } from "../../utils/image";

import hinh1 from "../../assets/img/hinh-nen-1920-1080-thumbnail.jpg";
import hinh2 from "../../assets/img/hinh-nen-may-tinh-anime-4k (111).jpg";

const FALLBACK_BANNERS = [
  {
    id: "fallback-1",
    image: hinh1,
    poster: hinh1,
    title: "SSM Cinema",
    originName: "Trải nghiệm điện ảnh tại gia",
    description: "Khám phá kho phim lẻ, phim bộ và hoạt hình chất lượng cao, cập nhật mỗi ngày.",
    rating: 9.2,
    year: "2026",
    badge: "Nổi bật",
    watchTo: "/list",
    detailTo: "/list",
  },
  {
    id: "fallback-2",
    image: hinh2,
    poster: hinh2,
    title: "Anime Tuyển Chọn",
    originName: "Featured Anime Collection",
    description: "Những tác phẩm hoạt hình Nhật Bản đặc sắc với hình ảnh sắc nét và vietsub mượt mà.",
    rating: 8.9,
    year: "2025",
    badge: "Anime",
    watchTo: "/list/hoat-hinh",
    detailTo: "/list/hoat-hinh",
  },
];

const SLIDE_MS = 7000;

export default function HeroBanner({ featuredMovies = [] }) {
  const [current, setCurrent] = useState(0);

  const banners = useMemo(() => {
    const dynamic = (featuredMovies || [])
      .filter((m) => m && (m.thumb_url || m.poster_url) && m.slug)
      .slice(0, 5)
      .map((m) => {
        const rating = Number(m.imdb?.vote_average || m.tmdb?.vote_average) || 0;
        return {
          id: m._id || m.slug,
          image: getImageUrl(m.thumb_url || m.poster_url),
          poster: getImageUrl(m.poster_url || m.thumb_url),
          title: m.name,
          originName: m.origin_name,
          description:
            m.episode_current
              ? `${m.origin_name ? `${m.origin_name} · ` : ""}Cập nhật ${m.episode_current}${m.lang ? ` · ${m.lang}` : ""}.`
              : `Thưởng thức trọn vẹn với chất lượng hình ảnh sắc nét tại SSM Phim.`,
          rating,
          year: m.year,
          quality: m.quality,
          badge: m.episode_current || "Mới cập nhật",
          watchTo: `/watch/${m.slug}`,
          detailTo: `/movie/${m.slug}`,
        };
      });

    return dynamic.length > 0 ? dynamic : FALLBACK_BANNERS;
  }, [featuredMovies]);

  const activeIndex = current % banners.length;

  useEffect(() => {
    const timer = setTimeout(
      () => setCurrent((prev) => (prev + 1) % banners.length),
      SLIDE_MS
    );
    return () => clearTimeout(timer);
  }, [activeIndex, banners.length]);

  const active = banners[activeIndex] || banners[0];

  const handlePrev = () =>
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  const handleNext = () =>
    setCurrent((prev) => (prev + 1) % banners.length);

  return (
    <section className="relative flex min-h-[580px] h-[82vh] max-h-[840px] w-full items-end overflow-hidden bg-[#070709]">
      {/* Backdrop */}
      <AnimatePresence mode="sync">
        <motion.div
          key={active.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={active.image}
            alt={active.title}
            className="animate-ken-burns h-full w-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Cinematic Vignettes */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/70 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/30 to-black/35" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#070709] to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-14 pt-28 sm:pb-16 lg:pb-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          {/* Left Copy */}
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Eyebrow + Meta */}
                <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cinema-gold/40 bg-cinema-gold/15 px-3 py-1 font-semibold uppercase tracking-wider text-cinema-gold">
                    <span className="h-1.5 w-1.5 rounded-full bg-cinema-gold" />
                    Nổi bật
                  </span>

                  {active.rating > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-cinema-gold-bright backdrop-blur-md">
                      <Star size={12} fill="currentColor" />
                      {active.rating.toFixed(1)}
                    </span>
                  )}

                  {active.year && (
                    <span className="rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-neutral-200 backdrop-blur-md">
                      {active.year}
                    </span>
                  )}

                  {active.quality && (
                    <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-white backdrop-blur-md">
                      {active.quality}
                    </span>
                  )}

                  {active.badge && (
                    <span className="rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-neutral-200 backdrop-blur-md">
                      {active.badge}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.8)] sm:text-5xl lg:text-6xl">
                  {active.title}
                </h1>

                {active.originName && (
                  <p className="mt-2.5 text-sm font-medium tracking-wide text-cinema-gold/90 sm:text-base">
                    {active.originName}
                  </p>
                )}

                <p className="mt-4 max-w-xl line-clamp-2 text-sm leading-7 text-neutral-300 sm:text-base">
                  {active.description}
                </p>

                {/* Actions */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to={active.watchTo}
                    className="inline-flex items-center gap-2.5 rounded-full bg-cinema-gold px-7 py-3.5 text-sm font-bold text-[#070709] shadow-[0_12px_32px_-8px_rgba(229,185,92,0.55)] transition hover:-translate-y-0.5 hover:bg-cinema-gold-bright"
                  >
                    <Play size={16} fill="currentColor" />
                    Xem ngay
                  </Link>

                  <Link
                    to={active.detailTo}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/35 hover:bg-white/[0.15]"
                  >
                    <Info size={16} />
                    Chi tiết
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Slide Controls (Desktop) */}
          <div className="hidden flex-col items-end gap-3 lg:flex">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Banner trước"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-neutral-200 backdrop-blur-md transition hover:border-cinema-gold/50 hover:text-cinema-gold"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Banner tiếp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-neutral-200 backdrop-blur-md transition hover:border-cinema-gold/50 hover:text-cinema-gold"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              {banners.map((item, i) => {
                const isActive = i === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrent(i)}
                    aria-label={`Chọn ${item.title}`}
                    className={`group relative h-14 w-24 overflow-hidden rounded-lg border transition-all duration-300 ${
                      isActive
                        ? "border-cinema-gold shadow-[0_0_20px_rgba(229,185,92,0.3)] scale-105"
                        : "border-white/15 opacity-55 hover:opacity-90"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                    {isActive && (
                      <span
                        key={activeIndex}
                        className="hero-progress absolute inset-x-0 bottom-0 h-[3px] bg-cinema-gold"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Progress Dots */}
        <div className="mt-7 flex gap-2 lg:hidden">
          {banners.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Xem banner ${item.title}`}
              className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/20"
            >
              {i === activeIndex && (
                <span
                  key={activeIndex}
                  className="hero-progress absolute inset-0 bg-cinema-gold"
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
