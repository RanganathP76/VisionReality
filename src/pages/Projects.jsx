import { PROJECTS, ownership } from "../data/projects";
import { Hero, Band, Reveal, Checks, Cta } from "../components/ui";

export default function Projects() {
  return (
    <>
      <Hero current="Client Projects" title="Websites and apps we built for our clients" text="These are services we delivered. The products belong to our clients and are not Vision Reality products."
        aside={<ul className="hero-list">{PROJECTS.map((p) => <li key={p.slug}><a href={`#${p.slug}`}>{p.name}</a></li>)}</ul>} />
      <Band>
        {PROJECTS.map((p) => (
          <Reveal as="article" key={p.slug} id={p.slug} className="show">
            <div>
              <h2>{p.name}</h2>
              <p className="gold" style={{ fontWeight: 600, marginTop: 6 }}>{p.kind}</p>
              <p style={{ marginTop: 14 }}>{p.summary}</p>
              <p className="own">{ownership(p)}</p>
              <h3 className="sub">What we delivered</h3>
              <Checks items={p.features} />
              <h3 className="sub">How it works</h3>
              <ol className="how">{p.how.map(([t, d], i) => <li key={t}><i>{i + 1}</i><span><b>{t}.</b> {d}</span></li>)}</ol>
              {p.note && <p style={{ fontSize: ".85rem" }}>{p.note}</p>}
              {p.liveUrl && <p style={{ marginTop: 20 }}><a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">View live</a></p>}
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
      <Cta title="Want something similar built?" text="Tell us your idea and we will take care of design, development and launch." label="Start your project" />
    </>
  );
}
