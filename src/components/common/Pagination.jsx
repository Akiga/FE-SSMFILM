import { ChevronLeft, ChevronRight } from "lucide-react";

function Pagination({ currentPage, totalPage, onPageChange }) {
  if (totalPage <= 1) return null;

  const pages = [1];

  if (currentPage > 3) {
    pages.push("start-ellipsis");
  }

  for (
    let i = Math.max(2, currentPage - 1);
    i <= Math.min(totalPage - 1, currentPage + 1);
    i++
  ) {
    pages.push(i);
  }

  if (currentPage < totalPage - 2) {
    pages.push("end-ellipsis");
  }

  if (totalPage > 1) {
    pages.push(totalPage);
  }

  return (
    <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Trang trước"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#13151d] text-neutral-300 transition hover:border-cinema-gold/50 hover:text-cinema-gold disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft size={17} />
      </button>

      {pages.map((page, index) =>
        page === "start-ellipsis" || page === "end-ellipsis" ? (
          <span key={`${page}-${index}`} className="px-2 text-neutral-500">
            …
          </span>
        ) : (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            className={`h-10 min-w-[2.5rem] rounded-full border px-3 text-sm font-medium transition tabular-nums ${
              currentPage === page
                ? "border-cinema-gold bg-cinema-gold font-bold text-[#070709]"
                : "border-white/10 bg-[#13151d] text-neutral-300 hover:border-cinema-gold/50 hover:text-white"
            }`}
          >
            {page}
          </button>
        )
      )}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPage}
        aria-label="Trang tiếp"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#13151d] text-neutral-300 transition hover:border-cinema-gold/50 hover:text-cinema-gold disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight size={17} />
      </button>
    </div>
  );
}

export default Pagination;
