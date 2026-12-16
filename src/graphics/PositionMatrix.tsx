import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Avatar, Cites, Segmented } from "@/components/ui";
import { Graphic, Readout } from "@/graphics/parts";
import { useApp } from "@/state/app";
import { useFlip, useSeen } from "@/hooks/useMotion";

/** Qui s'exprime sur quoi : une case pleine par position documentée, la hachure sinon. */
export function PositionMatrix() {
  const { store, go } = useApp();
  const [sort, setSort] = useState<"theme" | "nombre">("theme");
  const [sel, setSel] = useState<{ q: string; c: string } | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const capture = useFlip(ref), seen = useSeen(ref);
  const people = store.detailed;
  const total = store.questions.reduce((a, q) => a + q.positions.length, 0);
  const rows = sort === "theme" ? store.questions : [...store.questions].sort((a, b) => b.positions.length - a.positions.length);
  const q = store.questions.find((x) => x.id === sel?.q), pos = q?.positions.find((x) => x.candidate === sel?.c);
  const cols = { gridTemplateColumns: `repeat(${people.length}, minmax(0, 1fr))` };
  return (
    <Graphic title="Qui s'exprime sur quoi" hint={`${total} positions documentées sur ${store.questions.length * people.length} possibles. Case pleine : une position lue à la source. Hachure : aucune position documentée à ce jour. Choisissez une case pour la lire.`}
      controls={<Segmented label="Ordre des questions" value={sort} onChange={(v) => { capture(); setSort(v); }} options={[{ value: "theme", label: "Dans l'ordre des thèmes" }, { value: "nombre", label: "Les plus documentées d'abord" }]} />}>
      <div ref={ref} className={`matrix mt-4 ${seen ? "matrix-in" : ""}`}>
        <div aria-hidden="true" className="sticky top-[6.7rem] z-10 grid gap-4 border-b border-ink bg-paper py-1.5 md:grid-cols-[1fr_26rem] lg:top-16">
          <span className="hidden md:block" />
          <div className="grid gap-1" style={cols}>{people.map((c) => <span key={c.id} className="flex flex-col items-center text-[0.625rem] font-semibold leading-tight"><Avatar c={c} size={36} /><span className="mt-0.5 hidden sm:block">{c.name.split(" ").slice(1).join(" ")}</span></span>)}</div>
        </div>
        {rows.map((r, i) => (
          <div key={r.id} data-flip={r.id} className="grid items-center gap-x-4 gap-y-1 border-b border-line py-1 md:grid-cols-[1fr_26rem]">
            <button type="button" className="text-left text-sm leading-snug underline-offset-4 hover:underline" onClick={() => go("questions", { kind: "question", id: r.id })}>{r.text}</button>
            <div className="grid gap-1" style={cols}>{people.map((c, j) => {
              const has = r.positions.some((x) => x.candidate === c.id), on = sel?.q === r.id && sel.c === c.id;
              return has ? <button key={c.id} type="button" tabIndex={-1} aria-label={`${c.name} : ${r.text}`} aria-pressed={on} onClick={() => setSel({ q: r.id, c: c.id })} style={{ animationDelay: `${i * 22 + j * 30}ms` }} className={`cell h-7 ${on ? "bg-edition" : "bg-ink hover:bg-ink-2"}`} /> : <span key={c.id} className="hatch h-7" title={`${c.name} : aucune position documentée à ce jour`} />;
            })}</div>
          </div>
        ))}
        <Readout empty="Choisissez une case : la position et ses sources s'affichent ici.">
          {q && pos && <div className="flex flex-wrap items-end justify-between gap-3"><div className="min-w-0 max-w-[70ch]"><p className="text-sm text-muted">{store.candidate(pos.candidate)!.name} · {q.text}</p><p className="mt-0.5 text-[0.95rem]">{pos.summary}</p><div className="mt-1.5"><Cites ids={pos.sources} label={null} /></div></div><button type="button" className="btn btn-sm btn-primary" onClick={() => go("questions", { kind: "question", id: q.id })}>Comparer les réponses <ArrowRight size={14} aria-hidden="true" /></button></div>}
        </Readout>
      </div>
    </Graphic>
  );
}
