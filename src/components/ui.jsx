import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Phone } from "lucide-react";
import { PHONES } from "../data/contact";

// Fades a block in when it scrolls into view. Content is visible without JavaScript.
export function Reveal({ children, className = "", as: Tag = "div", ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("wait");
    const io = new IntersectionObserver(([x]) => {
      if (x.isIntersecting) { el.classList.remove("wait"); io.disconnect(); }
    }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`rv ${className}`} {...rest}>{children}</Tag>;
}

export function Band({ id, tone = "", title, text, children }) {
  return (
    <section id={id} className={`band ${tone}`}>
      <div className="wrap">
        {title && <Reveal className="head"><h2>{title}</h2>{text && <p>{text}</p>}</Reveal>}
        {children}
      </div>
    </section>
  );
}

export function Crumbs({ trail = [], current }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {trail.map(([label, to]) => <span key={to}>/ <Link to={to}>{label}</Link></span>)}
      <span>/ {current}</span>
    </nav>
  );
}

export function Hero({ trail, current, title, text, aside, children }) {
  return (
    <section className="hero">
      <div className={`wrap ${aside ? "hero-side" : ""}`}>
        <div>
          <Crumbs trail={trail} current={current} />
          <h1>{title}</h1>
          <p className="lead">{text}</p>
          {children && <div className="btns">{children}</div>}
        </div>
        {aside}
      </div>
    </section>
  );
}

export function More({ to, children }) {
  return <Link to={to} className="more">{children}<ArrowRight /></Link>;
}

export function Checks({ items, one }) {
  return <ul className={`checks ${one ? "one" : ""}`}>{items.map((x) => <li key={x}><Check />{x}</li>)}</ul>;
}

export function Flow({ items }) {
  return (
    <Reveal>
      <ol className="flow">{items.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </Reveal>
  );
}

export function Faqs({ items }) {
  return <div className="faqs">{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>;
}

export function Cta({ title, text, to = "/contact", label = "Book a free demo" }) {
  const phone = PHONES[0];
  return (
    <section className="cta">
      <Reveal className="wrap">
        <div><h2>{title}</h2>{text && <p>{text}</p>}</div>
        <div className="btns">
          <Link to={to} className="btn btn-gold">{label}</Link>
          {phone && <a href={`tel:${phone.tel}`} className="btn btn-ghost"><Phone />{phone.label}</a>}
        </div>
      </Reveal>
    </section>
  );
}
