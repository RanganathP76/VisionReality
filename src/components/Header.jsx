import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const LINKS = [
  ["/school-erp", "School ERP"],
  ["/college-erp", "College ERP"],
  ["/hospital-erp", "Hospital ERP"],
  ["/services", "Services"],
  ["/portfolio", "Our Work"],
  ["/about", "About"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="header">
      <div className="wrap nav">
        <Link to="/" className="logo" onClick={close}>Vision <span>Reality</span></Link>
        <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "links open" : "links"}>
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={close}>{label}</NavLink>
          ))}
          <Link to="/contact" className="btn btn-gold" onClick={close}>Book a demo</Link>
        </nav>
      </div>
    </header>
  );
}
