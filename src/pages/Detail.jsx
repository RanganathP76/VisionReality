import { Link } from "react-router-dom";
import { SERVICE_PAGES } from "../data/services";
import { Hero, Band, Reveal, Checks, Flow, More, Cta } from "../components/ui";

const PROCESS = [
  ["Discuss", "Tell us about your business and what you want to achieve."],
  ["Plan", "We agree the scope, timeline and price before starting."],
  ["Build", "You see progress and give feedback."],
  ["Deliver", "We hand over the work, and can continue to support it if you choose."],
];

export default function Detail({ item }) {
  const contact = `/contact?interest=${encodeURIComponent(item.name)}`;
  return (
    <>
      <Hero trail={[["Services", "/services"]]} current={item.name} title={item.h1} text={item.summary}
        aside={<ul className="hero-list">{item.groups.map(([g]) => <li key={g}>{g}</li>)}</ul>}>
        <Link to={contact} className="btn btn-accent">Get a quote</Link>
        <Link to="/services" className="btn btn-line">All services</Link>
      </Hero>
      <Band title="Everything included">
        <div className="rows">
          {item.groups.map(([name, list]) => (
            <Reveal key={name}><h3 style={{ fontSize: "1.4rem" }}>{name}</h3><Checks items={list} /></Reveal>
          ))}
        </div>
      </Band>
      <Band tone="cream" title="How we work with you"><Flow items={PROCESS} /></Band>
      <Band title="Our other services">
        <div className="duo">
          {SERVICE_PAGES.filter((s) => s.slug !== item.slug).map((s) => (
            <div key={s.slug}><h3>{s.name}</h3><p style={{ marginBottom: 10 }}>{s.summary}</p><More to={`/services/${s.slug}`}>Learn more</More></div>
          ))}
        </div>
      </Band>
      <Cta title={`Need ${item.name.toLowerCase()}?`} to={contact} label="Contact us" />
    </>
  );
}
