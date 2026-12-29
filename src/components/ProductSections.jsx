import { Link } from "react-router-dom";
import { ERPS } from "../data/erps";
import { B2C } from "../data/b2c";

function Row({ label, heading, items, base, bg }) {
  return (
    <section className={`py-20 px-8 text-center ${bg}`}>
      <span className="text-[#b8860b] font-semibold tracking-wider uppercase text-sm">{label}</span>
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 mb-12">{heading}</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {items.map((p) => (
          <Link key={p.slug} to={`${base}${p.slug}`} className="p-8 bg-white rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:border-[#b8860b]/30 transition-all text-left flex flex-col">
            <h3 className="text-xl font-bold mb-3 text-gray-900">{p.name}</h3>
            <p className="text-gray-600 text-sm mb-6 flex-grow">{p.summary}</p>
            <span className="font-semibold text-[#b8860b]">View all features →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function ProductSections() {
  return (
    <>
      <Row label="B2B Products" heading="ERP Software for Institutions" items={ERPS} base="/" bg="bg-[#fdfaf6]" />
      <Row label="B2C Products" heading="Apps for Everyone" items={B2C} base="/products/" bg="bg-white" />
    </>
  );
}
