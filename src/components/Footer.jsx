import { Link } from "react-router-dom";
import { COMPANY } from "../data/company";
import { ERPS } from "../data/erps";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          <p className="logo">Vision <span>Reality</span></p>
          <p>IT products and services from {COMPANY.city}, {COMPANY.state}.</p>
        </div>
        <div>
          <h3>ERP software</h3>
          {ERPS.map((e) => <Link key={e.slug} to={`/${e.slug}`}>{e.name}</Link>)}
        </div>
        <div>
          <h3>Company</h3>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Our Work</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Reach us</h3>
          {COMPANY.email && <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>}
          <a href={`tel:${COMPANY.phoneLink}`}>{COMPANY.phone}</a>
          <a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={COMPANY.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={COMPANY.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
        </div>
      </div>
      <p className="wrap copy">© 2026 Vision Reality. All rights reserved.</p>
    </footer>
  );
}
