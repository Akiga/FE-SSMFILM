import { Users } from "lucide-react";

function ActorList({ actors }) {
  const validActors = (actors || []).filter(
    (name) => typeof name === "string" && name.trim().length > 0
  );

  if (validActors.length === 0) return null;

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0e0f14]/90 p-6">
      <div className="mb-6 flex items-center gap-3 border-b border-white/[0.06] pb-4">
        <Users className="text-cinema-gold" size={20} />
        <h2 className="font-display text-xl font-bold text-white">
          Diễn viên
        </h2>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {validActors.map((actor, index) => (
          <div
            key={`${actor}-${index}`}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#151822] py-1.5 pl-1.5 pr-4 transition hover:border-cinema-gold/40"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cinema-gold/15 text-xs font-bold text-cinema-gold">
              {actor.trim().charAt(0).toUpperCase()}
            </span>
            <span className="text-sm text-neutral-200">{actor}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ActorList;
