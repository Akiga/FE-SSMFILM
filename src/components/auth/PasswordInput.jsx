import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function PasswordInput({
  name,
  value,
  onChange,
  placeholder,
  autoComplete,
}) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">
      <input
        type={show ? "text" : "password"}
        name={name}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-[#13151d] px-4 py-3 pr-12 text-sm text-white outline-none transition placeholder:text-neutral-500 focus:border-cinema-gold/60 focus:ring-2 focus:ring-cinema-gold/15"
      />

      <button
        type="button"
        onClick={() => setShow((prev) => !prev)}
        aria-label={show ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 transition hover:text-cinema-gold"
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}
