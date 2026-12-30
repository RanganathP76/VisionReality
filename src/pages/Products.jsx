import { Link } from "react-router-dom";
import { ERPS } from "../data/erps";
import { EXTRAS, addonsFor } from "../data/erpExtras";
import { Hero, Band, Reveal, Checks, Cta } from "../components/ui";

const INCLUDED = [
  ["Cloud hosting", "We create your account, host the system and keep it updated."],
  ["Role-based logins", "Each person sees only the screens meant for their work."],
  ["Setup and training", "We configure the system and teach your staff the screens they will use."],
  ["Support", "Our team stays available after you go live."],
];

export default function Products() {
  return (
    <>
      <Hero current="Products" title="Vision Reality ERP software" text="Cloud ERP products for schools, colleges, hospitals, gyms and salons in Bangalore and Karnataka."
        aside={<ul className="hero-list">{ERPS.map((e) => <li key={e.slug}><a href={`#${e.slug}`}>{e.name}</a></li>)}</ul>} />

      <Band>
        {ERPS.map((e) => (
          <Reveal as="article" key={e.slug} id={e.slug} className="show">
            <div>
              <h2>{e.name}</h2>
              <p style={{ margin: "14px 0 20px" }}>{e.summary}</p>
              <Checks items={EXTRAS[e.slug].benefits.map(([t]) => t)} />
              <p style={{ margin: "18px 0 24px" }}>
                <b className="gold">{e.groups.reduce((n, [, l]) => n + l.length, 0)} features</b> in {e.groups.length} modules, with {addonsFor(e.slug).length} add-ons available.
              </p>
              <div className="btns">
                <Link to={`/${e.slug}`} className="btn btn-gold">Explore {e.short}</Link>
                <Link to={`/contact?interest=${encodeURIComponent(e.short)}`} className="btn btn-line">Book a demo</Link>
              </div>
            </div>
            <ul className="map show-art">
              {e.groups.map(([g, l]) => <li key={g}><b>{g}</b><small>{l.length} features</small></li>)}
            </ul>
          </Reveal>
        ))}
      </Band>

      <Band tone="cream" title="With every Vision Reality ERP">
        <div className="duo">{INCLUDED.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </Band>
      <Cta title="Which ERP do you need?" />
    </>
  );
}
