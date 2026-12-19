import art from "../../assets/img/hinh-nen-1920-1080-thumbnail.jpg";

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="grid min-h-screen pt-16 lg:grid-cols-2 lg:pt-[72px]">
      <div className="relative hidden overflow-hidden lg:block">
        <img
          src={art}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/45 to-[#070709]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#070709]" />
        <div className="absolute inset-x-12 bottom-16 max-w-md">
          <span className="inline-block rounded-full border border-cinema-gold/40 bg-cinema-gold/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cinema-gold">
            SSM Phim Cinema
          </span>
          <p className="mt-4 font-display text-4xl font-extrabold leading-tight text-white">
            Thế giới điện ảnh trong tầm tay bạn.
          </p>
          <p className="mt-3 text-sm leading-6 text-neutral-300">
            Lưu danh sách yêu thích, đồng bộ lịch sử xem và thưởng thức phim sắc nét mọi lúc.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#0e0f14]/90 p-8 shadow-[0_24px_70px_rgba(0,0,0,0.65)] backdrop-blur-xl">
          <h1 className="font-display text-3xl font-extrabold text-white">
            {title}
          </h1>
          <p className="mt-1.5 text-sm text-neutral-400">{subtitle}</p>
          <div className="mt-7">{children}</div>
        </div>
      </div>
    </div>
  );
}
