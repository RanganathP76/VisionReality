import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import { ERPS } from "../data/erps";
import { SERVICE_PAGES } from "../data/services";
import { PHONES } from "../data/contact";

const MENUS = {
  "/products": ERPS.map((e) => [`/${e.slug}`, e.short, `${e.groups.length} modules`]),
  "/services": SERVICE_PAGES.map((s) => [`/services/${s.slug}`, s.name, s.groups.map(([g]) => g).slice(0, 3).join(", ")]),
};
const NAV = [["/", "Home"], ["/products", "Products"], ["/services", "Services"], ["/projects", "Client Projects"], ["/about", "About"], ["/contact", "Contact"]];

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [shut, setShut] = useState(false);

  useEffect(() => { setOpen(false); setShut(true); }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <>
    {PHONES.length > 0 && (
      <div className="phonebar">
        <div className="wrap">
          <span>Call us</span>
          {PHONES.map((p) => <a key={p.tel} href={`tel:${p.tel}`}><Phone />{p.label}</a>)}
        </div>
      </div>
    )}
    <header className={`hdr ${scrolled ? "scrolled" : ""}`}>
      <div className="wrap hdr-in">
        <Link to="/" className="logo">Vision<span>Reality</span></Link>
        <nav className="nav" aria-label="Main">
          {NAV.map(([to, label]) => (
            <div key={to} className="nav-item" onMouseEnter={() => setShut(false)} onFocus={() => setShut(false)}>
              <NavLink to={to} end={to === "/"} className={({ isActive }) => `nav-link ${isActive ? "on" : ""}`}>
                {label}{MENUS[to] && <ChevronDown />}
              </NavLink>
              {MENUS[to] && (
                <div className={`drop ${shut ? "closed" : ""}`}>
                  {MENUS[to].map(([href, name, note]) => <Link key={href} to={href} onClick={(ev) => { ev.currentTarget.blur(); setShut(true); }}><strong>{name}</strong><small>{note}</small></Link>)}
                </div>
              )}
            </div>
          ))}
        </nav>
        {PHONES.length > 0 && (
          <div className="nav-item callwrap">
            <button type="button" className="btn btn-gold call"><Phone />Call us<ChevronDown /></button>
            <div className="drop">
              {PHONES.map((p) => <a key={p.tel} href={`tel:${p.tel}`}><strong>{p.label}</strong></a>)}
            </div>
          </div>
        )}
        <button type="button" className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>

      <nav className={`drawer ${open ? "open" : ""}`} aria-label="Mobile">
        {NAV.map(([to, label]) => MENUS[to] ? (
          <details key={to}>
            <summary>{label}</summary>
            <Link to={to}>All {label.toLowerCase()}</Link>
            {MENUS[to].map(([href, name]) => <Link key={href} to={href}>{name}</Link>)}
          </details>
        ) : <Link key={to} to={to}>{label}</Link>)}
        <div className="btns">
          {PHONES.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="btn btn-gold"><Phone />{p.label}</a>)}
        </div>
      </nav>
    </header>
    </>
  );
}
