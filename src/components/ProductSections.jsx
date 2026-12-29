import { Link } from "react-router-dom";
import { ERPS } from "../data/erps";
import { addonsFor } from "../data/erpExtras";
import { Section, Checks, card, btnLine, gold } from "./ui";

export default function ProductSections() {
  return (
    <Section tint eyebrow="Our products" title="ERP software developed by Vision Reality" text="Five cloud products, each built around the daily work of one kind of institution or business. We develop, host and support them.">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ERPS.map((p) => (
          <article key={p.slug} className={`${card} flex flex-col`}>
            <h3 className="text-xl font-bold text-gray-900">{p.name}</h3>
            <p className="mt-2 mb-4 text-sm text-gray-600 leading-relaxed">{p.summary}</p>
            <Checks items={p.groups.slice(0, 4).map(([name]) => name)} />
            <p className={`mt-4 mb-5 text-xs font-semibold ${gold}`}>
              {p.groups.reduce((n, [, list]) => n + list.length, 0)} features · {addonsFor(p.slug).length} add-ons
            </p>
            <Link to={`/${p.slug}`} className={`${btnLine} mt-auto`}>Explore {p.short}</Link>
          </article>
        ))}
      </div>
    </Section>
  );
}
