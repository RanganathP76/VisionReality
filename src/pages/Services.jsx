import { Hero, Cta } from "../components/Blocks";

const SERVICES = [
  ["Complete digital presence", "Website, Google presence, ads, social media and maintenance, managed by one team."],
  ["Custom software development", "Business software, CRM and ERP systems, portals and API integrations."],
  ["Websites and web apps", "Business and e-commerce websites, landing pages, booking systems and dashboards."],
  ["Mobile apps", "Apps for your customers and your staff."],
  ["Social media management", "Content planning, reels and creatives, captions and performance tracking."],
  ["Digital marketing", "Meta and Google ads, lead generation and conversion tracking."],
  ["SEO and Google presence", "Google Business Profile, local SEO, technical SEO and keyword research."],
  ["Branding and content", "Brand identity, logo design, video editing and product photography."],
  ["Business automation", "WhatsApp, payment, CRM and email automation."],
  ["Maintenance and support", "Updates, bug fixes, backups and hosting management."],
];

export default function Services() {
  return (
    <>
      <Hero eyebrow="Services" title="Software, websites and social media services" text="Take the complete package, or only the service you need." />
      <section className="section">
        <div className="wrap grid">
          {SERVICES.map(([title, text]) => (
            <div className="card" key={title}><h2 className="h3">{title}</h2><p>{text}</p></div>
          ))}
        </div>
      </section>
      <Cta title="Tell us what you want to build" label="Contact us" />
    </>
  );
}
