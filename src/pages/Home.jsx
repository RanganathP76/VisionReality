import { Link } from "react-router-dom";
import ProductConsole from "../components/ProductConsole";
import { SERVICE_PAGES } from "../data/services";
import { PROJECTS } from "../data/projects";
import { Band, Reveal, Flow, More, Cta } from "../components/ui";

const PILLARS = [
  ["Products", "Software products that we own and maintain.", "/products", "See our products"],
  ["Services", "Custom software, websites and social media management, handled by one team.", "/services", "See our services"],
];
const WHY = [
  ["Our own products", "We build and run our own software, so we know what it takes after launch."],
  ["Hosting and upkeep", "We can host and look after what we build for you."],
  ["Built around your process", "Start with what you need and add more later."],
  ["One team", "Software, websites and social media from the same people."],
];
const DELIVER = [
  ["Understand", "We learn how your business works."],
  ["Plan", "We agree what to build."],
  ["Deliver", "We build, test and launch."],
  ["Support", "We stay available for changes and help."],
];
const STRIP = [...PROJECTS.map((p) => p.name), ...SERVICE_PAGES.map((s) => s.name)];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-home">
          <div>
            <h1>Software products and digital services for growing businesses</h1>
            <p className="lead">Vision Reality builds and runs its own software products, and offers website development, custom software and social media management.</p>
            <div className="btns">
              <Link to="/products" className="btn btn-gold">See our products</Link>
              <Link to="/services" className="btn btn-ghost">Explore services</Link>
            </div>
          </div>
          <ProductConsole />
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div>{[...STRIP, ...STRIP].map((m, i) => <span key={i}>{m}</span>)}</div>
      </div>

      <Band title="A product company and a services company">
        <Reveal className="duo">
          {PILLARS.map(([t, d, to, label]) => <div key={t}><h3>{t}</h3><p style={{ marginBottom: 14 }}>{d}</p><More to={to}>{label}</More></div>)}
        </Reveal>
      </Band>

      <Band tone="cream" title="Our products" text="Owned and maintained by Vision Reality.">
        <div className="grid3">
          {PROJECTS.map((p) => (
            <Reveal key={p.slug} className="lift">
              <h3>{p.name}</h3>
              <p className="gold" style={{ fontWeight: 600 }}>{p.kind}</p>
              <p style={{ marginBottom: 14 }}>{p.summary}</p>
              <More to={`/products#${p.slug}`}>Learn more</More>
            </Reveal>
          ))}
        </div>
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

      <Band tone="cream">
        <Reveal className="founder">
          <div className="mono" aria-hidden="true">RP</div>
          <div>
            <h2>Ranganath P, owner and founder</h2>
            <p style={{ margin: "12px 0 16px", maxWidth: 640 }}>Ranganath P founded Vision Reality in 2025 and owns and runs the company.</p>
            <More to="/about">About Vision Reality</More>
          </div>
        </Reveal>
      </Band>

      <Cta title="Tell us what you need" text="A question about our products, a new website or help with social media." label="Contact us" />
    </>
  );
}
