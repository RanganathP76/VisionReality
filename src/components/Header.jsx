import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  ["/", "Home"],
  ["/products", "Products"],
  ["/services", "Services"],
  ["/projects", "Client Projects"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const style = ({ isActive }) =>
    `py-2 border-b-2 transition hover:text-[#b8860b] ${isActive ? "text-[#b8860b] border-[#b8860b]" : "border-transparent"}`;

  return (
    <header className="sticky top-0 z-50 bg-[#faf9f6] border-b border-yellow-200 shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-5 md:px-8 h-16 md:h-20">
        <Link to="/" onClick={close} className="text-2xl md:text-3xl font-extrabold text-gray-900">
          Vision<span className="text-[#b8860b]">Reality</span>
        </Link>
        <nav className="hidden lg:flex gap-7 font-semibold text-gray-800">
          {LINKS.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"} className={style}>{label}</NavLink>)}
        </nav>
        <button className="lg:hidden p-2 rounded-lg border border-yellow-300 text-[#b8860b]" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="lg:hidden flex flex-col px-5 pb-4 font-semibold text-gray-800 border-t border-yellow-100">
          {LINKS.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"} onClick={close} className={style}>{label}</NavLink>)}
        </nav>
      )}
    </header>
  );
}
