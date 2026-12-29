import { Link } from "react-router-dom";
import { GraduationCap, School, Hospital, Cloud, Users, Wrench } from "lucide-react";
import { Hero, Cta } from "../components/Blocks";
import { ERPS } from "../data/erps";

const ICONS = { "school-erp": School, "college-erp": GraduationCap, "hospital-erp": Hospital };

const WHY = [
  [Cloud, "Cloud hosted", "No server to buy. We host, update and look after the system."],
  [Users, "A screen for every role", "Office, teachers or doctors, and students each see what they need."],
  [Wrench, "Built by the team you talk to", "Our own developers build the product and support it."],
];

export default function Home() {
  return (
    <>
      <Hero eyebrow="Vision Reality · Bengaluru" title="ERP software for schools, colleges and hospitals" text="Easy to use, cloud hosted and managed by our team. Built in Bengaluru for institutions across Karnataka.">
        <Link to="/contact" className="btn btn-gold">Book a free demo</Link>
        <Link to="/erp" className="btn btn-line">See our ERPs</Link>
      </Hero>

      <section className="section">
        <div className="wrap">
          <h2>Our ERP products</h2>
          <div className="grid">
            {ERPS.map((e) => {
              const Icon = ICONS[e.slug];
              return (
                <Link key={e.slug} to={`/${e.slug}`} className="card card-link">
                  <Icon className="icon" />
                  <h3>{e.name}</h3>
                  <p>{e.summary}</p>
                  <span className="more">Explore {e.name} →</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <h2>Why Vision Reality</h2>
          <div className="grid">
            {WHY.map(([Icon, title, text]) => (
              <div className="card" key={title}>
                <Icon className="icon" />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <p className="eyebrow">Our own venture</p>
          <h2>Cuztory.in</h2>
          <p>We built Cuztory.in and run its technology and marketing ourselves.</p>
          <div className="stats">
            <div><strong>₹6L+</strong>revenue</div>
            <div><strong>100K+</strong>unique visitors</div>
            <div><strong>700+</strong>orders processed</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>We also offer</h2>
          <p className="lead">Custom software, websites and apps, SEO, digital marketing and social media management.</p>
          <Link to="/services" className="btn btn-line">All services</Link>
        </div>
      </section>

      <Cta title="See the ERP working before you decide" />
    </>
  );
}
