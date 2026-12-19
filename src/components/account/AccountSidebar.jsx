import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import {
  User,
  Heart,
  History,
  LockKeyhole,
  LogOut,
} from "lucide-react";
import { getProfile } from "../../services/profileService";

export default function AccountSidebar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getProfile();
        setUser(res.data.user);
      } catch (error) {
        console.error(error);
        toast.error("Không thể tải thông tin người dùng");
      }
    };

    fetchProfile();
  }, []);

  const menus = [
    {
      title: "Hồ sơ",
      path: "/account/profile",
      icon: User,
    },
    {
      title: "Yêu thích",
      path: "/account/favorites",
      icon: Heart,
    },
    {
      title: "Lịch sử xem",
      path: "/account/history",
      icon: History,
    },
    {
      title: "Đổi mật khẩu",
      path: "/account/change-password",
      icon: LockKeyhole,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("auth-changed"));
    toast.success("Đăng xuất thành công!");
    navigate("/");
  };

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0e0f14]/90 p-6">
      <div className="flex flex-col items-center text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-cinema-gold/40 bg-cinema-gold/15 font-display text-2xl font-extrabold text-cinema-gold">
          {user?.username ? user.username.charAt(0).toUpperCase() : "U"}
        </div>

        <h2 className="mt-4 font-display text-lg font-bold text-white">
          {user?.username || "Người dùng"}
        </h2>

        <p className="mt-0.5 text-xs text-neutral-400">
          {user?.email}
        </p>
      </div>

      <hr className="my-6 border-white/[0.08]" />

      <div className="space-y-1.5">
        {menus.map((menu) => {
          const Icon = menu.icon;
          return (
            <NavLink
              key={menu.path}
              to={menu.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-cinema-gold font-semibold text-[#070709]"
                    : "text-neutral-300 hover:bg-white/[0.06] hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {menu.title}
            </NavLink>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleLogout}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 py-2.5 text-sm font-semibold text-rose-400 transition hover:bg-rose-500/20"
      >
        <LogOut size={16} />
        Đăng xuất
      </button>
    </div>
  );
}
