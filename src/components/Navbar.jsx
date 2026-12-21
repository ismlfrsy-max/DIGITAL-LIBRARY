import { useState } from "react";
import { NavLink } from "react-router-dom";
import { BookOpen, Menu, X } from "lucide-react";

const navItems = [
  { to: "/", label: "Dashboard" },
  { to: "/explore", label: "Explore" },
  { to: "/manage", label: "Kelola" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-lg text-sm font-medium transition ${
      isActive
        ? "bg-gradient-to-r from-purple-600/80 to-fuchsia-600/80 text-white border border-fuchsia-400/30"
        : "text-purple-200/75 hover:text-white hover:bg-white/5"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-purple-500/20 bg-[#09080f]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <NavLink
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 via-fuchsia-500 to-amber-400 text-[#09080f]">
            <BookOpen className="h-4 w-4 stroke-[2.4]" />
          </span>
          <span className="text-sm font-bold tracking-[0.2em] uppercase">
            Segesta Library
          </span>
        </NavLink>

        <nav className="hidden items-center gap-1.5 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu navigasi"
          className="inline-flex items-center justify-center rounded-lg border border-purple-500/30 p-2 text-purple-100 hover:bg-white/10 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-purple-500/20 bg-[#120f1d] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}