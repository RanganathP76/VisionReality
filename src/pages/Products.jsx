import { Link } from "react-router-dom";
import { PROJECTS } from "../data/projects";
import { Hero, Band, Reveal, Checks, Cta } from "../components/ui";

export default function Products() {
  return (
    <>
      <Hero current="Products" title="Vision Reality products" text="Software products owned and maintained by Vision Reality."
        aside={<ul className="hero-list">{PROJECTS.map((p) => <li key={p.slug}><a href={`#${p.slug}`}>{p.name}</a></li>)}</ul>} />
      <Band>
        {PROJECTS.map((p) => (
          <Reveal as="article" key={p.slug} id={p.slug} className="show">
            <div>
              <h2>{p.name}</h2>
              <p className="gold" style={{ fontWeight: 600, marginTop: 6 }}>{p.kind}</p>
              <p style={{ marginTop: 14 }}>{p.summary}</p>
              <h3 className="sub">Features</h3>
              <Checks items={p.features} />
              <h3 className="sub">How it works</h3>
              <ol className="how">{p.how.map(([t, d], i) => <li key={t}><i>{i + 1}</i><span><b>{t}.</b> {d}</span></li>)}</ol>
              {p.note && <p style={{ fontSize: ".85rem" }}>{p.note}</p>}
              <div className="btns" style={{ marginTop: 20 }}>
                {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">View live</a>}
                <Link to={`/contact?interest=${encodeURIComponent(p.name)}`} className="btn btn-line">Ask about {p.name}</Link>
              </div>
            </div>
            <div className="show-art">
              <div className="browser">
                <div className="browser-bar"><i /><i /><i /></div>
                {p.screenshots[0]
                  ? <img src={p.screenshots[0]} alt={`${p.name} screenshot 1`} loading="lazy" />
                  : <div className="cover"><b>{p.name}</b><span>{p.kind}</span></div>}
              </div>
              {p.screenshots.length > 1 && (
                <div className="shots">{p.screenshots.slice(1).map((src, i) => <img key={src} src={src} alt={`${p.name} screenshot ${i + 2}`} loading="lazy" />)}</div>
              )}
            </div>
          </Reveal>
        ))}
      </Band>
      <Cta title="Want something similar built?" text="We also build websites and custom software for your business." label="Start your project" />
    </>
  );
}
