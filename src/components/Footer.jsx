import { Link } from "react-router-dom";
import { Instagram, Linkedin, Facebook } from "lucide-react";
import { ERPS } from "../data/erps";
import { SERVICE_PAGES } from "../data/services";
import { EMAIL, PHONES } from "../data/contact";

const SOCIAL = [
  ["Instagram", "https://www.instagram.com/vision_reality_4_u/", Instagram],
  ["LinkedIn", "https://www.linkedin.com/company/108477525/", Linkedin],
  ["Facebook", "https://www.facebook.com/profile.php?id=61579933083269", Facebook],
];

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div>
            <Link to="/" className="logo">Vision<span>Reality</span></Link>
            <p style={{ marginTop: 12 }}>ERP software, custom development and social media services from Bengaluru, Karnataka.</p>
            <ul style={{ marginTop: 16 }}>
              {PHONES.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`}>{p.label}</a></li>)}
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            </ul>
            <div className="social">
              {SOCIAL.map(([label, href, Icon]) => <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer"><Icon /></a>)}
            </div>
          </div>
          <div><h4>Products</h4><ul>{ERPS.map((e) => <li key={e.slug}><Link to={`/${e.slug}`}>{e.short}</Link></li>)}</ul></div>
          <div><h4>Services</h4><ul>{SERVICE_PAGES.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul></div>
          <div><h4>Company</h4><ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/projects">Client Projects</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul></div>
        </div>
        <div className="ftr-end"><span>© {new Date().getFullYear()} Vision Reality. All rights reserved.</span><span>Bengaluru, Karnataka, India</span></div>
      </div>
    </footer>
  );
}
