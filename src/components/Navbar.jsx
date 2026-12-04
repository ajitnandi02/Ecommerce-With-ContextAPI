import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkStyle = ({ isActive }) =>
    isActive
      ? "font-semibold text-indigo-700"
      : "text-sm font-medium text-slate-600 transition hover:text-indigo-700";

  return (
    <>
      <header className="sticky top-0 z-20 w-full border-b border-slate-200 bg-white/95 px-5 py-4 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <NavLink to="/" className="text-2xl font-extrabold tracking-tight text-slate-900">
            <span className="text-indigo-600">ShoppingKoro</span>
          </NavLink>

          <nav className="hidden items-center gap-8 md:flex">
            <NavLink to="/" className={linkStyle}>Home</NavLink>
            <NavLink to="/about" className={linkStyle}>About</NavLink>
            <NavLink to="/contact" className={linkStyle}>Contact</NavLink>
            <NavLink to="/product" className={linkStyle}>Products</NavLink>
          </nav>

          <button
            type="button"
            className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            Explore
          </button>
        </div>
      </header>
    </>
  );
};

export default Navbar;
