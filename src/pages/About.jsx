import { PageHero, Section, Steps, Cta, card, gold } from "../components/ui";

const DO = [
  ["ERP products", "Software we develop and offer to schools, colleges, hospitals, gyms and salons."],
  ["Development services", "Websites, apps and custom software built for clients and handed over to them."],
  ["Social media and marketing", "Scripts, shooting, editing, posting, ads and reports."],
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

const Cards = ({ items }) => (
  <div className="grid md:grid-cols-3 gap-6">
    {items.map(([title, text]) => (
      <div key={title} className={card}><h3 className="font-bold text-lg text-gray-900">{title}</h3><p className="mt-2 text-sm text-gray-600 leading-relaxed">{text}</p></div>
    ))}
  </div>
);

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="About Vision Reality" text="An IT product and service company in Bengaluru, started in 2025." />
      <Section title="Our founder">
        <div className={`${card} max-w-3xl mx-auto text-center`}>
          <h3 className="text-2xl font-bold text-gray-900">Ranganath P</h3>
          <p className={`font-semibold mb-4 ${gold}`}>Founder, Vision Reality</p>
          <p className="text-gray-600 leading-relaxed">Ranganath P started Vision Reality in 2025 to build software products and give businesses one dependable technology team.</p>
        </div>
      </Section>
      <Section tint title="What we do"><Cards items={DO} /></Section>
      <Section title="What we stand for"><Cards items={VALUES} /></Section>
      <Section tint title="How we work"><Steps items={PROCESS} /></Section>
      <Cta title="Work with us" label="Get in touch" />
    </>
  );
}
