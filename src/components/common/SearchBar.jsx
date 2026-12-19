import { Search, X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar({
  mobile = false,
  autoFocus = false,
  onSearch,
}) {
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    const value = keyword.trim();
    if (!value) return;
    navigate(`/search?keyword=${encodeURIComponent(value)}`);
    setKeyword("");
    onSearch?.();
  };

  return (
    <div className={mobile ? "relative flex-1" : "relative w-52 2xl:w-64"}>
      <Search
        size={15}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
      />

      <input
        type="text"
        value={keyword}
        autoFocus={autoFocus}
        onChange={(e) => setKeyword(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
        placeholder="Tìm phim, đạo diễn..."
        className="w-full rounded-full border border-white/10 bg-white/[0.06] py-1.5 pl-9 pr-8 text-[13px] text-white backdrop-blur-md outline-none transition duration-300 placeholder:text-neutral-500 focus:border-cinema-gold/60 focus:bg-white/[0.1] focus:ring-2 focus:ring-cinema-gold/15"
      />

      {keyword && (
        <button
          type="button"
          onClick={() => setKeyword("")}
          aria-label="Xóa từ khóa"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 transition hover:text-white"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
