import { Link } from "react-router-dom";
import { PageHero, Section, Checks, Steps, Cta, card, btnGold, btnLine, gold } from "../components/ui";

const PROCESS = [
  ["Discuss", "Tell us about your business and what you want to achieve."],
  ["Plan", "We agree the scope, timeline and price before starting."],
  ["Build", "You see progress and give feedback."],
  ["Deliver", "We hand over the work, and can continue to support it if you choose."],
];

export default function Detail({ item }) {
  const contact = `/contact?interest=${encodeURIComponent(item.name)}`;
  return (
    <>
      <PageHero eyebrow="Our services" title={item.h1} text={item.summary}>
        <Link to={contact} className={btnGold}>Get a quote</Link>
        <Link to="/services" className={btnLine}>All services</Link>
      </PageHero>
      <Section title="Everything included">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {item.groups.map(([name, list]) => (
            <div key={name} className={card}><h3 className={`text-lg font-bold mb-4 ${gold}`}>{name}</h3><Checks items={list} /></div>
          ))}
        </div>
      </Section>
      <Section tint title="How we work with you"><Steps items={PROCESS} /></Section>
      <Cta title={`Need ${item.name.toLowerCase()}?`} to={contact} label="Contact us" />
    </>
  );
}
