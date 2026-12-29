import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { CandidateName, Cites, Empty, KeyLine, KeyPoints, Limit, Note, Section, Segmented, Select, Verified } from "@/components/ui";
import { VerdictWall } from "@/graphics/VerdictWall";
import { useApp } from "@/state/app";
import { frDate, norm } from "@/lib/format";

/** K — Vérifications */
export function FactChecks() {
  const { store, focus } = useApp();
  const fc = store.factChecks;
  const [q, setQ] = useState("");
  const [verdict, setVerdict] = useState("tous");
  const [cand, setCand] = useState("tous");
  useEffect(() => { if (focus?.kind === "verification") { setQ(""); setVerdict("tous"); setCand("tous"); setTimeout(() => document.getElementById(`fc-${focus.id}`)?.scrollIntoView({ block: "center" }), 80); } }, [focus]);
  const cands = [...new Set(fc.items.map((f) => f.candidate))].map((id) => store.candidate(id)!).sort((a, b) => a.sortKey.localeCompare(b.sortKey, "fr"));
  const list = fc.items.filter((f) => (verdict === "tous" || f.verdict === verdict) && (cand === "tous" || f.candidate === cand) && (!q.trim() || norm(`${f.claim} ${f.finding}`).includes(norm(q.trim()))));
  return (
    <Section id="verifications" title="Affirmations vérifiées" lead={<p>Des chiffres avancés en campagne, confrontés aux sources publiques. Le résultat décrit ce que montre la comparaison, sans étiquette « vrai » ou « faux ».</p>}>
      <KeyPoints items={[
        { figure: fc.items.length, text: "affirmations de campagne recoupées avec une source publique." },
        { figure: fc.items.filter((f) => f.verdict === "concorde").length, text: "concordent avec la source publique." },
        { figure: fc.items.filter((f) => f.verdict !== "concorde").length, text: "appellent une réserve : périmètre, chiffrage ou vérification impossible." },
      ]} />
      <Note>{fc.note}</Note>
      <div className="mt-8"><VerdictWall /></div>
      <h3 className="font-serif text-xl font-bold">Les vérifications complètes</h3>
      <div className="no-print mt-5 grid gap-3 md:grid-cols-3">
        <label className="relative block"><span className="label">Recherche</span>
          <Search size={16} className="pointer-events-none absolute bottom-3 left-3 text-muted" aria-hidden="true" />
          <input className="input mt-1 pl-9" type="search" placeholder="Un mot, un chiffre" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <Select label="Candidat" value={cand} onChange={setCand} options={[{ value: "tous", label: "Tous" }, ...cands.map((c) => ({ value: c.id, label: c.name }))]} />
        <Select label="Résultat" value={verdict} onChange={setVerdict} options={[{ value: "tous", label: "Tous" }, ...Object.entries(fc.verdicts).map(([value, label]) => ({ value, label }))]} />
      </div>
      <p className="mt-3 text-sm text-muted" aria-live="polite">{list.length} vérification{list.length > 1 ? "s" : ""} sur {fc.items.length}.</p>
      {list.length === 0 ? <Empty>Aucune vérification ne correspond à cette recherche.</Empty> : (
        <ul className="mt-3 space-y-3">
          {list.map((f) => (
            <li key={f.id} id={`fc-${f.id}`} className="card scroll-mt-24 p-5 md:px-7">
              <p className="eyebrow">{f.id} · {store.themeLabel(f.theme)} · {frDate(f.date)}</p>
              <blockquote className="mt-2 border-l-2 border-line-strong pl-4 font-serif text-lg leading-snug">{f.claim}</blockquote>
              <p className="mt-2 text-sm">Affirmation de <CandidateName id={f.candidate} /></p>
              <p className="mt-3"><span className="tag tag-warn">{fc.verdicts[f.verdict]}</span></p>
              <p className="mt-2 max-w-[70ch] text-[0.95rem] text-ink-2">{f.finding}</p>
              <div className="mt-3 max-w-[70ch]"><Limit>{f.limits}</Limit></div>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2"><Cites ids={f.claimSources} label="Affirmation" showId /><Cites ids={f.evidenceSources} label="Recoupement" showId /></div>
              <div className="mt-2"><Verified date={f.verified} /></div>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

/** L — Chronologie et cohérence */
export function History() {
  const { store } = useApp();
  const [type, setType] = useState("tous");
  const events = useMemo(() => [...store.timeline.events].filter((e) => type === "tous" || e.type === type).sort((a, b) => b.date.localeCompare(a.date)), [store, type]);
  const evol = store.candidates.flatMap((c) => c.evolutions.map((e) => ({ c, e })));
  return (
    <Section id="historique" title="Chronologie et cohérence" lead={<p>Les étapes de la campagne, puis les changements de position relevés entre deux versions d'un programme.</p>}>
      <div className="no-print"><Segmented label="Type d'événement" value={type} onChange={setType} options={[{ value: "tous", label: "Tout" }, ...Object.entries(store.timeline.types).map(([value, label]) => ({ value, label }))]} /></div>
      <ol className="mt-5 border-l border-line-strong">
        {events.map((e) => (
          <li key={e.id} className="relative pb-5 pl-6">
            <span className="absolute -left-[5px] top-1.5 size-[9px] rounded-full border border-line-strong bg-paper" aria-hidden="true" />
            <p className="flex flex-wrap items-center gap-2 text-sm"><time dateTime={e.date} className="num font-medium">{frDate(e.date)}</time><span className="tag">{store.timeline.types[e.type]}</span></p>
            <p className="mt-1 max-w-[70ch] text-[0.95rem]">{e.text}</p>
            {e.note && <p className="mt-1 text-xs text-muted">Sources divergentes : {e.note}</p>}
            <div className="mt-1.5"><Cites ids={e.sources} label={null} /></div>
          </li>
        ))}
      </ol>
      <p className="text-xs text-muted">Chronologie non exhaustive : elle reprend les événements datés par les sources consultées.</p>

      <h3 className="mt-10 font-serif text-xl font-bold">Positions qui ont évolué</h3>
      <div className="mt-2"><Note>Changer de position n'est pas mentir. Un programme peut évoluer parce que le contexte change, parce qu'un accord est passé avec un allié ou parce que de nouvelles données existent. Ce relevé décrit le changement et, quand elle est connue, l'explication donnée.</Note></div>
      {evol.length === 0 ? <Empty>Aucune évolution documentée.</Empty> : (
        <div className="mt-4 overflow-x-auto">
          <table className="tbl">
            <thead><tr><th scope="col">Candidat</th><th scope="col">Sujet</th><th scope="col">Avant</th><th scope="col">Après</th><th scope="col">Explication donnée</th><th scope="col">Sources</th></tr></thead>
            <tbody>{evol.map(({ c, e }) => <tr key={c.id + e.topic}><td className="whitespace-nowrap"><CandidateName id={c.id} /></td><td>{e.topic}</td><td><span className="block text-xs text-muted">{e.beforeDate}</span>{e.before}</td><td><span className="block text-xs text-muted">{frDate(e.afterDate)}</span>{e.after}</td><td className="text-ink-2">{e.explanation}</td><td><Cites ids={e.sources} label={null} /></td></tr>)}</tbody>
          </table>
        </div>
      )}
      <p className="mt-3 text-xs text-muted">Seules les évolutions relevées dans une source consultée figurent ici. L'absence d'un candidat dans ce tableau ne signifie pas que ses positions n'ont pas changé : la comparaison avec ses programmes précédents n'a pas été faite dans cette version.</p>
    </Section>
  );
}

/** M — Pouvoirs du président */
export function Powers() {
  const { store, focus, go } = useApp();
  const inst = store.institutions;
  const [path, setPath] = useState<string>(inst.pathways[0].id);
  useEffect(() => { if (focus?.kind === "voie") { setPath(focus.id); setTimeout(() => document.getElementById("pouvoirs")?.scrollIntoView(), 80); } }, [focus]);
  const p = inst.pathways.find((x) => x.id === path)!;
  const linked = store.proposals.filter((x) => x.path === path);
  return (
    <Section id="pouvoirs" title="Ce que peut faire un président" lead={<p>{inst.intro}</p>}>
      <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
        {inst.actors.map((a) => (
          <article key={a.id} className="flex flex-col gap-2 bg-surface p-5">
            <h3 className="font-serif text-lg font-bold">{a.label}</h3>
            <p className="text-sm text-ink-2">{a.role}</p>
            <ul className="space-y-1 text-[0.8125rem] italic text-muted">{a.quotes.map((q) => <li key={q}>{q}</li>)}</ul>
            <Limit>{a.limits}</Limit>
            <div className="mt-auto pt-1"><Cites ids={a.sources} label={null} /></div>
          </article>
        ))}
      </div>

      <h3 className="mt-10 font-serif text-xl font-bold">Le parcours d'une promesse</h3>
      <p className="mt-1 text-sm text-ink-2">Choisissez une voie pour voir ses étapes et les propositions qui devraient l'emprunter.</p>
      <div className="no-print mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Voies de mise en œuvre">
        {inst.pathways.map((x) => <button key={x.id} type="button" role="tab" aria-selected={path === x.id} aria-pressed={path === x.id} className="btn btn-sm" onClick={() => setPath(x.id)}>{x.label}<span className="num text-xs opacity-70">{store.proposals.filter((y) => y.path === x.id).length}</span></button>)}
      </div>
      <div className="card mt-4 p-5 md:p-7">
        <p className="text-[0.95rem] text-ink-2">{p.summary}</p>
        <ol key={p.id} className="parcours mt-5 grid gap-3 md:grid-flow-col md:auto-cols-fr">
          {p.steps.map((s, i) => (
            <li key={s.title} style={{ animationDelay: `${i * 260}ms` }} className="relative border border-line bg-paper p-4">
              <span className="num font-mono text-xs text-muted">Étape {i + 1}</span>
              <p className="mt-1 font-medium leading-snug">{s.title}</p>
              <p className="mt-1 text-sm text-ink-2">{s.text}</p>
              {i < p.steps.length - 1 && <span aria-hidden="true" className="absolute -bottom-3 left-6 z-10 text-line-strong md:-right-3 md:bottom-auto md:left-auto md:top-1/2 md:-translate-y-1/2">{"▸"}</span>}
            </li>
          ))}
        </ol>
        <div className="mt-4"><Limit label="Ce dont dépend l'issue">{p.depends}</Limit></div>
        {p.verifiedNote && <div className="mt-3"><Note tone="warn">Vérification partielle. {p.verifiedNote}</Note></div>}
        <div className="mt-3"><Cites ids={p.sources} showId /></div>
        <h4 className="mt-6 label">Propositions concernées ({linked.length})</h4>
        {linked.length === 0 ? <p className="mt-1 text-sm text-muted">Aucune proposition documentée n'emprunte cette voie.</p> : (
          <ul className="mt-1 divide-y divide-line border-y border-line">
            {linked.map((x) => <li key={x.id} className="flex flex-wrap items-baseline justify-between gap-x-4 py-2 text-sm"><button type="button" className="text-left hover:underline underline-offset-4" onClick={() => go("propositions", { kind: "proposition", id: x.id })}>{x.title}</button><span className="text-muted">{store.candidate(x.candidate)?.name}</span></li>)}
          </ul>
        )}
      </div>
      <p className="mt-3 text-xs text-muted">Le classement d'une proposition dans une voie est une lecture de l'observatoire à partir de sa description ; une même mesure peut exiger plusieurs textes.</p>
    </Section>
  );
}

/** P — Informations pratiques */
export function Practical() {
  const { store } = useApp();
  const e = store.election;
  return (
    <Section id="pratique" title="Informations pratiques" lead={<p>S'inscrire, voter, donner procuration. Ces informations viennent des sites officiels consultés ; en cas de doute, la mairie ou le consulat font foi.</p>}>
      <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-2">
        {e.practical.map((p) => <article key={p.title} className="flex flex-col gap-2 bg-surface p-5"><h3 className="label">{p.title}</h3>{p.key && <KeyLine>{p.key}</KeyLine>}<p className="text-sm text-ink-2">{p.text}</p><div className="mt-auto pt-1"><Cites ids={p.sources} label={null} /></div></article>)}
      </div>
      <h3 className="mt-8 font-serif text-xl font-bold">Liens officiels et de référence</h3>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {e.links.map((l) => <li key={l.url} className="flex flex-wrap items-baseline justify-between gap-3 py-2.5"><a className="link" href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a><Cites ids={[l.source]} showId label={null} /></li>)}
      </ul>
      <p className="mt-3 max-w-[75ch] text-xs text-muted">{e.linksNote}</p>
      <h3 className="mt-8 font-serif text-xl font-bold">Tout le calendrier</h3>
      <ol className="mt-3 divide-y divide-line border-y border-line">
        {e.milestones.map((m) => <li key={m.date + m.label} className="grid grid-cols-[7.5rem_1fr] gap-3 py-2.5 text-sm"><time className="num font-medium" dateTime={m.date}>{frDate(m.date)}</time><span>{m.label} <span className="ml-1 inline-flex align-middle"><Cites ids={m.sources} label={null} /></span></span></li>)}
      </ol>
    </Section>
  );
}
