function SkeletonMovieCard() {
  return (
    <div className="flex flex-col">
      <div className="skeleton aspect-[2/3] w-full rounded-xl border border-white/[0.06]" />
      <div className="mt-2.5 space-y-1.5 px-0.5">
        <div className="skeleton h-4 w-4/5 rounded-md" />
        <div className="skeleton h-3 w-1/2 rounded-md" />
      </div>
    </div>
  );
}

export default SkeletonMovieCard;
