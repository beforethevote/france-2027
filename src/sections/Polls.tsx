import { useState } from "react";
import { Download } from "lucide-react";
import { Cites, KeyPoints, Note, Section, Verified } from "@/components/ui";
import { HBars } from "@/charts";
import { useApp } from "@/state/app";
import { frDate, frNumber } from "@/lib/format";
import { toCsv } from "@/lib/filters";
import { exportFile, EXPORT_MESSAGE } from "@/lib/export";

export function Polls() {
  const { store, toast } = useApp();
  const pol = store.polling;
  const [pollId, setPollId] = useState(pol.polls[0].id);
  const poll = pol.polls.find((p) => p.id === pollId)!;
  const [hypId, setHypId] = useState(poll.hypotheses[0].id);
  const hyp = poll.hypotheses.find((h) => h.id === hypId) ?? poll.hypotheses[0];
  const name = (id: string) => store.candidate(id)?.name ?? id;
  const pick = (id: string) => { setPollId(id); setHypId(pol.polls.find((p) => p.id === id)!.hypotheses[0].id); };
  const csv = () => {
    const rows: (string | number | null)[][] = [["institut", "tour", "terrain_debut", "terrain_fin", "echantillon", "hypothese", "candidat", "score", "sources"]];
    for (const p of pol.polls) for (const h of p.hypotheses) for (const r of h.results) rows.push([p.institute, p.round, p.fieldStart, p.fieldEnd, p.sample, h.label, name(r.candidate), r.v, p.sources.join(" ")]);
    exportFile("france2027-sondages.csv", toCsv(rows), "text/csv").then((r) => toast(EXPORT_MESSAGE[r]));
  };
  return (
    <Section id="sondages" title="Les sondages" lead={<p>{pol.intro}</p>} aside={<button type="button" className="btn btn-sm" onClick={csv}><Download size={15} aria-hidden="true" /> Toutes les enquêtes (CSV)</button>}>
      <KeyPoints items={[
        { figure: pol.polls.length, text: "tableaux d'enquête, chacun lu séparément." },
        { figure: frDate([...pol.polls].map((p) => p.fieldEnd).sort().at(-1)!, true), text: "fin du terrain de l'enquête la plus récente." },
        { figure: 0, text: "moyenne, courbe ou projection : les listes testées diffèrent." },
      ]} />
      <ul className="mb-6 grid gap-2 text-sm text-ink md:grid-cols-2">{pol.caveats.map((c) => <li key={c} className="border-l-2 border-ink pl-3">{c}</li>)}</ul>
      <div className="grid gap-6 lg:grid-cols-[19rem_1fr]">
        <div className="no-print">
          <p className="label">Enquête</p>
          <ul className="mt-1 space-y-1.5">
            {pol.polls.map((p) => (
              <li key={p.id}><button type="button" aria-pressed={p.id === pollId} onClick={() => pick(p.id)} className={`w-full border p-3 text-left text-sm ${p.id === pollId ? "border-accent bg-accent-soft" : "border-line bg-surface hover:bg-surface-2"}`}>
                <span className="font-medium">{p.institute}</span> <span className="tag ml-1">{p.round === 1 ? "1er tour" : "2nd tour"}</span>
                <span className="mt-0.5 block text-xs text-muted">Terrain : {frDate(p.fieldStart, true)} – {frDate(p.fieldEnd, true)} · {frNumber(p.sample)} personnes</span>
              </button></li>
            ))}
          </ul>
        </div>
        <div className="card p-5 md:p-7">
          <p className="eyebrow">{poll.institute} · {poll.round === 1 ? "premier tour" : "second tour"} · terrain du {frDate(poll.fieldStart)} au {frDate(poll.fieldEnd)}</p>
          <div className="no-print mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Hypothèse testée">
            {poll.hypotheses.map((h) => <button key={h.id} type="button" role="tab" aria-selected={h.id === hyp.id} aria-pressed={h.id === hyp.id} className="btn btn-sm" onClick={() => setHypId(h.id)}>{h.label}</button>)}
          </div>
          <h3 className="mt-4 font-serif text-xl font-bold">Hypothèse : {hyp.label}</h3>
          {hyp.base && <p className="text-xs text-muted">Base : {frNumber(hyp.base)} personnes certaines d'aller voter et ayant exprimé un choix.</p>}
          <div className="mt-4"><HBars title={`${poll.institute}, ${hyp.label}`} items={hyp.results.map((r) => ({ label: name(r.candidate), v: r.v }))} unit="% des intentions de vote exprimées" decimals={1} max={poll.round === 1 ? 40 : 100} /></div>
          <p className="mt-2 text-xs text-muted">Classement par score dans cette hypothèse uniquement. Marge d'erreur : {poll.margin}</p>
          <dl className="mt-5 grid gap-4 border-t border-line pt-4 text-sm md:grid-cols-2">
            <div><dt className="label">Échantillon</dt><dd className="mt-1 text-ink-2">{poll.sampleNote}</dd></div>
            <div><dt className="label">Méthode</dt><dd className="mt-1 text-ink-2">{poll.method}</dd></div>
            <div><dt className="label">Commanditaires</dt><dd className="mt-1 text-ink-2">{poll.sponsors}</dd></div>
            <div><dt className="label">Publication</dt><dd className="mt-1 text-ink-2">{poll.published ? frDate(poll.published) : "Date non relevée"}</dd></div>
            <div className="md:col-span-2"><dt className="label">Limites</dt><dd className="mt-1 text-ink-2">{poll.limits}</dd></div>
          </dl>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><Cites ids={poll.sources} showId /><Verified date={pol.verified} /></div>
        </div>
      </div>
      <div className="mt-6"><Note>Ce site ne publie ni moyenne de sondages, ni courbe de tendance, ni projection de second tour : les enquêtes disponibles testent des listes de candidats différentes, et les agréger reviendrait à comparer des questions qui ne sont pas les mêmes.</Note></div>
    </Section>
  );
}
