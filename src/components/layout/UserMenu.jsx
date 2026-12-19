import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { User, LogOut, Heart, History, ChevronDown } from "lucide-react";
import toast from "react-hot-toast";

function getStoredUser() {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function UserMenu() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [, setVersion] = useState(0);
  const [openPath, setOpenPath] = useState(null);
  const menuRef = useRef(null);

  const open = openPath === pathname;
  const user = getStoredUser();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!menuRef.current?.contains(e.target)) {
        setOpenPath(null);
      }
    };
    const handleStorage = () => setVersion((v) => v + 1);

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("storage", handleStorage);
    window.addEventListener("auth-changed", handleStorage);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("auth-changed", handleStorage);
    };
  }, []);

  const closeMenu = () => setOpenPath(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setOpenPath(null);
    setVersion((v) => v + 1);
    toast.success("Đăng xuất thành công!");
    navigate("/");
  };

  if (!user) {
    return (
      <Link
        to="/login"
        className="shrink-0 whitespace-nowrap rounded-full bg-cinema-gold px-4 py-1.5 text-[13px] font-bold text-[#070709] transition hover:bg-cinema-gold-bright hover:shadow-[0_0_24px_rgba(229,185,92,0.35)]"
        style={{ color: "#070709" }}
      >
        Đăng nhập
      </Link>
    );
  }

  const initial = (user.username || user.email || "U").charAt(0).toUpperCase();

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpenPath(open ? null : pathname)}
        className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] py-1 pl-1 pr-2.5 backdrop-blur-md transition hover:border-cinema-gold/40 hover:bg-white/[0.1]"
      >
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-cinema-gold text-xs font-bold text-[#070709]">
          {initial}
        </div>
        <span className="hidden max-w-[110px] truncate text-sm font-medium text-neutral-100 md:block">
          {user.username || "Tài khoản"}
        </span>
        <ChevronDown
          size={14}
          className={`hidden text-neutral-400 transition-transform md:block ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-60 overflow-hidden rounded-2xl border border-white/10 bg-[#0e0f14]/98 shadow-[0_24px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
          <div className="border-b border-white/[0.08] px-4 py-3.5">
            <p className="truncate text-sm font-semibold text-white">
              {user.username || "Người dùng"}
            </p>
            <p className="mt-0.5 truncate text-xs text-neutral-400">
              {user.email}
            </p>
          </div>

          <div className="p-1.5">
            <Link
              to="/account/profile"
              onClick={closeMenu}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-neutral-200 transition hover:bg-white/[0.08] hover:text-white"
            >
              <User size={16} className="text-cinema-gold" />
              Trang cá nhân
            </Link>

            <Link
              to="/account/favorites"
              onClick={closeMenu}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-neutral-200 transition hover:bg-white/[0.08] hover:text-white"
            >
              <Heart size={16} className="text-cinema-crimson-bright" />
              Phim yêu thích
            </Link>

            <Link
              to="/account/history"
              onClick={closeMenu}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-neutral-200 transition hover:bg-white/[0.08] hover:text-white"
            >
              <History size={16} className="text-neutral-400" />
              Lịch sử xem
            </Link>
          </div>

          <div className="border-t border-white/[0.08] p-1.5">
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-rose-400 transition hover:bg-rose-500/10 hover:text-rose-300"
            >
              <LogOut size={16} />
              Đăng xuất
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
