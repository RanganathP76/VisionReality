import { Link } from "react-router-dom";
import { SERVICE_PAGES } from "../data/services";
import { OTHER_SERVICES } from "../data/otherServices";
import { PageHero, Section, Checks, Cta, card, btnGold, btnLine, gold } from "../components/ui";

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Our services" title="Software, websites and social media, done for you" text="Hire us to build and run what your business needs. Choose one service or the complete package.">
        <Link to="/contact" className={btnGold}>Talk to us</Link>
      </PageHero>

      <Section eyebrow="Main services" title="What we do in detail">
        <div className="space-y-6">
          {SERVICE_PAGES.map((s) => (
            <article key={s.slug} className={card}>
              <h3 className="text-2xl font-extrabold text-gray-900">{s.name}</h3>
              <p className="mt-2 mb-6 text-gray-600">{s.summary}</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {s.groups.slice(0, 4).map(([name, list]) => (
                  <div key={name}><h4 className={`font-bold mb-3 ${gold}`}>{name}</h4><Checks items={list.slice(0, 4)} /></div>
                ))}
              </div>
              <Link to={`/services/${s.slug}`} className={`${btnLine} mt-6`}>See everything included</Link>
            </article>
          ))}
        </div>
      </Section>

      <Section tint eyebrow="More services" title="Everything else we can take on">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {OTHER_SERVICES.map(([name, text, list]) => (
            <div key={name} className={card}>
              <h3 className="text-lg font-bold text-gray-900">{name}</h3>
              <p className="mt-2 mb-4 text-sm text-gray-600 leading-relaxed">{text}</p>
              <Checks items={list} />
            </div>
          ))}
        </div>
      </Section>

      <Cta title="Not sure what you need?" text="Describe your business and we will suggest where to start." label="Contact us" />
    </>
  );
}
