import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function TopicCard({ topic }) {
  const Icon = topic.icon;

  return (
    <Link
      to={topic.to}
      className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e0f14]/90 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cinema-gold/40 hover:bg-[#14161e] hover:shadow-[0_18px_40px_-18px_rgba(229,185,92,0.35)]"
    >
      {/* Subtle ambient glow on hover */}
      <span
        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-45"
        style={{ background: topic.tone }}
      />

      <div className="relative flex items-center gap-4">
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-colors duration-300 group-hover:border-cinema-gold/40 group-hover:bg-cinema-gold/10"
          style={{ color: topic.tone }}
        >
          <Icon size={22} strokeWidth={1.9} />
        </span>

        <div>
          <h3 className="font-display text-base font-bold text-white transition-colors group-hover:text-cinema-gold-bright">
            {topic.title}
          </h3>
          <p className="mt-0.5 text-xs text-neutral-400">
            {topic.subtitle}
          </p>
        </div>
      </div>

      <ArrowUpRight
        size={18}
        className="relative shrink-0 text-neutral-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cinema-gold"
      />
    </Link>
  );
}

export default TopicCard;
