import { useState } from "react";
import toast from "react-hot-toast";
import PasswordInput from "../../components/auth/PasswordInput";
import { changePassword } from "../../services/profileService";

export default function ChangePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error("Vui lòng nhập đầy đủ thông tin.");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Mật khẩu xác nhận không khớp.");
      return;
    }

    try {
      setLoading(true);
      await changePassword({ oldPassword, newPassword });
      toast.success("Đổi mật khẩu thành công.");

      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      toast.error("Mật khẩu cũ không đúng.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0e0f14]/90 p-6 sm:p-8">
      <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
        Đổi mật khẩu
      </h1>

      <p className="mt-1.5 text-sm text-neutral-400">
        Để bảo vệ tài khoản, vui lòng nhập mật khẩu hiện tại trước khi đặt mật khẩu mới.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 max-w-lg space-y-5">
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-neutral-400">
            Mật khẩu hiện tại
          </label>
          <PasswordInput
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            placeholder="Nhập mật khẩu hiện tại"
            autoComplete="current-password"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-neutral-400">
            Mật khẩu mới
          </label>
          <PasswordInput
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Nhập mật khẩu mới"
            autoComplete="new-password"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-neutral-400">
            Xác nhận mật khẩu
          </label>
          <PasswordInput
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Nhập lại mật khẩu mới"
            autoComplete="new-password"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-cinema-gold py-3 text-sm font-bold text-[#070709] transition hover:bg-cinema-gold-bright disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Đang xử lý..." : "Đổi mật khẩu"}
        </button>
      </form>
    </div>
  );
}
