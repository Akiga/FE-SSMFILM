import { FaFacebook, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";
import Logo from "../../../components/common/Logo";

function Footer() {
  return (
    <footer className="mt-20 border-t border-white/[0.08] bg-[#050507]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 md:grid-cols-12">
        {/* Brand */}
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-7 text-neutral-400">
            Trải nghiệm điện ảnh trực tuyến chất lượng cao. Cập nhật liên tục
            phim lẻ, phim bộ, anime và TV shows mới nhất mỗi ngày.
          </p>
        </div>

        {/* Links */}
        <div className="md:col-span-3">
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-cinema-gold">
            Khám phá
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/" className="text-neutral-400 transition hover:text-white">
                Trang chủ
              </Link>
            </li>
            <li>
              <Link to="/list/phim-le" className="text-neutral-400 transition hover:text-white">
                Phim lẻ
              </Link>
            </li>
            <li>
              <Link to="/list/phim-bo" className="text-neutral-400 transition hover:text-white">
                Phim bộ
              </Link>
            </li>
            <li>
              <Link to="/list/hoat-hinh" className="text-neutral-400 transition hover:text-white">
                Hoạt hình
              </Link>
            </li>
            <li>
              <Link to="/list/tv-shows" className="text-neutral-400 transition hover:text-white">
                TV Shows
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-4">
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-cinema-gold">
            Liên hệ
          </h3>
          <div className="space-y-3.5 text-sm">
            <a
              href="mailto:manhhuynh1709@gmail.com"
              className="flex items-center gap-3 text-neutral-400 transition hover:text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                <FaEnvelope size={13} />
              </span>
              <span>manhhuynh1709@gmail.com</span>
            </a>

            <a
              href="https://facebook.com/huynhtan.manh.140"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-neutral-400 transition hover:text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                <FaFacebook size={13} />
              </span>
              <span>Huỳnh Tấn Mạnh</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-neutral-500 sm:flex-row">
          <p>© 2026 SSM Phim. All rights reserved.</p>
          <p>Dữ liệu được tổng hợp từ nguồn công khai.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
