function DetailSkeleton() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-[#070709] pt-20">
      <div className="flex flex-col items-center gap-4">
        <div className="h-11 w-11 animate-spin rounded-full border-2 border-white/10 border-t-cinema-gold" />
        <p className="text-sm tracking-wide text-neutral-400">
          Đang tải nội dung...
        </p>
      </div>
    </div>
  );
}

export default DetailSkeleton;
