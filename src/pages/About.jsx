import { Band, Reveal, Hero, Flow, More, Cta } from "../components/ui";

const DO = [
  ["ERP products", "Software we develop and offer to schools, colleges, hospitals, gyms and salons.", "/products", "See products"],
  ["Development services", "Websites, apps and custom software built for clients and handed over to them.", "/services", "See services"],
  ["Social media and marketing", "Scripts, shooting, editing, posting, ads and reports.", "/services/social-media-management", "See what is included"],
];
const VALUES = [
  ["Clear communication", "You know what is being built, what it costs and when to expect it."],
  ["Honest ownership", "Work we build for a client belongs to that client."],
  ["Support after launch", "We can host and maintain what we build when you ask us to."],
];
const PROCESS = [
  ["Understand", "We learn how your institution or business works."],
  ["Plan", "We agree what to set up or build."],
  ["Deliver", "We build, test and launch."],
  ["Support", "We stay available for changes and help."],
];

export default function About() {
  return (
    <>
      <Hero current="About" title="About Vision Reality" text="An IT product and service company in Bengaluru, started in 2025."
        aside={<ul className="hero-list"><li>ERP products</li><li>Software and website development</li><li>Social media management</li><li>Bengaluru, Karnataka</li></ul>} />
      <Band title="Our founder">
        <Reveal className="founder">
          <div className="mono" aria-hidden="true">RP</div>
          <div>
            <h3 style={{ fontSize: "1.8rem" }}>Ranganath P</h3>
            <p className="gold" style={{ fontWeight: 600, margin: "4px 0 14px" }}>Founder, Vision Reality</p>
            <p style={{ maxWidth: 640, fontSize: "1.12rem" }}>Ranganath P started Vision Reality in 2025 to build software products and give businesses one dependable technology team.</p>
          </div>
        </Reveal>
      </Band>
      <Band tone="cream" title="What we do">
        <Reveal className="trio">{DO.map(([t, d, to, l]) => <div key={t}><h3>{t}</h3><p>{d}</p><More to={to}>{l}</More></div>)}</Reveal>
      </Band>
      <Band tone="dark" title="What we stand for">
        <div className="addons">{VALUES.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </Band>
      <Band title="How we work"><Flow items={PROCESS} /></Band>
      <Cta title="Work with us" label="Get in touch" />
    </>
  );
}
