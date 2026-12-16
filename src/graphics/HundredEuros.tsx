import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Cites } from "@/components/ui";
import { useApp } from "@/state/app";
import { useFlip, useHeaderHeight, useReducedMotion, useScrollProgress } from "@/hooks/useMotion";
import { frNumber } from "@/lib/format";

type Tone = "full" | "red" | "empty";
const TONE: Record<Tone, string> = { full: "bg-ink border-ink", red: "bg-edition border-edition", empty: "bg-paper border-line-strong" };

/** 100 € de richesse produite : dépenses, recettes, déficit, retraites. Un carré vaut un euro. */
export function HundredEuros() {
  const { store, go } = useApp();
  const ref = useRef<HTMLDivElement>(null), stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const TOP = useHeaderHeight();
  const p = useScrollProgress(ref, TOP);
  const [k, setK] = useState(0);
  const capture = useFlip(stage);
  const ind = (id: string) => store.indicators.find((i) => i.id === id)!;
  const val = (id: string) => Math.abs(ind(id).latest.v);
  const spend = Math.round(val("depenses")), rev = Math.round(val("recettes")), gap = spend - rev, pens = Math.round(val("retraites-depenses")), debt = Math.round(val("interets"));
  const pct = (id: string) => `${frNumber(val(id), ind(id).decimals)} %`;
  type Part = [string, number, Tone];
  const rest: Part = ["le reste de la richesse produite", 100 - spend, "empty"];
  const steps: { big: number; title: string; text: string; id: string; parts: Part[] }[] = [
    { big: 100, title: "Imaginez 100 € de richesse produite", text: "C'est le produit intérieur brut de la France, ramené à 100 €. Un carré vaut un euro.", id: "", parts: [["de richesse produite", 100, "empty"]] },
    { big: spend, title: `${spend} € de dépenses publiques`, text: `L'État, les collectivités et la Sécurité sociale dépensent l'équivalent de ${pct("depenses")} du PIB en ${ind("depenses").latest.period}.`, id: "depenses", parts: [["de dépenses publiques", spend, "full"], rest] },
    { big: rev, title: `${rev} € de recettes publiques`, text: `Impôts, cotisations et autres recettes représentent ${pct("recettes")} du PIB.`, id: "recettes", parts: [["de recettes publiques", rev, "full"], ["qui manquent", gap, "red"], rest] },
    { big: gap, title: `${gap} € de déficit`, text: `Le solde public atteint ${frNumber(ind("deficit").latest.v, 1)} % du PIB. ${ind("deficit").latest.note ?? ""}`, id: "deficit", parts: [["de déficit", gap, "red"], ["de recettes publiques", rev, "full"], rest] },
    { big: pens, title: `${pens} € pour les retraites`, text: `Les retraites pèsent ${pct("retraites-depenses")} du PIB. Les intérêts de la dette en représentent ${pct("interets")}.`, id: "retraites-depenses", parts: [["pour les retraites", pens, "red"], ["pour les intérêts de la dette", debt, "full"], ["pour les autres dépenses publiques", spend - pens - debt, "full"], rest] },
  ];
  const select = (i: number) => { if (i !== k) { capture(); setK(i); } };
  const target = Math.min(steps.length - 1, Math.floor(p * steps.length));
  useEffect(() => { if (!reduced) select(target); }, [target, reduced]); // eslint-disable-line react-hooks/exhaustive-deps
  const jump = (i: number) => {
    if (reduced) return select(i);
    const r = ref.current!.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + r.top - TOP + ((i + 0.5) / steps.length) * (r.height - window.innerHeight + TOP), behavior: "smooth" });
  };
  const s = steps[k];
  // Les carrés gardent leur identité : retraites et déficit sont prélevés sur la fin, les recettes sur le début.
  const order = k >= 3 ? [...s.parts.slice(1), s.parts[0]] : s.parts;
  let at = 0;
  const range = new Map(order.filter((x) => x !== rest).map((x) => { const r = [at, at + x[1]] as const; at += x[1]; return [x[0], r] as const; }));
  const cells = (x: Part) => { const [a, b] = x === rest ? [spend, 100] : range.get(x[0])!; return Array.from({ length: b - a }, (_, i) => a + i); };
  return (
    <div className="no-print mb-10" ref={ref} style={reduced ? undefined : { height: "420vh" }}>
      <div className={reduced ? "" : "sticky flex flex-col overflow-hidden"} style={reduced ? undefined : { top: TOP, height: `calc(100dvh - ${TOP}px)` }}>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-8 lg:pt-5">
          <div role="group" aria-label="Étapes du graphique" className="flex gap-1">{steps.map((x, i) => <button key={x.title} type="button" aria-label={x.title} aria-pressed={k === i} onClick={() => jump(i)} className={`num size-9 border text-sm font-semibold ${k === i ? "border-ink bg-ink text-paper" : "border-line-strong hover:border-ink"}`}>{i + 1}</button>)}</div>
          <a href="#indicateurs" onClick={(e) => { e.preventDefault(); document.getElementById("indicateurs")?.scrollIntoView(); }} className="link text-sm">Aller aux {store.indicators.length} indicateurs</a>
        </div>
        <div className="mt-4 grid gap-x-10 gap-y-3 lg:grid-cols-[17rem_1fr]">
          <div className="min-h-[11.5rem] lg:min-h-0">
            <p className="figure">{s.big} €</p>
            <h3 className="mt-2 font-serif text-xl font-bold leading-snug">{s.title}</h3>
            <p className="mt-1 text-sm text-ink-2">{s.text}</p>
            {s.id && <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1"><Cites ids={ind(s.id).sources.slice(0, 2)} label={null} /><button type="button" className="link inline-flex items-center gap-1 text-sm" onClick={() => go("chiffres", { kind: "indicateur", id: s.id })}>Lire la fiche <ArrowRight size={14} aria-hidden="true" /></button></div>}
          </div>
          <div ref={stage} className="space-y-3">
            {s.parts.map((x) => (
              <div key={x[0]}>
                <p className="text-sm font-semibold"><span className="num mr-1 font-serif text-lg font-extrabold">{x[1]} €</span>{x[0]}</p>
                <div className="mt-1 flex flex-wrap gap-[3px]" aria-hidden="true">{cells(x).map((i) => <i key={i} data-flip={`e${i}`} className={`size-[clamp(1rem,2.9vh,1.6rem)] lg:size-[clamp(1.25rem,4.4vh,2.6rem)] border transition-colors duration-[calc(var(--motion-story)/2)] ${TONE[x[2]]}`} />)}</div>
              </div>
            ))}
            <p className="text-xs text-muted">Montants arrondis à l'euro.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
