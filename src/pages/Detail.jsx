import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

const gold = "text-[#b8860b]";
const btn = "inline-block px-8 py-3 rounded-full font-semibold transition";

export default function Detail({ eyebrow, item, interest, children }) {
  const count = item.groups ? item.groups.reduce((n, [, list]) => n + list.length, 0) : 0;
  const contact = `/contact?interest=${encodeURIComponent(interest)}`;
  return (
    <div className="bg-[#faf9f6] text-gray-900">
      <section className="py-20 px-6 text-center bg-gradient-to-br from-[#f8f5f0] to-[#eae4da]">
        <span className={`text-sm tracking-widest uppercase font-medium ${gold}`}>{eyebrow}</span>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-4 max-w-4xl mx-auto leading-tight">{item.h1}</h1>
        <p className="mt-6 text-lg text-gray-700 max-w-2xl mx-auto">{item.summary}</p>
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <Link to={contact} className={`${btn} bg-[#b8860b] text-white shadow-lg`}>Book a free demo</Link>
          <a href="tel:+917483388536" className={`${btn} border border-[#b8860b] ${gold}`}>Call +91 74833 88536</a>
          {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer" className={`${btn} bg-gray-900 text-white`}>Open {item.name}</a>}
        </div>
      </section>

      {item.roles && (
        <section className="py-16 px-6 max-w-6xl mx-auto">
          <h2 className="text-3xl font-extrabold mb-8 text-center">Who uses {item.short}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {item.roles.map(([title, text]) => (
              <div key={title} className="p-6 bg-white rounded-2xl shadow-md border border-gray-100">
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <p className="text-gray-600 text-sm">{text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {item.groups && (
        <section className="py-16 px-6 max-w-6xl mx-auto">
          <h2 className="text-3xl font-extrabold mb-2 text-center">All {item.short || item.name} features</h2>
          <p className="text-center text-gray-600 mb-10">{count} features in {item.groups.length} areas</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {item.groups.map(([title, list]) => (
              <div key={title} className="p-6 bg-white rounded-2xl shadow-md border border-gray-100">
                <h3 className={`text-xl font-bold mb-4 ${gold}`}>{title}</h3>
                <ul className="space-y-2">
                  {list.map((f) => (
                    <li key={f} className="flex items-start text-sm text-gray-700">
                      <CheckCircle2 className={`w-4 h-4 mr-2 mt-0.5 flex-shrink-0 ${gold}`} />{f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {item.features && (
        <section className="py-16 px-6 max-w-3xl mx-auto">
          <h2 className="text-3xl font-extrabold mb-8 text-center">Features</h2>
          <ul className="space-y-3">
            {item.features.map((f) => (
              <li key={f} className="flex items-start p-4 bg-white rounded-xl border border-gray-100">
                <CheckCircle2 className={`w-5 h-5 mr-3 flex-shrink-0 ${gold}`} />{f}
              </li>
            ))}
          </ul>
          {item.note && <p className="mt-6 text-sm text-gray-500">{item.note}</p>}
        </section>
      )}

      {item.faqs && (
        <section className="py-16 px-6 max-w-3xl mx-auto">
          <h2 className="text-3xl font-extrabold mb-8 text-center">Common questions</h2>
          {item.faqs.map(([q, a]) => (
            <details key={q} className="mb-3 p-4 bg-white rounded-xl border border-gray-100">
              <summary className="font-bold cursor-pointer">{q}</summary>
              <p className="mt-3 text-gray-600">{a}</p>
            </details>
          ))}
        </section>
      )}
      {children}
    </div>
  );
}
