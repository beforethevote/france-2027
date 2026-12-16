import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { BookmarkButton, CandidateName, Cites, NoPosition, Section, Verified } from "@/components/ui";
import { PositionMatrix } from "@/graphics/PositionMatrix";
import { useApp } from "@/state/app";
import { NO_POSITION } from "@/lib/format";
import { toggleTheme } from "@/lib/notebook";

export function Questions() {
  const { store, focus, go, nb, updateNb } = useApp();
  const [theme, setTheme] = useState(store.themes.themes[0].id);
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => {
    if (focus?.kind !== "question") return;
    const q = store.questions.find((x) => x.id === focus.id);
    if (q) { setTheme(q.theme); setOpen(q.id); setTimeout(() => document.getElementById(`question-${q.id}`)?.scrollIntoView({ block: "start" }), 80); }
  }, [focus, store]);
  const t = store.themes.themes.find((x) => x.id === theme)!;
  const qs = store.questions.filter((q) => q.theme === theme);
  const others = store.active.length - store.detailed.length;
  return (
    <Section id="questions" title="Les grandes questions" lead={<p>{store.themes.themes.length} thèmes, {store.questions.length} questions précises. Pour chacune : le contexte chiffré, puis la réponse de chaque candidat quand elle est documentée.</p>}>
      <PositionMatrix />
      <h3 className="mb-4 font-serif text-xl font-bold">Toutes les réponses, question par question</h3>
      <div className="grid gap-6 lg:grid-cols-[15rem_1fr]">
        <div className="no-print">
          <label className="lg:hidden"><span className="label">Thème</span>
            <select className="input mt-1" value={theme} onChange={(e) => { setTheme(e.target.value); setOpen(null); }}>{store.themes.themes.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}</select>
          </label>
          <ul className="hidden max-h-[32rem] overflow-y-auto border-l border-line lg:block">
            {store.themes.themes.map((x) => (
              <li key={x.id}><button type="button" aria-current={theme === x.id} onClick={() => { setTheme(x.id); setOpen(null); }} className={`-ml-px flex w-full items-center justify-between gap-2 border-l-2 py-1.5 pl-3 pr-2 text-left text-sm ${theme === x.id ? "border-accent font-semibold text-ink" : "border-transparent text-ink-2 hover:text-ink"}`}>
                <span>{x.label}</span>{nb.themes.includes(x.id) && <Star size={12} className="fill-current text-warn" aria-label="Thème important pour vous" />}
              </button></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h3 className="font-serif text-2xl font-bold">{t.label}</h3><p className="text-sm text-muted">{t.scope}</p></div>
            <button type="button" className="btn btn-sm no-print" aria-pressed={nb.themes.includes(t.id)} onClick={() => updateNb((n) => toggleTheme(n, t.id, t.label))}><Star size={14} aria-hidden="true" /> {nb.themes.includes(t.id) ? "Thème important pour moi" : "Marquer comme important"}</button>
          </div>
          <div className="mt-4 space-y-4">
            {qs.map((q) => {
              const isOpen = open === q.id || qs.length === 1;
              return (
                <article key={q.id} id={`question-${q.id}`} className="card scroll-mt-24">
                  <h4><button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : q.id)} className="flex w-full items-baseline justify-between gap-4 p-5 text-left md:px-7">
                    <span className="font-serif text-xl font-bold leading-snug">{q.text}</span>
                    <span className="shrink-0 text-xs text-muted">{q.positions.length} position{q.positions.length > 1 ? "s" : ""} documentée{q.positions.length > 1 ? "s" : ""}</span>
                  </button></h4>
                  {isOpen && (
                    <div className="border-t border-line p-5 md:px-7">
                      <p className="label">Le contexte</p>
                      <p className="mt-1 max-w-[70ch] text-[0.95rem] text-ink-2">{q.context}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <Cites ids={q.contextSources} label={null} />
                        {q.indicators.map((i) => { const ind = store.indicators.find((x) => x.id === i); return ind ? <button key={i} type="button" className="chip hover:border-accent" onClick={() => go("chiffres", { kind: "indicateur", id: i })}>Indicateur : {ind.label}</button> : null; })}
                      </div>
                      <dl className="mt-5 divide-y divide-line border-y border-line">
                        {store.detailed.map((c) => {
                          const p = q.positions.find((x) => x.candidate === c.id);
                          return (
                            <div key={c.id} className="grid gap-1 py-3 md:grid-cols-[11rem_1fr] md:gap-5">
                              <dt className="text-sm"><CandidateName id={c.id} /></dt>
                              <dd>
                                {p ? <p className="text-[0.95rem]">{p.summary}</p> : <NoPosition />}
                                {p && p.measures.length > 0 && <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-sm text-ink-2">{p.measures.map((m) => <li key={m}>{m}</li>)}</ul>}
                                {p && <div className="mt-2"><Cites ids={p.sources} label={null} /></div>}
                              </dd>
                            </div>
                          );
                        })}
                      </dl>
                      <p className="mt-3 text-sm text-muted">Pour les {others} autres candidatures recensées : {NO_POSITION.toLowerCase()}</p>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><BookmarkButton kind="question" id={q.id} label={q.text} /><Verified date={q.positions[0]?.verified ?? store.lastUpdate} /></div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
