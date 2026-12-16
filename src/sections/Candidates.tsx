import { useRef, useState } from "react";
import { ExternalLink, Search } from "lucide-react";
import { Avatar, BookmarkButton, Cites, Drawer, Empty, Field, Note, PortraitCredit, Section, Segmented, StatusBadge, Verified } from "@/components/ui";
import { useFlip } from "@/hooks/useMotion";
import { useApp } from "@/state/app";
import { filterCandidates, MAX_COMPARE, toggleCompare } from "@/lib/filters";
import { frDate, NO_POSITION, PROGRAMME_LABEL, STATUS_LABEL } from "@/lib/format";

export function CandidateDrawer({ id, onClose }: { id: string | null; onClose: () => void }) {
  const { store, go, compare, setCompare } = useApp();
  const c = id ? store.candidate(id) : undefined;
  if (!c) return null;
  const props = store.proposals.filter((p) => p.candidate === c.id);
  const positions = store.questions.filter((q) => q.positions.some((p) => p.candidate === c.id));
  const checks = store.factChecks.items.filter((f) => f.candidate === c.id);
  const events = store.timeline.events.filter((e) => e.candidates.includes(c.id)).sort((a, b) => b.date.localeCompare(a.date));
  const jump = (anchor: string, focus?: { kind: string; id: string }) => { onClose(); setTimeout(() => go(anchor, focus), 50); };
  return (
    <Drawer open onClose={onClose} title={c.name} eyebrow={c.party ?? "Sans parti indiqué"} wide>
      <div className="flex flex-wrap items-end gap-4">
        <Avatar c={c} size={136} />
        <div className="flex flex-wrap gap-2"><StatusBadge status={c.status} long /><span className="tag">{PROGRAMME_LABEL[c.programme.status]}</span></div>
      </div>
      <p className="mt-2 text-xs text-muted">{c.portrait ? "Photo : " : ""}<PortraitCredit c={c} />.{c.portrait ? " Recadrée, détourée, passée en noir et blanc." : ""}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <BookmarkButton kind="candidat" id={c.id} label={c.name} />
        {c.status !== "retiree" && <button type="button" className="btn btn-sm" aria-pressed={compare.includes(c.id)} disabled={!compare.includes(c.id) && compare.length >= MAX_COMPARE} onClick={() => setCompare(toggleCompare(compare, c.id))}>{compare.includes(c.id) ? "Dans la comparaison" : "Ajouter à la comparaison"}</button>}
        {c.website && <a className="btn btn-sm" href={c.website} target="_blank" rel="noopener noreferrer">Site de campagne <ExternalLink size={14} aria-hidden="true" /></a>}
      </div>
      {c.coverage === "essentielle" && <div className="mt-5"><Note>Fiche essentielle : seuls le statut et les dates de candidature sont documentés. Le programme n'a pas encore été analysé avec la même méthode que les fiches détaillées.</Note></div>}
      <dl className="mt-6 space-y-5">
        <Field label="Statut">{STATUS_LABEL[c.status]}{c.announced ? ` · annoncée le ${frDate(c.announced)}` : ""}{c.withdrawn ? ` · retirée le ${frDate(c.withdrawn)}` : ""}{c.statusNote ? <p className="mt-1">{c.statusNote}</p> : null}</Field>
        <Field label="Parcours cité par les sources">{c.roles ?? "Non documenté dans les sources consultées."}</Field>
        <Field label="Famille politique selon les sources">{c.family}{c.familyNote ? <p className="mt-1 text-sm text-muted">{c.familyNote}</p> : null}</Field>
        <Field label="Programme">{c.programme.title ? <>« {c.programme.title} »{c.programme.date ? `, ${frDate(c.programme.date)}` : ""}. </> : null}{c.programme.note}{c.programme.sources.length > 0 && <div className="mt-2"><Cites ids={c.programme.sources} label={null} /></div>}</Field>
        {c.philosophy && <Field label="Orientation générale, d'après ses textes">{c.philosophy}</Field>}
        {c.priorities.length > 0 && <Field label="Priorités affichées"><ul className="list-disc space-y-1 pl-5">{c.priorities.map((p) => <li key={p}>{p}</li>)}</ul></Field>}
      </dl>

      <h3 className="mt-8 font-serif text-lg font-bold">Propositions phares documentées ({props.length})</h3>
      {props.length ? <ul className="mt-2 divide-y divide-line border-y border-line">{props.map((p) => <li key={p.id}><button type="button" className="flex w-full items-baseline justify-between gap-3 py-2.5 text-left hover:underline underline-offset-4" onClick={() => jump("propositions", { kind: "proposition", id: p.id })}><span className="text-sm">{p.title}</span><span className="font-mono text-xs text-muted">{p.id}</span></button></li>)}</ul> : <p className="mt-2 text-sm text-muted">Aucune proposition documentée à ce jour.</p>}

      <h3 className="mt-8 font-serif text-lg font-bold">Positions par question ({positions.length} sur {store.questions.length})</h3>
      {positions.length ? <ul className="mt-2 space-y-3">{positions.map((q) => { const p = q.positions.find((x) => x.candidate === c.id)!; return <li key={q.id} className="text-sm"><button type="button" className="text-left font-medium hover:underline underline-offset-4" onClick={() => jump("questions", { kind: "question", id: q.id })}>{q.text}</button><p className="mt-0.5 text-ink-2">{p.summary}</p></li>; })}</ul> : <p className="mt-2 text-sm text-muted">{NO_POSITION}</p>}

      {c.evolutions.length > 0 && <><h3 className="mt-8 font-serif text-lg font-bold">Évolutions de position relevées</h3><ul className="mt-2 space-y-3">{c.evolutions.map((e) => <li key={e.topic} className="text-sm"><p className="font-medium">{e.topic}</p><p className="text-ink-2">{e.beforeDate} : {e.before}</p><p className="text-ink-2">{frDate(e.afterDate)} : {e.after}</p><div className="mt-1"><Cites ids={e.sources} label={null} /></div></li>)}</ul></>}
      {checks.length > 0 && <><h3 className="mt-8 font-serif text-lg font-bold">Affirmations recoupées ({checks.length})</h3><ul className="mt-2 space-y-2">{checks.map((f) => <li key={f.id} className="text-sm"><button type="button" className="text-left hover:underline underline-offset-4" onClick={() => jump("verifications", { kind: "verification", id: f.id })}>{f.claim}</button> <span className="tag ml-1">{store.factChecks.verdicts[f.verdict]}</span></li>)}</ul></>}
      {c.record.length > 0 && <><h3 className="mt-8 font-serif text-lg font-bold">Bilan et fonctions exercées</h3><ul className="mt-2 space-y-2">{c.record.map((r) => <li key={r.text} className="text-sm text-ink-2">{r.text}<div className="mt-1"><Cites ids={r.sources} label={null} /></div></li>)}</ul></>}
      {events.length > 0 && <><h3 className="mt-8 font-serif text-lg font-bold">Dans la chronologie</h3><ul className="mt-2 space-y-2">{events.map((e) => <li key={e.id} className="grid grid-cols-[5.5rem_1fr] gap-2 text-sm"><time className="num text-muted" dateTime={e.date}>{frDate(e.date, true)}</time><span>{e.text}</span></li>)}</ul></>}
      {c.openQuestions.length > 0 && <><h3 className="mt-8 font-serif text-lg font-bold">Ce que l'on ne sait pas encore</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-2">{c.openQuestions.map((q) => <li key={q}>{q}</li>)}</ul></>}
      <div className="mt-6"><Note>Non documentés dans cette version : votes passés au Parlement, déclarations d'intérêts et de patrimoine, financement de la campagne.</Note></div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4"><Cites ids={c.sources} showId /><Verified date={c.verified} /></div>
    </Drawer>
  );
}

export function Candidates() {
  const { store, openCandidate } = useApp();
  const [status, setStatus] = useState("en_lice");
  const [coverage, setCoverage] = useState("toutes");
  const [query, setQuery] = useState("");
  const grid = useRef<HTMLDivElement>(null);
  const capture = useFlip(grid);
  const list = filterCandidates(store.candidates, { status, coverage, query });
  return (
    <Section id="candidats" title="Les candidats" lead={<p>{store.candidates.length} candidatures recensées, classées par ordre alphabétique. Aucune n'est encore validée par le Conseil constitutionnel : la liste officielle sera publiée en mars 2027.</p>}>
      <div className="no-print mb-5 grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
        <label className="relative block">
          <span className="sr-only">Chercher un candidat ou un parti</span>
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input className="input pl-9" type="search" placeholder="Chercher un nom ou un parti" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <Segmented label="Niveau de documentation" value={coverage} onChange={(v) => { capture(); setCoverage(v); }} options={[{ value: "toutes", label: "Toutes les fiches" }, { value: "detaillee", label: "Fiches détaillées" }]} />
      </div>
      <div className="no-print mb-5"><Segmented label="Statut de la candidature" value={status} onChange={(v) => { capture(); setStatus(v); }} options={[{ value: "en_lice", label: "Déclarées et investies" }, { value: "potentielle", label: "Potentielles" }, { value: "retiree", label: "Retirées" }, { value: "tous", label: "Toutes" }]} /></div>
      <p className="mb-3 text-sm text-muted" aria-live="polite">{list.length} candidature{list.length > 1 ? "s" : ""} affichée{list.length > 1 ? "s" : ""}.</p>
      <div ref={grid}>{list.length === 0 ? <Empty>Aucune candidature ne correspond à ces critères.</Empty> : (
        <ul className="grid overflow-hidden rounded-md border-l border-t border-line sm:grid-cols-2 xl:grid-cols-3">
          {list.map((c) => (
            <li key={c.id} data-flip={c.id} className="border-b border-r border-line bg-surface">
              <button type="button" onClick={() => openCandidate(c.id)} className="flex h-full w-full items-start gap-3 p-4 text-left transition-colors hover:bg-surface-2">
                <Avatar c={c} lazy />
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-lg font-bold leading-snug">{c.name}</span>
                  <span className="block truncate text-sm text-muted">{c.party ?? "Sans parti indiqué"}</span>
                  <span className="mt-2 flex flex-wrap gap-1.5"><StatusBadge status={c.status} /><span className="tag">{c.coverage === "detaillee" ? PROGRAMME_LABEL[c.programme.status] : "Fiche essentielle"}</span></span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}</div>
      <p className="mt-4 text-xs text-muted">Les fiches détaillées concernent les huit candidats dont des éléments de programme ont pu être lus à la source. Ce choix tient à la disponibilité des documents au 14 décembre 2026, pas à un jugement sur les candidatures.</p>
    </Section>
  );
}
