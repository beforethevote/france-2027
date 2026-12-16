import { useRef, useState } from "react";
import { Segmented } from "@/components/ui";
import { Graphic, Group } from "@/graphics/parts";
import { useApp } from "@/state/app";
import { useFlip } from "@/hooks/useMotion";
import { CATEGORY_LABEL } from "@/lib/format";

/** Un carré par document lu. Chaque carré ouvre la fiche de la source. */
export function SourceWall() {
  const { store, openSource } = useApp();
  const [by, setBy] = useState<"type" | "nature">("type");
  const [hover, setHover] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const capture = useFlip(ref);
  const label = (s: (typeof store.sources)[number]) => by === "type" ? CATEGORY_LABEL[s.category] : s.primary ? "Sources primaires : le document d'origine" : "Sources secondaires : elles rapportent d'autres documents";
  const order = [...new Set(store.sources.map(label))].sort((a, b) => a.localeCompare(b, "fr"));
  return (
    <Graphic title={`Les ${store.sources.length} documents lus`} hint="Un carré, un document. Plein : source primaire. Vide : source secondaire. Choisissez un carré pour ouvrir sa fiche."
      controls={<Segmented label="Classer les sources" value={by} onChange={(v) => { capture(); setBy(v); }} options={[{ value: "type", label: "Par type" }, { value: "nature", label: "Primaires et secondaires" }]} />}>
      <div ref={ref} className={by === "type" ? "grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-x-8 lg:grid-cols-2"}>
        {order.map((l) => { const v = store.sources.filter((s) => label(s) === l); return <Group key={l} n={v.length} label={l}>{v.map((s) => <button key={s.id} type="button" data-flip={s.id} aria-label={`${s.organisation}, ${s.title}`} title={`${s.organisation} : ${s.title}`} onMouseEnter={() => setHover(`${s.organisation} : ${s.title}`)} onFocus={() => setHover(`${s.organisation} : ${s.title}`)} onClick={() => openSource(s.id)} className={`size-7 border border-ink hover:border-edition hover:bg-edition ${s.primary ? "bg-ink" : "bg-paper"}`} />)}</Group>; })}
      </div>
      <p className="mt-4 min-h-10 border-t border-ink pt-2 text-sm text-ink-2" aria-hidden="true">{hover}</p>
    </Graphic>
  );
}
