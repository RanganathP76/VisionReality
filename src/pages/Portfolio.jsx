import { Hero, Cta } from "../components/Blocks";

const PROJECTS = [
  { title: "Cuztory.in", type: "Our own venture", image: "/images/ecommerce.jpg", link: "https://cuztory.in/",
    points: ["Custom e-commerce storefront and admin panel", "Automated order processing", "SEO, ads and content run by us", "700+ orders processed, 100K+ unique visitors"] },
  { title: "Kalki Motors", type: "Web application", image: "/images/kalki-motors.jpg", link: "https://kalki-motors.vercel.app/",
    points: ["Two-wheeler service booking portal", "Live location integration", "Instant booking notifications", "Admin dashboard"] },
  { title: "Vision Reality App", type: "Our software product", image: "/images/visionreality-app.jpg", link: "https://vision-reality-4u.vercel.app/",
    points: ["Works on iOS, Android and web", "Installable as a PWA", "AI-driven engagement tools"] },
];

export default function Portfolio() {
  return (
    <>
      <Hero eyebrow="Our work" title="Products and projects we have built" text="Software and digital work from the Vision Reality team." />
      <section className="section">
        <div className="wrap">
          {PROJECTS.map((p) => (
            <article className="project" key={p.title}>
              <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
              <div>
                <p className="eyebrow">{p.type}</p>
                <h2>{p.title}</h2>
                <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                <a className="btn btn-line" href={p.link} target="_blank" rel="noopener noreferrer">View live</a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Cta title="Want something like this?" label="Start your project" />
    </>
  );
}
