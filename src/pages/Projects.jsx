import { PROJECTS, ownership } from "../data/projects";
import { PageHero, Checks, Cta, btnGold, gold } from "../components/ui";

export default function Projects() {
  return (
    <>
      <PageHero eyebrow="Client projects" title="Websites and apps we built for our clients" text="These are services we delivered. The products belong to our clients and are not Vision Reality products." />
      <section className="px-4 md:px-8 py-12 md:py-16 bg-white">
        <div className="max-w-6xl mx-auto space-y-8">
          {PROJECTS.map((p) => (
            <article key={p.slug} id={p.slug} style={{ scrollMarginTop: 90 }} className="rounded-3xl border border-gray-100 shadow-lg overflow-hidden bg-[#fdfaf6]">
              <div className="p-6 md:p-10">
                <p className={`text-xs tracking-widest uppercase font-semibold ${gold}`}>{p.kind}</p>
                <h2 className="mt-2 text-2xl md:text-3xl font-extrabold text-gray-900">{p.name}</h2>
                <p className="mt-3 text-gray-700 leading-relaxed">{p.summary}</p>
                <p className="mt-2 text-sm text-gray-500">{ownership(p)}</p>

                {p.screenshots.length > 0 && (
                  <div className={`mt-6 grid gap-4 ${p.screenshots.length > 1 ? "sm:grid-cols-2" : "max-w-3xl"}`}>
                    {p.screenshots.map((src, i) => (
                      <img key={src} src={src} alt={`${p.name} screenshot ${i + 1}`} className="w-full rounded-xl border border-gray-200" loading="lazy" />
                    ))}
                  </div>
                )}

                <div className="mt-8 grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl border border-gray-100 p-5">
                    <h3 className="font-bold text-gray-900 mb-3">What we delivered</h3>
                    <Checks items={p.features} />
                  </div>
                  <div className="bg-white rounded-2xl border border-gray-100 p-5">
                    <h3 className="font-bold text-gray-900 mb-3">How it works</h3>
                    <ol className="space-y-3">
                      {p.how.map(([title, text], i) => (
                        <li key={title} className="flex gap-3 text-sm">
                          <span className={`font-extrabold ${gold}`}>{i + 1}</span>
                          <span className="text-gray-600"><strong className="text-gray-900">{title}.</strong> {text}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
                {p.note && <p className="mt-4 text-xs text-gray-500">{p.note}</p>}
                {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={`${btnGold} mt-6`}>View live</a>}
              </div>
            </article>
          ))}
        </div>
      </section>
      <Cta title="Want something similar built?" text="Tell us your idea and we will take care of design, development and launch." label="Start your project" />
    </>
  );
}
