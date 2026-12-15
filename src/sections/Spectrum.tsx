import { useState } from "react";
import { CandidateName, Cites, Note, Section } from "@/components/ui";
import { useApp } from "@/state/app";
import { NO_POSITION } from "@/lib/format";

export function Spectrum() {
  const { store } = useApp();
  const [dim, setDim] = useState(store.themes.dimensions[0].id);
  const d = store.themes.dimensions.find((x) => x.id === dim)!;
  const qs = d.questions.map((id) => store.questions.find((q) => q.id === id)!).filter(Boolean);
  const families = store.active.filter((c) => c.coverage === "detaillee");
  return (
    <Section id="echiquier" letter="D" title="L'échiquier politique" lead={<p>Un seul axe gauche-droite ne suffit pas. Ce site ne place personne sur une carte : aucune source consultée ne fournit de coordonnées, et en inventer serait trompeur. Il montre, pour six dimensions, ce que chaque candidat propose réellement.</p>}>
      <div className="no-print flex flex-wrap gap-1.5" role="tablist" aria-label="Dimensions">
        {store.themes.dimensions.map((x) => <button key={x.id} role="tab" aria-selected={dim === x.id} aria-pressed={dim === x.id} type="button" className="btn btn-sm" onClick={() => setDim(x.id)}>{x.label}</button>)}
      </div>
      <div className="card mt-5 p-5 md:p-7">
        <div className="flex items-center gap-3 text-sm font-medium">
          <span>{d.poleA}</span><span className="h-px flex-1 bg-linestrong" aria-hidden="true" /><span className="text-right">{d.poleB}</span>
        </div>
        <p className="mt-2 text-xs text-muted">Les deux pôles servent de repères de lecture. Les candidats sont listés par ordre alphabétique, pas par position sur l'axe.</p>
        {qs.map((q) => (
          <div key={q.id} className="mt-6">
            <h3 className="font-serif text-lg font-medium">{q.text}</h3>
            <dl className="mt-2 divide-y divide-line border-y border-line">
              {store.detailed.map((c) => {
                const p = q.positions.find((x) => x.candidate === c.id);
                return (
                  <div key={c.id} className="grid gap-1 py-2.5 md:grid-cols-[11rem_1fr_auto] md:gap-4">
                    <dt className="text-sm"><CandidateName id={c.id} /></dt>
                    <dd className={`text-sm ${p ? "text-ink2" : "text-muted"}`}>{p ? p.summary : NO_POSITION}</dd>
                    <dd>{p && <Cites ids={p.sources} label={null} />}</dd>
                  </div>
                );
              })}
            </dl>
          </div>
        ))}
      </div>
      <h3 className="mt-10 font-serif text-xl font-medium">Comment les sources classent les candidats</h3>
      <p className="mt-1 max-w-3xl text-sm text-ink2">Les étiquettes ci-dessous sont celles qu'emploient les médias consultés. Elles varient d'un média à l'autre, et certains candidats les contestent.</p>
      <div className="mt-3 overflow-x-auto">
        <table className="tbl">
          <thead><tr><th scope="col">Candidat</th><th scope="col">Étiquette relevée</th><th scope="col">Précision</th></tr></thead>
          <tbody>{families.map((c) => <tr key={c.id}><td><CandidateName id={c.id} /></td><td>{c.family}</td><td className="text-muted">{c.familyNote ?? "—"}</td></tr>)}</tbody>
        </table>
      </div>
      <div className="mt-5"><Note>Pourquoi les classements divergent : les médias n'utilisent pas les mêmes critères (histoire du parti, programme économique, positions sur l'immigration ou l'Europe), et un même candidat peut se situer différemment selon la dimension retenue.</Note></div>
    </Section>
  );
}
