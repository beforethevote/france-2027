import { useEffect, useMemo, useState } from "react";
import { Download } from "lucide-react";
import { BookmarkButton, Cites, Field, Note, Section, Verified } from "@/components/ui";
import { HBars, SeriesChart } from "@/charts";
import { HundredEuros } from "@/graphics/HundredEuros";
import { Spark } from "@/graphics/Spark";
import { useApp } from "@/state/app";
import { frNumber, signed } from "@/lib/format";
import { toCsv, trend } from "@/lib/filters";
import { exportFile, EXPORT_MESSAGE } from "@/lib/export";
import type { Indicator } from "@/types/schemas";

function Detail({ ind }: { ind: Indicator }) {
  const { store, toast } = useApp();
  const geo = store.themes.geoLabels;
  const csv = () => {
    const rows: (string | number)[][] = [["indicateur", "serie", "periode", "valeur", "unite"]];
    ind.series?.forEach((p) => rows.push([ind.label, "France", p.x, p.y, ind.unit]));
    ind.extraSeries?.points.forEach((p) => rows.push([ind.label, ind.extraSeries!.label, p.x, p.y, ind.unit]));
    ind.comparison?.values.forEach((v) => rows.push([ind.label, `Comparaison ${ind.comparison!.period}`, geo[v.geo] ?? v.geo, v.v, ind.comparison!.unit]));
    ind.breakdown?.items.forEach((b) => rows.push([ind.label, ind.breakdown!.label, b.label, b.v, ind.unit]));
    rows.push([ind.label, "Dernière valeur", ind.latest.period, ind.latest.v, ind.unit]);
    exportFile(`france2027-${ind.id}.csv`, toCsv(rows), "text/csv").then((r) => toast(EXPORT_MESSAGE[r]));
  };
  return (
    <div className="card p-5 md:p-7" id={`indicateur-${ind.id}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="eyebrow">{store.themeLabel(ind.theme)}</p>
          <h3 className="mt-1 font-serif text-2xl font-bold">{ind.label}</h3>
        </div>
        <div className="flex gap-2">
          <BookmarkButton kind="indicateur" id={ind.id} label={ind.label} />
          <button type="button" className="btn btn-sm no-print" onClick={csv}><Download size={15} aria-hidden="true" /> CSV</button>
        </div>
      </div>
      <p className="mt-4"><span className="num font-serif text-5xl font-bold">{frNumber(ind.latest.v, ind.decimals)}</span> <span className="text-sm text-muted">{ind.unit} · {ind.latest.period}</span></p>
      {ind.latest.note && <p className="mt-1 text-sm text-ink-2">{ind.latest.note}</p>}

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {ind.series && (
          <div>
            <h4 className="label">France · {ind.seriesPeriod}{ind.projection ? " · projection" : ""}</h4>
            <div className="mt-2"><SeriesChart points={ind.series} unit={ind.unit} decimals={ind.decimals} kind={ind.chart ?? "line"} reference={ind.reference} title={`${ind.label}, France, ${ind.seriesPeriod}`} dashed={ind.projection} /></div>
            {ind.irregular && <p className="mt-2 text-xs text-muted">Les points ne sont pas espacés régulièrement dans le temps : la pente de la courbe n'est pas un rythme annuel.</p>}
          </div>
        )}
        {ind.extraSeries && (
          <div>
            <h4 className="label">{ind.extraSeries.label} · {ind.extraSeries.period}</h4>
            <div className="mt-2"><SeriesChart points={ind.extraSeries.points} unit={ind.unit} decimals={ind.decimals} title={ind.extraSeries.label} /></div>
            <div className="mt-2"><Cites ids={ind.extraSeries.sources} /></div>
          </div>
        )}
        {ind.comparison && (
          <div>
            <h4 className="label">Comparaison européenne · {ind.comparison.period}</h4>
            <div className="mt-3"><HBars title={`${ind.label}, comparaison européenne ${ind.comparison.period}`} items={[...ind.comparison.values].sort((a, b) => b.v - a.v).map((v) => ({ label: geo[v.geo] ?? v.geo, v: v.v }))} unit={ind.comparison.unit} decimals={ind.comparison.unit.includes("0 à 100") ? 1 : Math.min(ind.decimals, 1)} highlight="France" /></div>
            {ind.comparison.note && <p className="mt-2 text-xs text-muted">{ind.comparison.note}</p>}
            <p className="mt-1 text-xs text-muted">{store.themes.ukNote}</p>
            <div className="mt-2"><Cites ids={ind.comparison.sources} /></div>
          </div>
        )}
        {ind.breakdown && (
          <div>
            <h4 className="label">{ind.breakdown.label}</h4>
            <div className="mt-3"><HBars title={ind.breakdown.label} items={ind.breakdown.items} unit={ind.breakdown.label.match(/\(([^)]+)\)$/)?.[1] ?? ind.unit} decimals={ind.breakdown.items.some((i) => i.v % 1) ? 1 : 0} /></div>
          </div>
        )}
      </div>

      {ind.facts.length > 0 && (
        <div className="mt-8">
          <h4 className="label">Repères</h4>
          <dl className="mt-2 divide-y divide-line border-y border-line">
            {ind.facts.map((f) => (
              <div key={f.label} className="grid gap-1 py-2.5 sm:grid-cols-[2fr_3fr_auto] sm:gap-4">
                <dt className="text-sm text-ink-2">{f.label}</dt>
                <dd className="num text-sm font-medium">{f.value}</dd>
                <dd><Cites ids={f.sources} label={null} /></dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      <dl className="mt-8 grid gap-5 md:grid-cols-2">
        <Field label="Définition">{ind.definition}</Field>
        <Field label="Limites à connaître">{ind.limits}</Field>
      </dl>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><Cites ids={ind.sources} showId /><Verified date={ind.verified} /></div>
    </div>
  );
}

export function Indicators() {
  const { store, focus } = useApp();
  const [theme, setTheme] = useState("tous");
  const [open, setOpen] = useState("dette");
  useEffect(() => { if (focus?.kind === "indicateur") { setTheme("tous"); setOpen(focus.id); setTimeout(() => document.getElementById("indicateur-detail")?.scrollIntoView({ block: "start" }), 80); } }, [focus]);
  const themes = useMemo(() => [...new Set(store.indicators.map((i) => i.theme))], [store]);
  const list = store.indicators.filter((i) => theme === "tous" || i.theme === theme);
  const current = store.indicators.find((i) => i.id === open) ?? list[0];
  return (
    <Section id="chiffres" title="La France en chiffres" lead={<p>{store.indicators.length} indicateurs issus de la statistique publique. Pour chacun : la définition, la période, la source et ce que le chiffre ne dit pas.</p>}>
      <HundredEuros />
      <h3 id="indicateurs" className="mb-4 scroll-mt-28 font-serif text-xl font-bold lg:scroll-mt-20">Tous les indicateurs</h3>
      <div className="no-print mb-5 flex flex-wrap gap-1.5" role="group" aria-label="Filtrer par thème">
        <button type="button" className="btn btn-sm" aria-pressed={theme === "tous"} onClick={() => setTheme("tous")}>Tous</button>
        {themes.map((t) => <button key={t} type="button" className="btn btn-sm" aria-pressed={theme === t} onClick={() => setTheme(t)}>{store.themeLabel(t)}</button>)}
      </div>
      <div className="grid overflow-hidden rounded-md border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
        {list.map((i) => {
          const t = [5, 10, 20].map((y) => [y, trend(i, y)] as const).filter(([, v]) => v !== null);
          return (
            <button key={i.id} type="button" onClick={() => { setOpen(i.id); requestAnimationFrame(() => document.getElementById("indicateur-detail")?.scrollIntoView({ block: "nearest" })); }} aria-pressed={current?.id === i.id}
              className={`flex flex-col items-start gap-1 border-b border-r border-line p-4 text-left transition-colors ${current?.id === i.id ? "bg-accent-soft" : "bg-surface hover:bg-surface-2"}`}>
              <span className="text-sm text-ink-2">{i.label}</span>
              <span className="num font-serif text-3xl font-bold leading-tight">{frNumber(i.latest.v, i.decimals)}</span>
              <span className="text-xs text-muted">{i.unit} · {i.latest.period}</span>
              {t.length > 0 && <span className="num mt-1 text-xs text-muted">{t.map(([y, v]) => `${signed(v!, i.decimals)} en ${y} ans`).join(" · ")}</span>}
              <Spark ind={i} />
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-muted">Les écarts sur 5, 10 et 20 ans comparent la dernière année de la série annuelle (2025) aux années 2020, 2015 et 2005, dans l'unité de l'indicateur. Ils ne figurent que lorsque la série annuelle est disponible.</p>
      <div id="indicateur-detail" className="mt-6 scroll-mt-24">{current ? <Detail ind={current} /> : null}</div>
      <div className="mt-6"><Note>Non documentés dans cette version : éducation, défense, prix du logement et de l'énergie, répartition de la dépense publique par fonction. Voir <a className="underline" href="#methode">méthode et couverture</a>.</Note></div>
    </Section>
  );
}
