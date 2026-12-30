import { useState } from "react";
import { Link } from "react-router-dom";
import ErpConsole from "../components/ErpConsole";
import { ERPS } from "../data/erps";
import { SERVICE_PAGES } from "../data/services";
import { PROJECTS } from "../data/projects";
import { Band, Reveal, Checks, Flow, More, Cta } from "../components/ui";

const PILLARS = [
  ["Products", "ERP software we develop and run for schools, colleges, hospitals, gyms and salons.", "/products", "See the five ERPs"],
  ["Services", "Custom software, websites and social media management, handled by one team.", "/services", "See our services"],
  ["Client work", "Websites and web apps we have built and delivered to their owners.", "/projects", "See client projects"],
];
const WHY = [
  ["Our own ERP products", "We develop the software ourselves, so we can explain it, change it and support it."],
  ["Cloud hosted and managed", "No server to buy for our ERPs. We host and look after them."],
  ["Set up around your process", "Start with the modules you need and add more later."],
  ["One team", "Software, websites and social media from the same people."],
];
const DELIVER = [
  ["Understand", "We learn how your institution or business works."],
  ["Plan", "We agree what to set up or build."],
  ["Deliver", "We build, test and launch."],
  ["Support", "We stay available for changes and help."],
];
const MODULES = [...new Set(ERPS.flatMap((e) => e.groups.map(([g]) => g)))];

function Explorer() {
  const [on, setOn] = useState(0);
  return (
    <div className="explorer">
      <div className="explorer-list">
        {ERPS.map((e, i) => <button key={e.slug} type="button" className={i === on ? "on" : ""} aria-pressed={i === on} onClick={() => setOn(i)}>{e.name.replace("Vision Reality ", "")}</button>)}
      </div>
      {ERPS.map((e, i) => (
        <article key={e.slug} className="panel" hidden={i !== on}>
          <h3 style={{ fontSize: "1.5rem" }}>{e.name}</h3>
          <p style={{ margin: "10px 0 20px" }}>{e.summary}</p>
          <ul className="chips">{e.groups.map(([g]) => <li key={g}>{g}</li>)}</ul>
          <h4 style={{ margin: "24px 0 12px" }}>Who uses it</h4>
          <Checks items={e.roles.map(([r]) => r)} />
          <p style={{ marginTop: 24 }}><Link to={`/${e.slug}`} className="btn btn-gold">Explore {e.short}</Link></p>
        </article>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-home">
          <div>
            <h1>ERP software and digital services for growing institutions and businesses</h1>
            <p className="lead">We develop ERP products for schools, colleges, hospitals, gyms and salons, and we build websites, custom software and social media presence for clients.</p>
            <div className="btns">
              <Link to="/products" className="btn btn-gold">See our products</Link>
              <Link to="/services" className="btn btn-ghost">Explore services</Link>
            </div>
          </div>
          <ErpConsole />
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div>{[...MODULES, ...MODULES].map((m, i) => <span key={i}>{m}</span>)}</div>
      </div>

      <Band title="A product company and a services company">
        <Reveal className="trio">
          {PILLARS.map(([t, d, to, label]) => <div key={t}><h3>{t}</h3><p>{d}</p><More to={to}>{label}</More></div>)}
        </Reveal>
      </Band>

      <Band tone="cream" title="ERP software developed by Vision Reality" text="Five cloud products, each built around the daily work of one kind of institution or business. Choose one to see what is inside.">
        <Explorer />
      </Band>

      <Band title="What you get when you work with us">
        <div className="duo">
          {WHY.map(([t, d]) => <Reveal key={t}><h3>{t}</h3><p>{d}</p></Reveal>)}
        </div>
      </Band>

      <Band tone="sand" title="We also build and manage for you">
        <div className="grid3">
          {SERVICE_PAGES.map((s) => (
            <Reveal key={s.slug} className="lift">
              <h3>{s.name}</h3>
              <p style={{ marginBottom: 16 }}>{s.summary}</p>
              <ul className="chips" style={{ marginBottom: 20 }}>{s.groups.map(([g]) => <li key={g}>{g}</li>)}</ul>
              <More to={`/services/${s.slug}`}>Learn more</More>
            </Reveal>
          ))}
        </div>
      </Band>

      <Band title="How we work">
        <Flow items={DELIVER} />
      </Band>

      <Band tone="cream" title="Delivered for our clients" text="Built by us as a service. Owned by our clients.">
        <div className="scroller">
          {PROJECTS.map((p) => (
            <Link key={p.slug} to={`/projects#${p.slug}`} className="lift">
              <h3>{p.name}</h3>
              <p className="kind">{p.kind}</p>
              <p>{p.summary}</p>
            </Link>
          ))}
        </div>
        <More to="/projects">Read about each project</More>
      </Band>

      <Band>
        <Reveal className="founder">
          <div className="mono" aria-hidden="true">RP</div>
          <div>
            <h2>Founded by Ranganath P</h2>
            <p style={{ margin: "12px 0 16px", maxWidth: 640 }}>Ranganath P started Vision Reality in 2025 to build software products and give businesses one dependable technology team.</p>
            <More to="/about">About Vision Reality</More>
          </div>
        </Reveal>
      </Band>

      <Cta title="Tell us what you need" text="An ERP demo, a new website or help with social media." label="Contact us" />
    </>
  );
}
