import { Link } from "react-router-dom";
import { ERPS } from "../data/erps";

export default function ProductSections() {
  return (
    <section className="py-20 px-8 text-center bg-[#fdfaf6]">
      <span className="text-[#b8860b] font-semibold tracking-wider uppercase text-sm">Our Products</span>
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 mb-12">ERP Software by Vision Reality</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {ERPS.map((p) => (
          <Link key={p.slug} to={`/${p.slug}`} className="p-8 bg-white rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:border-[#b8860b]/30 transition-all text-left flex flex-col">
            <h3 className="text-xl font-bold mb-3 text-gray-900">{p.name}</h3>
            <p className="text-gray-600 text-sm mb-6 flex-grow">{p.summary}</p>
            <span className="font-semibold text-[#b8860b]">View all features →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
