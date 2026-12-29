import { useEffect, useState } from "react";
import { BookmarkButton, Cites, Field, KeyPoints, Note, Section, Verified } from "@/components/ui";
import { ProposalWall } from "@/graphics/ProposalWall";
import { useApp } from "@/state/app";
import { MARKER_LABEL, TYPE_LABEL } from "@/lib/format";
import { setStance, STANCE_LABEL, type Stance } from "@/lib/notebook";
import type { Proposal } from "@/types/schemas";

export function StanceButtons({ p }: { p: Proposal }) {
  const { nb, updateNb } = useApp();
  return (
    <div className="no-print flex flex-wrap items-center gap-1.5" role="group" aria-label="Votre avis, conservé dans votre navigateur uniquement">
      <span className="label mr-1">Votre avis (privé)</span>
      {(Object.keys(STANCE_LABEL) as Stance[]).map((s) => <button key={s} type="button" className="btn btn-sm" aria-pressed={nb.stances[p.id] === s} onClick={() => updateNb((n) => setStance(n, p.id, s, p.title))}>{STANCE_LABEL[s]}</button>)}
    </div>
  );
}

export function ProposalCard({ p, index }: { p: Proposal; index?: number }) {
  const { store, openSource: _o } = useApp();
  void _o;
  return (
    <article id={`prop-${p.id}`} className="card scroll-mt-24 p-5 md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="eyebrow">{index != null ? `${index + 1} · ` : ""}{store.themeLabel(p.theme)} · {TYPE_LABEL[p.type] ?? p.type} · {p.id}</p>
          <h3 className="mt-1 font-serif text-2xl font-bold leading-snug">{p.title}</h3>
        </div>
        <BookmarkButton kind="proposition" id={p.id} label={p.title} />
      </div>
      <p className="prose-fr mt-3">{p.short}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">{p.markers.map((m) => <span key={m} className="tag tag-warn">{MARKER_LABEL[m]}</span>)}</div>
      <dl className="mt-6 grid gap-x-8 gap-y-5 md:grid-cols-2">
        <Field label="Ce qui est proposé">{p.what}</Field>
        <Field label="Le problème visé, selon le candidat">{p.problem}</Field>
        <Field label="Comment cela fonctionnerait">{p.how}</Field>
        <Field label="Qui est concerné">{p.who}</Field>
        <Field label="Ce qu'il faut pour l'appliquer"><span className="block border-l-2 border-ink pl-3 text-ink">{p.requires}</span></Field>
        <Field label="Coût et financement annoncés"><span className="block border-l-2 border-ink pl-3 text-ink">{p.cost}</span></Field>
        <Field label="Ce que l'on ne sait pas">{p.unknown.length ? <ul className="list-disc space-y-1 pl-5">{p.unknown.map((u) => <li key={u}>{u}</li>)}</ul> : "Rien de particulier relevé."}</Field>
        <Field label="Sources"><Cites ids={p.sources} showId label={null} /></Field>
      </dl>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4"><StanceButtons p={p} /><Verified date={p.verified} /></div>
    </article>
  );
}

export function Flagship() {
  const { store, focus } = useApp();
  const withProps = store.detailed.filter((c) => store.proposals.some((p) => p.candidate === c.id));
  const [cand, setCand] = useState(withProps[0]?.id ?? "");
  useEffect(() => {
    if (focus?.kind !== "proposition") return;
    const p = store.proposal(focus.id);
    if (p) { setCand(p.candidate); setTimeout(() => document.getElementById(`prop-${p.id}`)?.scrollIntoView({ block: "start" }), 80); }
  }, [focus, store]);
  const props = store.proposals.filter((p) => p.candidate === cand && p.flagship);
  const c = store.candidate(cand);
  return (
    <Section id="propositions" title="Les cinq propositions phares" lead={<p>Pour chaque candidat documenté, jusqu'à cinq mesures centrales, décrites avec les mêmes huit rubriques. Quand moins de cinq mesures sont documentées, la liste s'arrête là.</p>}>
      <KeyPoints items={[
        { figure: store.proposals.length, text: "mesures décrites avec les mêmes huit rubriques." },
        { figure: withProps.length, text: "candidats ont au moins une proposition documentée." },
        { figure: store.active.length - withProps.length, text: "candidatures sans proposition documentée à ce jour." },
      ]} />
      <ProposalWall />
      <h3 className="mb-3 font-serif text-xl font-bold">Les fiches complètes</h3>
      <div className="no-print flex flex-wrap gap-1.5" role="tablist" aria-label="Choisir un candidat">
        {withProps.map((x) => <button key={x.id} role="tab" aria-selected={cand === x.id} aria-pressed={cand === x.id} type="button" className="btn btn-sm" onClick={() => setCand(x.id)}>{x.name}</button>)}
      </div>
      {c && <p className="mt-4 text-sm text-muted">{c.name} : {props.length} proposition{props.length > 1 ? "s" : ""} documentée{props.length > 1 ? "s" : ""}{props.length < 5 ? `. ${c.programme.note ?? ""}` : "."}</p>}
      <div className="mt-4 space-y-5">{props.map((p, i) => <ProposalCard key={p.id} p={p} index={i} />)}</div>
      <div className="mt-6"><Note><strong>Comment ces mesures ont été retenues.</strong> Ce sont celles que le candidat met lui-même en avant (titre de chapitre, page d'accueil, discours de présentation) ou que la presse spécialisée consultée désigne comme centrales. Le choix reste une lecture éditoriale : il ne mesure ni l'importance réelle ni la qualité d'une mesure. Pour les {store.active.length - withProps.length} autres candidatures recensées, aucune proposition n'est documentée à ce jour.</Note></div>
    </Section>
  );
}
