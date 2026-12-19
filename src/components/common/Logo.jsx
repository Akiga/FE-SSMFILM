import { Link } from "react-router-dom";
import logo from "../../assets/img/logo.png";

export default function Logo() {
  return (
    <Link to="/" className="group flex shrink-0 items-center gap-2.5 select-none">
      <img
        src={logo}
        alt="SSM Phim"
        className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-105"
      />

      <div className="hidden whitespace-nowrap sm:block">
        <span className="block font-display text-[17px] font-extrabold leading-none tracking-tight text-white">
          SSM <span className="text-cinema-gold">PHIM</span>
        </span>
        <span className="mt-0.5 block text-[9px] font-medium uppercase tracking-[0.22em] text-neutral-400">
          Cinema Online
        </span>
      </div>
    </Link>
  );
}
