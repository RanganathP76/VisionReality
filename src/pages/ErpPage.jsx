import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { ERPS } from "../data/erps";
import { EXTRAS, addonsFor } from "../data/erpExtras";
import { Hero, Band, Reveal, Checks, Flow, Faqs, Cta } from "../components/ui";

const JUMP = [["overview", "Overview"], ["users", "Who uses it"], ["features", "Features"], ["addons", "Add-ons"], ["process", "Getting started"], ["faq", "Questions"]];

function useActive(slug) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const io = new IntersectionObserver((list) => list.forEach((x) => x.isIntersecting && setActive(x.target.id)), { rootMargin: "-35% 0px -55% 0px" });
    JUMP.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const atTop = () => window.scrollY < 250 && setActive("");
    window.addEventListener("scroll", atTop, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", atTop); };
  }, [slug]);
  return active;
}

function Roles({ roles }) {
  const [on, setOn] = useState(0);
  return (
    <div className="explorer">
      <div className="explorer-list">
        {roles.map(([t], i) => <button key={t} type="button" className={i === on ? "on" : ""} aria-pressed={i === on} onClick={() => setOn(i)}>{t}</button>)}
      </div>
      {roles.map(([t, d], i) => (
        <div key={t} className="panel" hidden={i !== on}>
          <h3 style={{ fontSize: "1.45rem", marginBottom: 12 }}>{t}</h3>
          <p style={{ fontSize: "1.15rem" }}>{d}</p>
        </div>
      ))}
    </div>
  );
}

export default function ErpPage({ erp }) {
  const extra = EXTRAS[erp.slug];
  const addons = addonsFor(erp.slug);
  const count = erp.groups.reduce((n, [, list]) => n + list.length, 0);
  const demo = `/contact?interest=${encodeURIComponent(erp.short)}`;
  const active = useActive(erp.slug);

  return (
    <>
      <Hero trail={[["Products", "/products"]]} current={erp.name} title={erp.h1} text={erp.summary}
        aside={<ul className="hero-list">{erp.roles.map(([r]) => <li key={r}>{r}</li>)}</ul>}>
        <Link to={demo} className="btn btn-accent">Book a free demo</Link>
        <a href="#features" className="btn btn-line">See all {count} features</a>
      </Hero>

      <nav className="subnav" aria-label="On this page">
        <div className="wrap">{JUMP.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>{label}</a>)}</div>
      </nav>

      <section id="overview" className="band">
        <div className="wrap split">
          <div>
            <h2 style={{ marginBottom: 28 }}>What {erp.short} does for you</h2>
            {erp.about.map(([t, d]) => <div key={t} style={{ marginBottom: 24 }}><h3 style={{ marginBottom: 8 }}>{t}</h3><p>{d}</p></div>)}
          </div>
          <div>
            {extra.benefits.map(([t, d]) => <Reveal key={t} className="lift" style={{ marginBottom: 14 }}><h3>{t}</h3><p>{d}</p></Reveal>)}
          </div>
        </div>
      </section>

      <Band id="users" tone="cream" title={`Who uses ${erp.short}`} text="Each role gets its own login and sees what it needs.">
        <Roles roles={erp.roles} key={erp.slug} />
      </Band>

      <Band id="features" title={`All ${erp.short} features`} text={`${count} features in ${erp.groups.length} areas.`}>
        <div className="rows">
          {erp.groups.map(([name, list]) => (
            <Reveal key={name}>
              <div><h3 style={{ fontSize: "1.4rem", marginBottom: 8 }}>{name}</h3><p>{extra.groups[name]}</p></div>
              <Checks items={list} />
            </Reveal>
          ))}
        </div>
      </Band>

      <Band id="addons" tone="dark" title="Add-on features" text="Add these when you need them. They are available on request and quoted separately.">
        <div className="addons">
          {addons.map((a) => <div key={a.name}><h3><Plus />{a.name}</h3><p>{a.text}</p></div>)}
        </div>
      </Band>

      <Band id="process" title="Getting started"><Flow items={erp.how} /></Band>
      <Band id="faq" tone="cream" title="Common questions"><Faqs items={erp.faqs} /></Band>

      <Band title="Our other ERP products">
        <div className="btns">{ERPS.filter((e) => e.slug !== erp.slug).map((e) => <Link key={e.slug} to={`/${e.slug}`} className="btn btn-line">{e.short}</Link>)}</div>
      </Band>

      <Cta title={`See ${erp.short} working`} text="Tell us about your setup and we will walk you through the screens." to={demo} />
    </>
  );
}
