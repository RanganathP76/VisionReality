import { Link } from "react-router-dom";
import { PROJECTS, ownership } from "../data/projects";

export default function ProjectCards() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
      {PROJECTS.map((p) => (
        <article key={p.slug} className="bg-[#fdfaf6] border border-gray-100 rounded-2xl shadow-md overflow-hidden flex flex-col hover:shadow-xl transition-all">
          {p.screenshots[0] && <img src={p.screenshots[0]} alt={`${p.name} screenshot`} className="w-full h-48 object-cover" loading="lazy" />}
          <div className="p-6 flex flex-col flex-grow">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#b8860b]">{p.kind}</span>
            <h3 className="text-xl font-bold my-2 text-gray-900">{p.name}</h3>
            <p className="text-gray-600 text-sm mb-3 flex-grow">{p.summary}</p>
            <p className="text-gray-500 text-xs mb-4">{ownership(p)}</p>
            <div className="flex flex-wrap gap-3">
              <Link to={`/projects/${p.slug}`} className="px-4 py-2 bg-gray-900 text-white rounded-full text-sm font-semibold hover:bg-[#b8860b] transition">Case study</Link>
              {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 border border-[#b8860b] text-[#b8860b] rounded-full text-sm font-semibold">View live</a>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
