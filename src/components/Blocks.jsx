import { Link } from "react-router-dom";

export function Hero({ eyebrow, title, text, children }) {
  return (
    <section className="hero">
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lead">{text}</p>
        {children && <div className="actions">{children}</div>}
      </div>
    </section>
  );
}

export function Cta({ title, to = "/contact", label = "Book a free demo" }) {
  return (
    <section className="section">
      <div className="wrap cta">
        <h2>{title}</h2>
        <Link to={to} className="btn btn-gold">{label}</Link>
      </div>
    </section>
  );
}
