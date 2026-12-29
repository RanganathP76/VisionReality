import { Link } from "react-router-dom";
import ProductSections from "../components/ProductSections";
import { SERVICE_PAGES } from "../data/services";
import { PROJECTS } from "../data/projects";
import { PageHero, Section, Cta, card, btnGold, btnLine, gold } from "../components/ui";

const WHY = [
  ["Our own ERP products", "We develop the software ourselves, so we can explain it, change it and support it."],
  ["Cloud hosted and managed", "No server to buy for our ERPs. We host and look after them."],
  ["Set up around your process", "Start with the modules you need and add more later."],
  ["One team", "Software, websites and social media from the same people."],
];

export default function Home() {
  return (
    <>
      <PageHero eyebrow="Vision Reality · Bengaluru" title="ERP software and digital services for growing institutions and businesses" text="We develop ERP products for schools, colleges, hospitals, gyms and salons, and we build websites, custom software and social media presence for clients.">
        <Link to="/products" className={btnGold}>See our products</Link>
        <Link to="/services" className={btnLine}>Explore services</Link>
      </PageHero>

      <ProductSections />

      <Section eyebrow="Why Vision Reality" title="What you get when you work with us">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY.map(([title, text]) => (
            <div key={title} className={card}><h3 className="font-bold text-gray-900">{title}</h3><p className="mt-2 text-sm text-gray-600 leading-relaxed">{text}</p></div>
          ))}
        </div>
      </Section>

      <Section tint eyebrow="Services" title="We also build and manage for you">
        <div className="grid md:grid-cols-3 gap-6">
          {SERVICE_PAGES.map((s) => (
            <article key={s.slug} className={`${card} flex flex-col`}>
              <h3 className="text-xl font-bold text-gray-900">{s.name}</h3>
              <p className="mt-2 mb-4 text-sm text-gray-600">{s.summary}</p>
              <p className="mb-5 text-sm text-gray-500">{s.groups.map(([name]) => name).join(" · ")}</p>
              <Link to={`/services/${s.slug}`} className={`${btnLine} mt-auto`}>Learn more</Link>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Client projects" title="Delivered for our clients" text="Built by us as a service. Owned by our clients.">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((p) => (
            <article key={p.slug} className={card}>
              <p className={`text-xs uppercase tracking-wider font-semibold ${gold}`}>{p.kind}</p>
              <h3 className="mt-2 text-lg font-bold text-gray-900">{p.name}</h3>
              <p className="mt-2 text-sm text-gray-600">{p.summary}</p>
            </article>
          ))}
        </div>
        <div className="text-center mt-8"><Link to="/projects" className={btnLine}>Read about each project</Link></div>
      </Section>

      <Cta title="Tell us what you need" text="An ERP demo, a new website or help with social media." label="Contact us" />
    </>
  );
}
