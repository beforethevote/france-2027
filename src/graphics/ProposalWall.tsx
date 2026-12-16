import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Avatar, Cites, Segmented } from "@/components/ui";
import { Graphic, Group, Readout, tileState } from "@/graphics/parts";
import { useApp } from "@/state/app";
import { useFlip } from "@/hooks/useMotion";
import type { Proposal } from "@/types/schemas";

type By = "candidat" | "theme" | "voie" | "argent";

/** Un portrait par proposition, à regrouper. Chaque portrait ouvre la fiche complète. */
export function ProposalWall() {
  const { store, go } = useApp();
  const [by, setBy] = useState<By>("theme");
  const [id, setId] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const capture = useFlip(ref);
  const all = store.proposals.filter((p) => p.flagship);
  const label = (p: Proposal) => by === "candidat" ? store.candidate(p.candidate)!.name : by === "theme" ? store.themeLabel(p.theme) : by === "voie" ? store.institutions.pathways.find((x) => x.id === p.path)!.label : p.markers.includes("financement_non_precise") ? "Financement non précisé" : "Autres propositions";
  const order = by === "candidat" ? store.detailed.map((c) => c.name) : by === "theme" ? store.themes.themes.map((t) => t.label) : by === "voie" ? store.institutions.pathways.map((x) => x.label) : ["Financement non précisé", "Autres propositions"];
  const groups = order.map((l) => [l, all.filter((p) => label(p) === l)] as const).filter(([, v]) => v.length);
  const p = all.find((x) => x.id === id);
  return (
    <Graphic title={`Les ${all.length} propositions d'un coup d'œil`} hint="Un portrait, une proposition. Changez le classement, puis choisissez un portrait pour lire la mesure."
      controls={<Segmented label="Classer les propositions" value={by} onChange={(v) => { capture(); setBy(v); }} options={[{ value: "theme", label: "Par thème" }, { value: "voie", label: "Par voie juridique" }, { value: "argent", label: "Par financement" }, { value: "candidat", label: "Par candidat" }]} />}>
      <div ref={ref} className={by === "theme" ? "grid grid-cols-2 gap-x-6 md:grid-cols-3 xl:grid-cols-4" : ""}>
        {groups.map(([l, v]) => (
          <Group key={l} n={v.length} label={l}>
            {v.map((x) => <button key={x.id} type="button" data-flip={x.id} aria-pressed={id === x.id} aria-label={`${store.candidate(x.candidate)!.name} : ${x.title}`} title={x.title} onClick={() => setId(x.id)} className={tileState(id === x.id)}><Avatar c={store.candidate(x.candidate)!} size={52} /></button>)}
          </Group>
        ))}
      </div>
      <Readout empty="Choisissez un portrait : la mesure et ses sources s'affichent ici.">
        {p && <div className="flex flex-wrap items-end justify-between gap-3"><div className="min-w-0 max-w-[70ch]"><p className="text-sm text-muted">{store.candidate(p.candidate)!.name}</p><p className="font-serif text-lg font-bold leading-snug">{p.title}</p><p className="mt-1 text-sm text-ink-2 max-sm:hidden">{p.short}</p><div className="mt-1.5"><Cites ids={p.sources} label={null} /></div></div><button type="button" className="btn btn-sm btn-primary" onClick={() => go("propositions", { kind: "proposition", id: p.id })}>Lire la fiche complète <ArrowRight size={14} aria-hidden="true" /></button></div>}
      </Readout>
    </Graphic>
  );
}
