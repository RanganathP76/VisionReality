import "./footer.css";
import { Link } from "react-router-dom";
import { ERPS } from "../data/erps";
import { SERVICE_PAGES } from "../data/services";

export default function Footer() {
  return (
    <footer className="vr-footer">
      <div className="container foot">
        <div className="col brand">
          <h4>
            Vision<span className="gold">Reality</span>
          </h4>
          <p className="muted">Intelligent Web, Software & Growth.</p>
        </div>

        <div className="col">
          <h5>Contact</h5>
          <p className="muted">visionreality4uofficial@gmail.com</p>
          <p className="muted">+91 74833 88536</p>

          {/* Social Icons */}
          <div className="social-icons" style={{ marginTop: "8px", display: "flex", gap: "12px" }}>
            <a href="https://www.instagram.com/vision_reality_4_u/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://www.linkedin.com/company/108477525/" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://www.facebook.com/profile.php?id=61579933083269" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook"></i>
            </a>
          </div>
        </div>
      </div>

      <nav className="container grid sm:grid-cols-3 gap-6 text-sm text-gray-600" style={{ paddingBottom: 32 }}>
        <div className="space-y-2">
          <p className="font-bold text-gray-900">Products</p>
          {ERPS.map((e) => <Link key={e.slug} to={`/${e.slug}`} className="block">{e.short}</Link>)}
        </div>
        <div className="space-y-2">
          <p className="font-bold text-gray-900">Services</p>
          {SERVICE_PAGES.map((x) => <Link key={x.slug} to={`/services/${x.slug}`} className="block">{x.name}</Link>)}
        </div>
        <div className="space-y-2">
          <p className="font-bold text-gray-900">Company</p>
          <Link to="/projects" className="block">Client Projects</Link>
          <Link to="/about" className="block">About</Link>
          <Link to="/contact" className="block">Contact</Link>
        </div>
      </nav>

      <div className="container tiny">
        © {new Date().getFullYear()} VisionReality. All rights reserved.
      </div>
    </footer>
  );
}

