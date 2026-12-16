import { useState } from "react";
import { CandidateName, Cites, Field, Note, Section, Verified } from "@/components/ui";
import { useApp } from "@/state/app";
import { frDate, PROGRAMME_LABEL } from "@/lib/format";

export function Finances() {
  const { store } = useApp();
  const pf = store.publicFinances;
  const [all, setAll] = useState(false);
  const progs = store.programmes.filter((p) => all || p.status !== "non_documente").sort((a, b) => (store.candidate(a.candidate)?.sortKey ?? "").localeCompare(store.candidate(b.candidate)?.sortKey ?? "", "fr"));
  return (
    <Section id="finances" title="Programmes et finances publiques" lead={<p>{pf.intro}</p>}>
      <h3 className="font-serif text-xl font-bold">Le point de départ</h3>
      <dl className="mt-3 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {pf.keyFigures.map((k) => (
          <div key={k.label} className="bg-surface p-5">
            <dt className="text-sm text-ink-2">{k.label}</dt>
            <dd className="num mt-1 font-serif text-3xl font-bold">{k.value}</dd>
            <dd className="mt-1 text-xs text-muted">{k.note}</dd>
            <dd className="mt-2"><Cites ids={k.sources} label={null} /></dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-10 font-serif text-xl font-bold">Ce que chaque programme annonce</h3>
      <div className="mt-3"><Note tone="warn">Ces montants ne sont pas additionnés. Additionner des chiffrages partiels, établis par les candidats eux-mêmes sur des périmètres différents, donnerait un total sans signification. {pf.independent}</Note></div>
      <div className="mt-4 space-y-4">
        {pf.commitments.map((c) => (
          <article key={c.candidate} className="card p-5 md:p-6">
            <h4 className="font-serif text-xl font-bold"><CandidateName id={c.candidate} withParty /></h4>
            <dl className="mt-4 grid gap-x-8 gap-y-4 md:grid-cols-2 xl:grid-cols-3">
              <Field label="Trajectoire">{c.trajectory}</Field>
              <Field label="Économies annoncées">{c.savings}</Field>
              <Field label="Impôts et prélèvements">{c.taxes}</Field>
              <Field label="Dépenses nouvelles">{c.spending}</Field>
              <Field label="Règle budgétaire">{c.rule}</Field>
              <Field label="Nature du chiffrage">{c.costing}</Field>
            </dl>
            <div className="mt-4"><Cites ids={c.sources} showId /></div>
          </article>
        ))}
      </div>

      <h3 className="mt-10 font-serif text-xl font-bold">Où en sont les programmes</h3>
      <label className="no-print mt-2 flex items-center gap-2 text-sm"><input type="checkbox" className="size-4 accent-[var(--accent)]" checked={all} onChange={(e) => setAll(e.target.checked)} /> Afficher aussi les {store.programmes.filter((p) => p.status === "non_documente").length} candidatures dont le programme n'a pas été analysé</label>
      <div className="mt-3 overflow-x-auto">
        <table className="tbl">
          <thead><tr><th scope="col">Candidat</th><th scope="col">État</th><th scope="col">Document</th><th scope="col">Sources</th></tr></thead>
          <tbody>
            {progs.map((p) => (
              <tr key={p.candidate}>
                <td className="whitespace-nowrap"><CandidateName id={p.candidate} /></td>
                <td>{PROGRAMME_LABEL[p.status]}</td>
                <td className="text-ink-2">{p.title ? `« ${p.title} »` : ""}{p.date ? ` (${frDate(p.date)})` : ""}{p.title || p.date ? ". " : ""}{p.note}</td>
                <td>{p.sources.length ? <Cites ids={p.sources} label={null} /> : <span className="text-xs text-muted">Aucune source associée.</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4"><Verified date={pf.verified} /></div>
    </Section>
  );
}
