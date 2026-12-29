import { Hero, Cta } from "../components/Blocks";
import { COMPANY } from "../data/company";

export default function About() {
  return (
    <>
      <Hero eyebrow="About us" title="About Vision Reality" text="An IT product and service company in Bengaluru, building software since 2025." />
      <section className="section">
        <div className="wrap narrow">
          <h2>Our founder</h2>
          <div className="card">
            <h3>{COMPANY.founder}</h3>
            <p className="eyebrow">Founder, Vision Reality</p>
            <p>{COMPANY.founder} started Vision Reality in 2025 to build software products and give businesses one dependable technology team.</p>
          </div>
          <h2>What we do</h2>
          <p>We build ERP software for schools, colleges and hospitals, and consumer products such as Cuztory.in. We also develop custom software and websites, and manage social media for businesses.</p>
          <h2>Our aim</h2>
          <p>Make good software easy to use and easy to get, so institutions can focus on their own work while we look after the technology.</p>
        </div>
      </section>
      <Cta title="Work with us" label="Get in touch" />
    </>
  );
}
