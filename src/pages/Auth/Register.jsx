import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

import { register } from "../../services/authService";
import AuthLayout from "../../components/auth/AuthLayout";
import PasswordInput from "../../components/auth/PasswordInput";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.email || !formData.password) {
      toast.error("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Mật khẩu xác nhận không khớp!");
      return;
    }

    try {
      await register({
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });

      setFormData({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      toast.success("Đăng ký thành công!");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Có lỗi xảy ra");
    }
  };

  return (
    <AuthLayout
      title="Đăng ký"
      subtitle="Tạo tài khoản để cá nhân hóa trải nghiệm xem phim"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Họ và tên"
          autoComplete="name"
          className="w-full rounded-xl border border-white/10 bg-[#13151d] px-4 py-3 text-sm text-white outline-none transition placeholder:text-neutral-500 focus:border-cinema-gold/60 focus:ring-2 focus:ring-cinema-gold/15"
        />

        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          autoComplete="email"
          className="w-full rounded-xl border border-white/10 bg-[#13151d] px-4 py-3 text-sm text-white outline-none transition placeholder:text-neutral-500 focus:border-cinema-gold/60 focus:ring-2 focus:ring-cinema-gold/15"
        />

        <PasswordInput
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Mật khẩu"
          autoComplete="new-password"
        />

        <PasswordInput
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Xác nhận mật khẩu"
          autoComplete="new-password"
        />

        <button
          type="submit"
          className="w-full rounded-full bg-cinema-gold py-3 text-sm font-bold text-[#070709] transition hover:bg-cinema-gold-bright hover:shadow-[0_10px_28px_-8px_rgba(229,185,92,0.55)]"
        >
          Đăng ký
        </button>

        <p className="pt-2 text-center text-sm text-neutral-400">
          Đã có tài khoản?
          <Link
            to="/login"
            className="ml-1.5 font-semibold text-cinema-gold transition hover:text-cinema-gold-bright hover:underline"
          >
            Đăng nhập
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
