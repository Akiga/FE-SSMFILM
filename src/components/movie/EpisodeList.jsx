import { Play, Server } from "lucide-react";
import { Link } from "react-router-dom";

function EpisodeList({ movie }) {
  const episodes = movie?.episodes || [];

  if (episodes.length === 0) return null;

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-[#0e0f14]/90 p-6">
      <div className="mb-6 flex items-center gap-3 border-b border-white/[0.06] pb-4">
        <Server className="text-cinema-gold" size={20} />
        <h2 className="font-display text-xl font-bold text-white">
          Danh sách tập & nguồn phát
        </h2>
      </div>

      <div className="space-y-7">
        {episodes.map((server) => (
          <div key={server.server_name}>
            <div className="mb-3.5 flex items-center gap-2.5">
              <span className="rounded-md border border-cinema-gold/30 bg-cinema-gold/10 px-2.5 py-1 text-xs font-semibold text-cinema-gold-bright">
                {server.server_name}
              </span>
              <span className="text-xs text-neutral-500">
                {server.server_data.length}{" "}
                {server.server_data.length > 1 ? "tập" : "phiên bản"}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9">
              {server.server_data.map((item) => (
                <Link
                  key={`${server.server_name}-${item.slug}`}
                  to={`/watch/${movie.movie.slug}?tap=${item.slug}`}
                  className="group flex items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#151822] px-3 py-2.5 text-center text-sm font-medium text-neutral-200 transition-all duration-200 hover:border-cinema-gold/60 hover:bg-cinema-gold hover:text-[#070709]"
                >
                  <Play
                    size={12}
                    fill="currentColor"
                    className="opacity-60 transition group-hover:opacity-100"
                  />
                  <span className="truncate">{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default EpisodeList;
