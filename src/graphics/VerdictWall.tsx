import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Avatar, Cites, Segmented } from "@/components/ui";
import { Graphic, Group, Readout, tileState } from "@/graphics/parts";
import { useApp } from "@/state/app";
import { useFlip } from "@/hooks/useMotion";

/** Les affirmations recoupées, classées par résultat, candidat ou thème. */
export function VerdictWall() {
  const { store, go } = useApp();
  const fc = store.factChecks;
  const [by, setBy] = useState<"resultat" | "candidat" | "theme">("resultat");
  const [id, setId] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const capture = useFlip(ref);
  const label = (f: (typeof fc.items)[number]) => by === "resultat" ? fc.verdicts[f.verdict] : by === "candidat" ? store.candidate(f.candidate)!.name : store.themeLabel(f.theme);
  const order = by === "resultat" ? Object.values(fc.verdicts) : by === "candidat" ? store.candidates.map((c) => c.name) : store.themes.themes.map((t) => t.label);
  const f = fc.items.find((x) => x.id === id);
  return (
    <Graphic title={`Les ${fc.items.length} affirmations d'un coup d'œil`} hint="Un portrait, une affirmation. Choisissez-en un pour lire ce que montre la comparaison avec les sources."
      controls={<Segmented label="Classer les affirmations" value={by} onChange={(v) => { capture(); setBy(v); }} options={[{ value: "resultat", label: "Par résultat" }, { value: "candidat", label: "Par candidat" }, { value: "theme", label: "Par thème" }]} />}>
      <div ref={ref} className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {order.map((l) => [l, fc.items.filter((x) => label(x) === l)] as const).filter(([, v]) => v.length).map(([l, v]) => (
          <Group key={l} n={v.length} label={l}>{v.map((x) => <button key={x.id} type="button" data-flip={x.id} aria-pressed={id === x.id} aria-label={`${store.candidate(x.candidate)!.name} : ${x.claim}`} onClick={() => setId(x.id)} className={tileState(id === x.id)}><Avatar c={store.candidate(x.candidate)!} size={64} /></button>)}</Group>
        ))}
      </div>
      <Readout empty="Choisissez un portrait : l'affirmation, le résultat et les sources s'affichent ici.">
        {f && <div className="flex flex-wrap items-end justify-between gap-3"><div className="min-w-0 max-w-[75ch]"><p className="text-sm text-muted">{store.candidate(f.candidate)!.name} · {fc.verdicts[f.verdict]}</p><p className="font-serif text-lg font-bold leading-snug">{f.claim}</p><p className="mt-1 text-sm text-ink-2 max-sm:hidden">{f.finding}</p><div className="mt-1.5"><Cites ids={[...f.claimSources, ...f.evidenceSources]} label={null} /></div></div><button type="button" className="btn btn-sm btn-primary" onClick={() => go("verifications", { kind: "verification", id: f.id })}>Lire la vérification <ArrowRight size={14} aria-hidden="true" /></button></div>}
      </Readout>
    </Graphic>
  );
}
