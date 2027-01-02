import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PROJECTS } from "../data/projects";

// Steps through the products so visitors can see what each one does.
export default function ProductConsole() {
  const [on, setOn] = useState(0);
  const [paused, setPaused] = useState(false);
  const p = PROJECTS[on];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setOn((on + 1) % PROJECTS.length), 3800);
    return () => clearTimeout(t);
  }, [on, paused]);

  return (
    <div className="console" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="tabs">
        {PROJECTS.map((x, i) => (
          <button key={x.slug} type="button" className={i === on ? "on" : ""} aria-pressed={i === on} onClick={() => setOn(i)}>{x.name.replace(" Resume Intelligence", "").replace(" Motors", "")}</button>
        ))}
      </div>
      <div className="console-body">
        <div className="console-top">
          <h3>{p.name}</h3>
          <Link to={`/products#${p.slug}`}>See details</Link>
        </div>
        <p style={{ minHeight: 84 }}>{p.summary}</p>
        <div className="feed">
          <ul key={p.slug}>{p.features.slice(0, 6).map((f, i) => <li key={f} style={{ animationDelay: `${i * 70}ms` }}>{f}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}
