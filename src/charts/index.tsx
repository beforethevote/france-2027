import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { frNumber } from "@/lib/format";

type Pt = { x: string; y: number };

function DataTable({ points, unit, decimals, caption }: { points: Pt[]; unit: string; decimals: number; caption: string }) {
  return (
    <details className="mt-2 text-sm">
      <summary className="text-xs text-accent underline-offset-2 hover:underline">Voir les données du graphique</summary>
      <div className="mt-2 max-h-56 overflow-auto rounded border border-line">
        <table className="tbl num">
          <caption className="sr-only">{caption}</caption>
          <thead><tr><th scope="col">Période</th><th scope="col" className="text-right">{unit}</th></tr></thead>
          <tbody>{points.map((p) => <tr key={p.x}><td>{p.x}</td><td className="text-right">{frNumber(p.y, decimals)}</td></tr>)}</tbody>
        </table>
      </div>
    </details>
  );
}

/** Série temporelle (courbe ou barres) avec tableau de données accessible. */
export function SeriesChart({ points, unit, decimals, kind = "line", reference, title, dashed = false }: { points: Pt[]; unit: string; decimals: number; kind?: "line" | "bar"; reference?: { y: number; label: string } | null; title: string; dashed?: boolean }) {
  const ys = points.map((p) => p.y).concat(reference ? [reference.y] : []);
  const min = Math.min(...ys), max = Math.max(...ys);
  const pad = (max - min || 1) * 0.12;
  const domain: [number, number] = [min < 0 || kind === "line" ? Math.floor((min - pad) * 10) / 10 : 0, Math.ceil((max + pad) * 10) / 10];
  if (kind === "bar" && min >= 0) domain[0] = 0;
  const first = points[0], last = points[points.length - 1];
  const summary = `${title}. De ${frNumber(first.y, decimals)} (${first.x}) à ${frNumber(last.y, decimals)} (${last.x}), en ${unit}. Minimum ${frNumber(Math.min(...points.map((p) => p.y)), decimals)}, maximum ${frNumber(Math.max(...points.map((p) => p.y)), decimals)}.`;
  const common = { data: points, margin: { top: 8, right: 12, bottom: 0, left: 0 } };
  const axes = (
    <>
      <CartesianGrid vertical={false} strokeDasharray="2 4" />
      <XAxis dataKey="x" tickLine={false} axisLine={{ stroke: "var(--line-strong)" }} minTickGap={24} tickMargin={6} />
      <YAxis domain={domain} tickLine={false} axisLine={false} width={44} tickFormatter={(v: number) => frNumber(v, Math.abs(v) < 10 && decimals ? 1 : 0)} />
      <Tooltip cursor={{ stroke: "var(--line-strong)", fill: "var(--surface-2)" }} contentStyle={{ background: "var(--surface)", border: "1px solid var(--line-strong)", borderRadius: 4, fontSize: 12, color: "var(--ink)" }} labelStyle={{ color: "var(--muted)" }} formatter={(v) => [`${frNumber(Number(v), decimals)} ${unit}`, ""]} separator="" />
      {min < 0 && <ReferenceLine y={0} stroke="var(--line-strong)" />}
      {reference && <ReferenceLine y={reference.y} stroke="var(--ochre)" strokeDasharray="4 3" label={{ value: reference.label, position: "insideTopRight", fill: "var(--ochre)", fontSize: 11 }} />}
    </>
  );
  return (
    <figure>
      <div role="img" aria-label={summary} className="h-56 w-full md:h-64">
        <ResponsiveContainer width="100%" height="100%">
          {kind === "bar" ? (
            <BarChart {...common}>{axes}<Bar dataKey="y" isAnimationActive={false} radius={[2, 2, 0, 0]}>{points.map((p) => <Cell key={p.x} fill="var(--accent)" fillOpacity={p.y < 0 ? 0.55 : 0.9} />)}</Bar></BarChart>
          ) : (
            <LineChart {...common}>{axes}<Line type="monotone" dataKey="y" stroke="var(--accent)" strokeWidth={2} strokeDasharray={dashed ? "5 4" : undefined} dot={points.length <= 12 ? { r: 3, fill: "var(--surface)", stroke: "var(--accent)" } : false} activeDot={{ r: 4 }} isAnimationActive={false} /></LineChart>
          )}
        </ResponsiveContainer>
      </div>
      <DataTable points={points} unit={unit} decimals={decimals} caption={title} />
    </figure>
  );
}

/** Barres horizontales en HTML : lisibles sur mobile, valeurs toujours écrites, valeurs négatives gérées. */
export function HBars({ items, unit, decimals, highlight, title, max: forcedMax }: { items: { label: string; v: number; note?: string }[]; unit: string; decimals: number; highlight?: string; title: string; max?: number }) {
  const vs = items.map((i) => i.v);
  const lo = Math.min(0, ...vs), hi = Math.max(0, forcedMax ?? 0, ...vs);
  const span = hi - lo || 1;
  const zero = ((0 - lo) / span) * 100;
  return (
    <figure aria-label={title}>
      <ul className="space-y-1.5">
        {items.map((i) => {
          const w = (Math.abs(i.v) / span) * 100;
          const left = i.v >= 0 ? zero : zero - w;
          const on = highlight === i.label;
          return (
            <li key={i.label} className="grid grid-cols-[minmax(7rem,38%)_1fr_auto] items-center gap-3 text-sm">
              <span className={`truncate ${on ? "font-semibold text-ink" : "text-ink2"}`} title={i.label}>{i.label}</span>
              <span className="relative h-4 rounded-sm bg-surface2" aria-hidden="true">
                <span className="absolute inset-y-0 rounded-sm" style={{ left: `${left}%`, width: `${Math.max(w, 0.6)}%`, background: on ? "var(--ochre)" : "var(--accent)", opacity: on ? 1 : 0.85 }} />
                {lo < 0 && <span className="absolute inset-y-[-2px] w-px bg-linestrong" style={{ left: `${zero}%` }} />}
              </span>
              <span className="num w-20 text-right font-medium">{frNumber(i.v, decimals)}{i.note ? <span className="text-muted"> {i.note}</span> : null}</span>
            </li>
          );
        })}
      </ul>
      <figcaption className="mt-2 text-xs text-muted">Unité : {unit}.</figcaption>
    </figure>
  );
}
