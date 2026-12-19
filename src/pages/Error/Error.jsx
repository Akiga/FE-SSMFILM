import { Link } from "react-router-dom";
import { Clapperboard, Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#070709] px-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cinema-gold/[0.07] blur-3xl" />
      </div>

      <div className="relative z-10 max-w-2xl text-center">
        <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-cinema-gold/30 bg-cinema-gold/10">
          <Clapperboard size={36} className="text-cinema-gold" />
        </div>

        <h1 className="font-display bg-gradient-to-b from-cinema-gold-bright to-cinema-gold/40 bg-clip-text text-8xl font-extrabold tracking-tight text-transparent md:text-9xl">
          404
        </h1>

        <h2 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
          Cảnh quay này không tồn tại
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-neutral-400 sm:text-base">
          Đường dẫn có thể đã thay đổi hoặc bộ phim đã được gỡ khỏi thư viện.
          Quay lại trang chủ để tiếp tục khám phá.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.12]"
          >
            <ArrowLeft size={16} />
            Quay lại
          </button>

          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-cinema-gold px-6 py-3 text-sm font-bold text-[#070709] transition hover:bg-cinema-gold-bright"
          >
            <Home size={16} />
            Trang chủ
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
