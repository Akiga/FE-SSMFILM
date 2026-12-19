import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { getProfile, updateProfile } from "../../services/profileService";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getProfile();
        setUser(res.data.user);
        setUsername(res.data.user.username);
      } catch (error) {
        console.error(error);
        toast.error("Không thể tải thông tin người dùng");
      }
    };

    fetchProfile();
  }, []);

  const handleUpdate = async () => {
    if (!username.trim()) {
      toast.error("Tên người dùng không được để trống");
      return;
    }

    try {
      const res = await updateProfile({ username: username.trim() });

      setUser(res.data.user);
      setUsername(res.data.user.username);
      setIsEditing(false);

      localStorage.setItem("user", JSON.stringify(res.data.user));
      toast.success("Cập nhật thành công");
    } catch (error) {
      toast.error(error.response?.data?.message || "Có lỗi xảy ra");
    }
  };

  if (!user) {
    return (
      <div className="flex h-60 items-center justify-center rounded-2xl border border-white/[0.08] bg-[#0e0f14]/90 text-sm text-neutral-400">
        Đang tải hồ sơ...
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0e0f14]/90 p-6 sm:p-8">
      <h1 className="mb-8 font-display text-2xl font-bold text-white sm:text-3xl">
        Hồ sơ cá nhân
      </h1>

      <div className="space-y-6">
        <div className="border-b border-white/[0.06] pb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">
            Họ tên
          </p>

          {isEditing ? (
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-2.5 w-full max-w-md rounded-xl border border-white/10 bg-[#13151d] px-4 py-2.5 text-sm text-white outline-none transition focus:border-cinema-gold/60 focus:ring-2 focus:ring-cinema-gold/15"
            />
          ) : (
            <p className="mt-1.5 text-lg font-medium text-white">
              {user.username}
            </p>
          )}
        </div>

        <div className="border-b border-white/[0.06] pb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">
            Email
          </p>
          <p className="mt-1.5 text-lg font-medium text-neutral-200">
            {user.email}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">
            Vai trò
          </p>
          <span className="mt-2 inline-block rounded-full border border-cinema-gold/30 bg-cinema-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cinema-gold">
            {user.role || "User"}
          </span>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {isEditing ? (
          <>
            <button
              type="button"
              onClick={handleUpdate}
              className="rounded-full bg-cinema-gold px-6 py-2.5 text-sm font-bold text-[#070709] transition hover:bg-cinema-gold-bright"
            >
              Lưu thay đổi
            </button>

            <button
              type="button"
              onClick={() => {
                setIsEditing(false);
                setUsername(user.username);
              }}
              className="rounded-full border border-white/15 bg-white/[0.06] px-6 py-2.5 text-sm font-medium text-neutral-200 transition hover:bg-white/[0.12]"
            >
              Hủy
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="rounded-full bg-cinema-gold px-6 py-2.5 text-sm font-bold text-[#070709] transition hover:bg-cinema-gold-bright"
          >
            Chỉnh sửa
          </button>
        )}
      </div>
    </div>
  );
}
