import { NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { getCategories, getCountries } from "../../services/movieService";

function NavDropdown({ type, title, data, path, mobile, openMenu, setOpenMenu, onNavigate }) {
  const open = openMenu === type;
  const items = data?.data?.items || [];

  const handleToggle = () => {
    setOpenMenu(open ? null : type);
  };

  return (
    <div
      className={mobile ? "w-full" : "relative"}
      onMouseEnter={!mobile ? () => setOpenMenu(type) : undefined}
      onMouseLeave={!mobile ? () => setOpenMenu(null) : undefined}
    >
      <button
        type="button"
        onClick={handleToggle}
        className={`flex shrink-0 items-center gap-1 whitespace-nowrap text-[13px] font-medium transition-colors xl:text-sm ${
          open ? "text-cinema-gold" : "text-neutral-300 hover:text-white"
        } ${mobile ? "w-full justify-between py-1 text-sm" : "py-2"}`}
        aria-expanded={open}
      >
        {title}
        <ChevronDown
          size={15}
          className={`transition-transform duration-200 ${open ? "rotate-180 text-cinema-gold" : ""}`}
        />
      </button>

      <div
        className={`transition-all duration-200 ease-out ${
          mobile
            ? open
              ? "mt-2 max-h-[50vh] overflow-y-auto opacity-100"
              : "max-h-0 overflow-hidden opacity-0"
            : `absolute top-full left-1/2 z-50 w-[560px] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-2 ${
                open
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-2 opacity-0 pointer-events-none"
              }`
        }`}
      >
        <div
          className={`rounded-2xl border border-white/10 bg-[#0e0f14]/98 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-2xl ${
            mobile ? "border-white/[0.06] bg-white/[0.03] p-3" : ""
          }`}
        >
          {items.length === 0 ? (
            <p className="py-2 text-center text-xs text-neutral-500">Đang tải danh sách...</p>
          ) : (
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-4">
              {items.map((item) => (
                <NavLink
                  key={item._id || item.slug}
                  to={`${path}/${item.slug}`}
                  onClick={() => {
                    setOpenMenu(null);
                    onNavigate?.();
                  }}
                  className={({ isActive }) =>
                    `truncate rounded-lg px-3 py-2 text-[13px] transition-colors ${
                      isActive
                        ? "bg-cinema-gold/15 text-cinema-gold font-medium"
                        : "text-neutral-300 hover:bg-white/[0.08] hover:text-white"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Navbar({ mobile = false, onNavigate }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [categories, setCategories] = useState([]);
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [cate, country] = await Promise.all([
          getCategories(),
          getCountries(),
        ]);
        setCategories(cate);
        setCountries(country);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, []);

  const navClass = ({ isActive }) =>
    `relative shrink-0 whitespace-nowrap font-medium transition-colors duration-200 ${
      mobile ? "block w-full py-1 text-sm" : "py-2 text-[13px] xl:text-sm"
    } ${
      isActive
        ? "text-cinema-gold"
        : "text-neutral-300 hover:text-white"
    } ${
      !mobile
        ? `after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-cinema-gold after:transition-transform after:duration-300 after:origin-center ${
            isActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
          }`
        : ""
    }`;

  return (
    <nav
      className={
        mobile
          ? "flex w-full flex-col items-start gap-3.5 p-5"
          : "flex flex-nowrap items-center gap-4 xl:gap-6"
      }
    >
      <NavLink to="/" end className={navClass} onClick={onNavigate}>
        Trang chủ
      </NavLink>

      <NavLink to="/list/phim-le" className={navClass} onClick={onNavigate}>
        Phim lẻ
      </NavLink>

      <NavLink to="/list/phim-bo" className={navClass} onClick={onNavigate}>
        Phim bộ
      </NavLink>

      <NavLink to="/list/hoat-hinh" className={navClass} onClick={onNavigate}>
        Hoạt hình
      </NavLink>

      <NavLink to="/list/tv-shows" className={navClass} onClick={onNavigate}>
        TV Shows
      </NavLink>

      <NavDropdown
        type="category"
        title="Thể loại"
        data={categories}
        path="/category"
        mobile={mobile}
        openMenu={openMenu}
        setOpenMenu={setOpenMenu}
        onNavigate={onNavigate}
      />

      <NavDropdown
        type="country"
        title="Quốc gia"
        data={countries}
        path="/country"
        mobile={mobile}
        openMenu={openMenu}
        setOpenMenu={setOpenMenu}
        onNavigate={onNavigate}
      />
    </nav>
  );
}
