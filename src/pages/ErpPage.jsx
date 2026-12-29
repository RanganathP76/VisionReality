import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { ERPS } from "../data/erps";
import { EXTRAS, addonsFor } from "../data/erpExtras";
import { PageHero, Section, Checks, Steps, Faqs, Cta, card, btnGold, btnLine, gold } from "../components/ui";

const JUMP = [["overview", "Overview"], ["users", "Who uses it"], ["features", "Features"], ["addons", "Add-ons"], ["process", "Getting started"], ["faq", "Questions"]];

export default function ErpPage({ erp }) {
  const extra = EXTRAS[erp.slug];
  const addons = addonsFor(erp.slug);
  const count = erp.groups.reduce((n, [, list]) => n + list.length, 0);
  const demo = `/contact?interest=${encodeURIComponent(erp.short)}`;

  return (
    <>
      <PageHero eyebrow={erp.name} title={erp.h1} text={erp.summary}>
        <Link to={demo} className={btnGold}>Book a free demo</Link>
        <a href="#features" className={btnLine}>See all {count} features</a>
      </PageHero>

      <div className="border-b border-gray-100 bg-white">
        <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap justify-center gap-2">
          {JUMP.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="px-4 py-1.5 rounded-full text-sm font-semibold border border-gray-200 text-gray-700 hover:border-[#b8860b]">{label}</a>
          ))}
        </nav>
      </div>

      <Section id="overview" eyebrow="Overview" title={`What ${erp.short} does for you`}>
        <div className="max-w-3xl mx-auto mb-10 space-y-6">
          {erp.about.map(([title, text]) => (
            <div key={title}><h3 className="font-bold text-lg text-gray-900 mb-2">{title}</h3><p className="text-gray-600 leading-relaxed">{text}</p></div>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {extra.benefits.map(([title, text]) => (
            <div key={title} className={`${card} border-l-4`} style={{ borderLeftColor: "#b8860b" }}>
              <h3 className="font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="users" tint eyebrow="For every role" title={`Who uses ${erp.short}`}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {erp.roles.map(([title, text]) => (
            <div key={title} className={card}><h3 className={`font-bold ${gold}`}>{title}</h3><p className="mt-2 text-sm text-gray-600">{text}</p></div>
          ))}
        </div>
      </Section>

      <Section id="features" eyebrow="Core product" title={`All ${erp.short} features`} text={`${count} features in ${erp.groups.length} areas.`}>
        <div className="grid md:grid-cols-2 gap-6">
          {erp.groups.map(([name, list]) => (
            <div key={name} className={card}>
              <h3 className="text-lg font-bold text-gray-900">{name}</h3>
              <p className="mt-1 mb-4 text-sm text-gray-500">{extra.groups[name]}</p>
              <Checks items={list} columns />
            </div>
          ))}
        </div>
      </Section>

      <Section id="addons" tint eyebrow="Optional" title="Add-on features" text="Add these when you need them. They are available on request and quoted separately.">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {addons.map((a) => (
            <div key={a.name} className="bg-white rounded-2xl border border-dashed border-yellow-500 p-5">
              <h3 className="font-bold text-gray-900 flex items-center gap-2"><Plus className={`w-4 h-4 ${gold}`} />{a.name}</h3>
              <p className="mt-2 text-sm text-gray-600">{a.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="process" eyebrow="How it works" title="Getting started"><Steps items={erp.how} /></Section>
      <Section id="faq" tint title="Common questions"><Faqs items={erp.faqs} /></Section>

      <Section title="Our other ERP products">
        <div className="flex flex-wrap justify-center gap-3">
          {ERPS.filter((e) => e.slug !== erp.slug).map((e) => <Link key={e.slug} to={`/${e.slug}`} className={btnLine}>{e.short}</Link>)}
        </div>
      </Section>

      <Cta title={`See ${erp.short} working`} text="Tell us about your setup and we will walk you through the screens." to={demo} />
    </>
  );
}
