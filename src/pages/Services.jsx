import { Link } from "react-router-dom";
import { SERVICE_PAGES } from "../data/services";
import { OTHER_SERVICES } from "../data/otherServices";
import { Hero, Band, Reveal, Checks, Cta } from "../components/ui";

export default function Services() {
  return (
    <>
      <Hero current="Services" title="Software, websites and social media, done for you" text="Hire us to build and run what your business needs. Choose one service or the complete package."
        aside={<ul className="hero-list">{SERVICE_PAGES.map((s) => <li key={s.slug}><a href={`#${s.slug}`}>{s.name}</a></li>)}</ul>}>
        <Link to="/contact" className="btn btn-accent">Talk to us</Link>
      </Hero>

      {SERVICE_PAGES.map((s, i) => (
        <section key={s.slug} id={s.slug} className={`band ${i % 2 ? "cream" : ""}`}>
          <div className="wrap split">
            <div className="sticky">
              <h2>{s.name}</h2>
              <p style={{ margin: "14px 0 24px", fontSize: "1.1rem" }}>{s.summary}</p>
              <div className="btns">
                <Link to={`/services/${s.slug}`} className="btn btn-accent">See everything included</Link>
                <Link to={`/contact?interest=${encodeURIComponent(s.name)}`} className="btn btn-line">Get a quote</Link>
              </div>
            </div>
            <div>
              {s.groups.map(([name, list]) => (
                <Reveal key={name} className="lift" style={{ marginBottom: 14 }}>
                  <h3 style={{ marginBottom: 12 }}>{name}</h3>
                  <ul className="chips">{list.map((x) => <li key={x}>{x}</li>)}</ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <Band tone="sand" title="Everything else we can take on">
        <div className="rows">
          {OTHER_SERVICES.map(([name, text, list]) => (
            <Reveal key={name}>
              <div><h3 style={{ marginBottom: 8 }}>{name}</h3><p>{text}</p></div>
              <Checks items={list} />
            </Reveal>
          ))}
        </div>
      </Band>

      <Cta title="Not sure what you need?" text="Describe your business and we will suggest where to start." label="Contact us" />
    </>
  );
}
