import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { History as HistoryIcon, Play, Trash2 } from "lucide-react";

import { getHistory, removeHistory } from "../../services/historyService";
import { getImageUrl } from "../../utils/image";

function History() {
  const [histories, setHistories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await getHistory();
        setHistories(res.data?.histories || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const handleDelete = async (slug) => {
    try {
      await removeHistory(slug);
      setHistories((prev) => prev.filter((item) => item.slug !== slug));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0e0f14]/90 p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-3 border-b border-white/[0.06] pb-4">
        <HistoryIcon className="text-cinema-gold" size={22} />
        <h1 className="font-display text-2xl font-bold text-white">
          Lịch sử xem
        </h1>
      </div>

      {loading ? (
        <div className="py-16 text-center text-sm text-neutral-400">
          Đang tải lịch sử...
        </div>
      ) : histories.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <HistoryIcon size={36} className="mb-3 text-neutral-600" />
          <p className="text-neutral-400">Bạn chưa xem phim nào.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {histories.map((item) => (
            <div
              key={item._id || item.slug}
              className="group overflow-hidden rounded-xl border border-white/[0.08] bg-[#13151d] transition hover:border-cinema-gold/40"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <img
                  src={getImageUrl(item.poster)}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                {item.episode && (
                  <span className="absolute bottom-2 left-2 rounded-md border border-cinema-gold/30 bg-black/75 px-2 py-0.5 text-[11px] font-medium text-cinema-gold-bright backdrop-blur">
                    Đã xem: {item.episode}
                  </span>
                )}
              </div>

              <div className="p-4">
                <h2 className="truncate font-semibold text-white">
                  {item.name}
                </h2>
                <p className="mt-1 text-xs text-neutral-500">
                  {new Date(item.watchedAt).toLocaleString("vi-VN")}
                </p>

                <div className="mt-4 flex items-center gap-2">
                  <Link
                    to={`/watch/${item.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-cinema-gold py-2 text-xs font-bold text-[#070709] transition hover:bg-cinema-gold-bright"
                  >
                    <Play size={12} fill="currentColor" />
                    Xem lại
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(item.slug)}
                    aria-label="Xóa khỏi lịch sử"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-400 transition hover:bg-rose-500/20"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default History;
