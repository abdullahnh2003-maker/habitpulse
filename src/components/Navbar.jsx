import { NavLink } from "react-router-dom";
import logoImg from "../image/logo.jpeg";

const navItems = [
  { to: "/", label: "Dashboard" },
  { to: "/explore", label: "Explore" },
  { to: "/manage", label: "Kelola" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5">
        <NavLink
          to="/"
          className="flex items-center gap-2.5 font-bold text-slate-900"
        >
          <img
            src={logoImg}
            alt="Logo HabitPulse"
            className="h-9 w-auto rounded-lg border border-slate-200 bg-white object-contain p-0.5 shadow-2xs"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <span className="text-base tracking-tight sm:text-lg">
            HabitPulse
          </span>
        </NavLink>

        <nav
          aria-label="Navigasi utama"
          className="flex flex-wrap items-center gap-1 sm:gap-2"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}