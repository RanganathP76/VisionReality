import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ERPS } from "../data/erps";

// Steps through each ERP's modules so visitors can see what is inside.
export default function ErpConsole() {
  const [{ e, m }, set] = useState({ e: 0, m: 0 });
  const [paused, setPaused] = useState(false);
  const erp = ERPS[e];
  const [name, features] = erp.groups[m];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => set(m + 1 < erp.groups.length ? { e, m: m + 1 } : { e: (e + 1) % ERPS.length, m: 0 }), 2200);
    return () => clearTimeout(t);
  }, [e, m, paused, erp]);

  return (
    <div className="console" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="tabs">
        {ERPS.map((x, i) => (
          <button key={x.slug} type="button" className={i === e ? "on" : ""} aria-pressed={i === e} onClick={() => set({ e: i, m: 0 })}>
            {x.short.replace(" ERP", "")}
          </button>
        ))}
      </div>
      <div className="console-body">
        <div className="console-top">
          <h3>{erp.short} modules</h3>
          <Link to={`/${erp.slug}`}>Open {erp.short}</Link>
        </div>
        <div className="mods" key={erp.slug}>
          {erp.groups.map(([g], i) => (
            <button key={g} type="button" className={`mod ${i === m ? "on" : ""}`} style={{ animationDelay: `${i * 45}ms` }} onClick={() => set({ e, m: i })}>{g}</button>
          ))}
        </div>
        <div className="feed">
          <ul key={name}>{features.slice(0, 6).map((f, i) => <li key={f} style={{ animationDelay: `${i * 70}ms` }}>{f}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}
