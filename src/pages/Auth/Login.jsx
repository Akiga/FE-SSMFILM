import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useState } from "react";

import { login } from "../../services/authService";
import AuthLayout from "../../components/auth/AuthLayout";
import PasswordInput from "../../components/auth/PasswordInput";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    try {
      const res = await login(formData);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      window.dispatchEvent(new Event("auth-changed"));

      toast.success("Đăng nhập thành công!");
      navigate("/");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Đăng nhập thất bại."
      );
    }
  };

  return (
    <AuthLayout
      title="Đăng nhập"
      subtitle="Chào mừng bạn quay trở lại rạp phim SSM"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full rounded-xl border border-white/10 bg-[#13151d] px-4 py-3 text-sm text-white outline-none transition placeholder:text-neutral-500 focus:border-cinema-gold/60 focus:ring-2 focus:ring-cinema-gold/15"
        />

        <PasswordInput
          name="password"
          autoComplete="current-password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Mật khẩu"
        />

        <button
          type="submit"
          className="w-full rounded-full bg-cinema-gold py-3 text-sm font-bold text-[#070709] transition hover:bg-cinema-gold-bright hover:shadow-[0_10px_28px_-8px_rgba(229,185,92,0.55)]"
        >
          Đăng nhập
        </button>

        <p className="pt-2 text-center text-sm text-neutral-400">
          Chưa có tài khoản?
          <Link
            to="/register"
            className="ml-1.5 font-semibold text-cinema-gold transition hover:text-cinema-gold-bright hover:underline"
          >
            Đăng ký
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
