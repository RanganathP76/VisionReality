import { Link } from "react-router-dom";
import { Hero, Cta } from "../components/Blocks";
import { ERPS } from "../data/erps";

export default function ErpHub() {
  return (
    <>
      <Hero eyebrow="ERP software" title="ERP software in Bangalore for schools, colleges and hospitals" text="Cloud hosted ERP systems, managed by the Vision Reality team." />
      <section className="section">
        <div className="wrap grid">
          {ERPS.map((e) => (
            <Link key={e.slug} to={`/${e.slug}`} className="card card-link">
              <h2 className="h3">{e.name}</h2>
              <p>{e.summary}</p>
              <ul>{e.modules.slice(0, 5).map((m) => <li key={m}>{m}</li>)}</ul>
              <span className="more">Explore {e.name} →</span>
            </Link>
          ))}
        </div>
      </section>
      <Cta title="Not sure which modules you need?" label="Talk to us" />
    </>
  );
}
