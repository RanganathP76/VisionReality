import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { Hero, Cta } from "../components/Blocks";
import { COMPANY } from "../data/company";

export default function ErpPage({ erp }) {
  const demo = `/contact?interest=${encodeURIComponent(erp.name)}`;
  return (
    <>
      <Hero eyebrow={`Vision Reality ${erp.name}`} title={erp.h1} text={erp.summary}>
        <Link to={demo} className="btn btn-gold">Book a free demo</Link>
        <a href={`tel:${COMPANY.phoneLink}`} className="btn btn-line">Call {COMPANY.phone}</a>
      </Hero>

      <section className="section">
        <div className="wrap">
          <h2>Who uses it</h2>
          <div className="grid">
            {erp.roles.map(([title, text]) => (
              <div className="card" key={title}><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <h2>{erp.name} features</h2>
          <ul className="modules">
            {erp.modules.map((m) => <li key={m}><CheckCircle2 size={18} />{m}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>How we get you started</h2>
          <ol className="grid steps">
            <li className="card"><h3>1. Demo</h3><p>We understand your institution and show you the system.</p></li>
            <li className="card"><h3>2. Setup</h3><p>We set up your cloud account and configure the modules.</p></li>
            <li className="card"><h3>3. Go live and support</h3><p>Your team starts using it, and we manage and support it.</p></li>
          </ol>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap narrow">
          <h2>Common questions</h2>
          {erp.faqs.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      <Cta title={`Book a ${erp.name} demo`} to={demo} />
    </>
  );
}
