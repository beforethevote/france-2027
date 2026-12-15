import { useState } from "react";
import { CandidateName, Cites, Empty, Note, Section, Select } from "@/components/ui";
import { useApp } from "@/state/app";
import { DIMENSION_LABEL, MARKER_LABEL } from "@/lib/format";
import { ANALYSIS_DIMENSIONS, MARKERS } from "@/types/schemas";

export function Reality() {
  const { store, go } = useApp();
  const [cand, setCand] = useState("tous");
  const [marker, setMarker] = useState("tous");
  const cands = store.detailed.filter((c) => store.proposals.some((p) => p.candidate === c.id));
  const usedMarkers = MARKERS.filter((m) => store.proposals.some((p) => (p.markers as string[]).includes(m)));
  const list = store.proposals.filter((p) => (cand === "tous" || p.candidate === cand) && (marker === "tous" || (p.markers as string[]).includes(marker)));
  return (
    <Section id="realite" letter="H" title="Promesses et réalité" lead={<p>Ce qu'il faudrait pour qu'une promesse s'applique : de l'argent, une loi, parfois une révision de la Constitution ou un accord européen. Six angles de lecture, sans pourcentage de faisabilité ni note de crédibilité.</p>}>
      <div className="no-print grid gap-3 sm:grid-cols-2 lg:max-w-2xl">
        <Select label="Candidat" value={cand} onChange={setCand} options={[{ value: "tous", label: "Tous les candidats documentés" }, ...cands.map((c) => ({ value: c.id, label: c.name }))]} />
        <Select label="Point d'attention" value={marker} onChange={setMarker} options={[{ value: "tous", label: "Tous" }, ...usedMarkers.map((m) => ({ value: m, label: MARKER_LABEL[m] }))]} />
      </div>
      <p className="mt-3 text-sm text-muted" aria-live="polite">{list.length} proposition{list.length > 1 ? "s" : ""}.</p>
      {list.length === 0 ? <Empty>Aucune proposition ne correspond à ces critères.</Empty> : (
        <div className="mt-3 space-y-3">
          {list.map((p) => {
            const path = store.institutions.pathways.find((w) => w.id === p.path);
            return (
              <details key={p.id} className="card group">
                <summary className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 p-4 md:px-6">
                  <span className="min-w-0"><span className="font-serif text-lg font-medium leading-snug">{p.title}</span><span className="block text-sm text-muted">{store.candidate(p.candidate)?.name} · {path?.label} · {p.id}</span></span>
                  <span className="flex flex-wrap gap-1.5">{p.markers.map((m) => <span key={m} className="tag tag-ochre">{MARKER_LABEL[m]}</span>)}</span>
                </summary>
                <div className="border-t border-line p-4 md:px-6">
                  <dl className="grid gap-x-8 gap-y-4 md:grid-cols-2">
                    {ANALYSIS_DIMENSIONS.map((d) => (
                      <div key={d}><dt className="label">{DIMENSION_LABEL[d]}</dt><dd className={`mt-1 text-sm ${p.analysis[d] ? "text-ink2" : "text-muted"}`}>{p.analysis[d] ?? "Non analysé dans cette version."}</dd></div>
                    ))}
                  </dl>
                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-3 text-sm">
                    <span>Portée par <CandidateName id={p.candidate} /></span>
                    <button type="button" className="text-accent hover:underline" onClick={() => go("pouvoirs", { kind: "voie", id: p.path })}>Voir le parcours « {path?.label} »</button>
                    <button type="button" className="text-accent hover:underline" onClick={() => go("propositions", { kind: "proposition", id: p.id })}>Voir la fiche complète</button>
                  </div>
                  <div className="mt-3"><Cites ids={p.sources} showId /></div>
                </div>
              </details>
            );
          })}
        </div>
      )}
      <div className="mt-6"><Note>Les analyses reprennent ce que disent les documents des candidats, la presse spécialisée et les institutions publiques consultés. Quand un angle n'a pas pu être étudié, la case l'indique. Aucun chiffrage indépendant des programmes 2027 n'a été trouvé à ce jour.</Note></div>
    </Section>
  );
}
