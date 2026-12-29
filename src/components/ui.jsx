import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

export const gold = "text-[#b8860b]";
const base = "inline-block text-center px-7 py-3 rounded-full font-semibold transition";
export const btnGold = `${base} bg-[#b8860b] text-white shadow-lg hover:bg-gray-900`;
export const btnLine = `${base} border border-[#b8860b] text-[#b8860b] hover:bg-[#b8860b] hover:text-white`;
export const card = "bg-white rounded-2xl border border-gray-100 shadow-md p-6 md:p-7";

export function PageHero({ eyebrow, title, text, children }) {
  return (
    <section className="px-6 py-16 md:py-24 text-center bg-gradient-to-br from-[#f8f5f0] to-[#eae4da]">
      <p className={`text-xs md:text-sm tracking-widest uppercase font-semibold ${gold}`}>{eyebrow}</p>
      <h1 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight text-gray-900 max-w-4xl mx-auto">{title}</h1>
      <p className="mt-5 text-base md:text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">{text}</p>
      {children && <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3 justify-center">{children}</div>}
    </section>
  );
}

export function Section({ id, eyebrow, title, text, tint, children }) {
  return (
    <section id={id} className={`px-5 md:px-8 py-14 md:py-20 ${tint ? "bg-[#fdfaf6]" : "bg-white"}`} style={{ scrollMarginTop: 90 }}>
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-10">
          {eyebrow && <p className={`text-xs tracking-widest uppercase font-semibold mb-2 ${gold}`}>{eyebrow}</p>}
          <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">{title}</h2>
          {text && <p className="mt-4 text-gray-600 leading-relaxed">{text}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

export function Checks({ items, columns }) {
  return (
    <ul className={columns ? "grid sm:grid-cols-2 gap-x-4 gap-y-2" : "space-y-2"}>
      {items.map((x) => (
        <li key={x} className="flex items-start text-sm text-gray-700">
          <CheckCircle2 className={`w-4 h-4 mr-2 mt-0.5 flex-shrink-0 ${gold}`} />{x}
        </li>
      ))}
    </ul>
  );
}

export function Steps({ items }) {
  return (
    <ol className="max-w-3xl mx-auto space-y-4">
      {items.map(([title, text], i) => (
        <li key={title} className="flex gap-4 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <span className="w-9 h-9 flex-shrink-0 rounded-full bg-[#b8860b] text-white font-bold flex items-center justify-center">{i + 1}</span>
          <div><h3 className="font-bold text-gray-900">{title}</h3><p className="text-sm text-gray-600 mt-1">{text}</p></div>
        </li>
      ))}
    </ol>
  );
}

export function Faqs({ items }) {
  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {items.map(([q, a]) => (
        <details key={q} className="bg-white rounded-xl border border-gray-200 p-4 md:p-5">
          <summary className="font-semibold cursor-pointer text-gray-900">{q}</summary>
          <p className="mt-3 text-gray-600 leading-relaxed">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function Cta({ title, text, to = "/contact", label = "Book a free demo" }) {
  return (
    <section className="px-5 md:px-8 py-14">
      <div className="max-w-5xl mx-auto rounded-3xl bg-gray-900 text-white text-center p-8 md:p-14">
        <h2 className="text-2xl md:text-3xl font-extrabold">{title}</h2>
        {text && <p className="mt-3 text-gray-300 max-w-2xl mx-auto">{text}</p>}
        <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
          <Link to={to} className={`${base} bg-[#b8860b] text-white hover:bg-white hover:text-gray-900`}>{label}</Link>
          <a href="tel:+917483388536" className={`${base} border border-gray-600 text-white hover:border-white`}>Call +91 74833 88536</a>
        </div>
      </div>
    </section>
  );
}
