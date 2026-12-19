import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X, Search, ArrowLeft } from "lucide-react";

import Logo from "../../../components/common/Logo";
import Navbar from "../../../components/layout/Navbar";
import SearchBar from "../../../components/common/SearchBar";
import UserMenu from "../../../components/layout/UserMenu";

export default function Header() {
  const [menuPath, setMenuPath] = useState(null);
  const [searchPath, setSearchPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  const isHome = pathname === "/";
  const open = menuPath === pathname;
  const searchOpen = searchPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const setOpen = (next) => {
    if (typeof next === "function") {
      setMenuPath(next(open) ? pathname : null);
    } else {
      setMenuPath(next ? pathname : null);
    }
  };
  const setSearchOpen = (next) => setSearchPath(next ? pathname : null);

  const solidHeader = scrolled || open || searchOpen || !isHome;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidHeader
          ? "border-b border-white/[0.08] bg-[#070709]/85 backdrop-blur-2xl shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
          : "border-b border-transparent bg-gradient-to-b from-black/80 via-black/40 to-transparent"
      }`}
    >
      {searchOpen ? (
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4">
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-neutral-300 transition hover:bg-white/10 hover:text-white"
            aria-label="Quay lại"
          >
            <ArrowLeft size={20} />
          </button>

          <SearchBar
            mobile
            autoFocus
            onSearch={() => setSearchOpen(false)}
          />

          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-neutral-300 transition hover:bg-white/10 hover:text-white"
            aria-label="Đóng tìm kiếm"
          >
            <X size={20} />
          </button>
        </div>
      ) : (
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[70px]">
          <div className="flex min-w-0 items-center gap-5 xl:gap-8">
            <Logo />

            <div className="hidden lg:block">
              <Navbar />
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <div className="hidden xl:block">
              <SearchBar />
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-200 transition hover:bg-white/10 hover:text-white xl:hidden"
              aria-label="Tìm kiếm"
            >
              <Search size={18} />
            </button>

            <UserMenu />

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-200 transition hover:bg-white/10 hover:text-white lg:hidden"
              aria-label="Menu"
              aria-expanded={open}
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {!searchOpen && open && (
        <div className="border-t border-white/[0.08] bg-[#0b0c10]/98 backdrop-blur-2xl lg:hidden max-h-[calc(100vh-4rem)] overflow-y-auto">
          <Navbar mobile onNavigate={() => setOpen(false)} />
        </div>
      )}
    </header>
  );
}
