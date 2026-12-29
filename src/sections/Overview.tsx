import { ArrowRight, CalendarDays } from "lucide-react";
import { Cites, KeyLine, Section, CandidateName } from "@/components/ui";
import { useApp } from "@/state/app";
import { daysUntil, frDate, frNumber } from "@/lib/format";

export function Hero() {
  const { store } = useApp();
  const days = daysUntil(store.election.firstRound);
  const n = (s: string) => store.candidates.filter((c) => c.status === s).length;
  const counts = [
    [n("validee"), "validées par le Conseil constitutionnel", "La liste officielle est attendue le 9 mars 2027."],
    [n("declaree") + n("investie"), "déclarées ou investies", `Dont ${n("investie")} investies par un parti.`],
    [n("potentielle"), "potentielles", "Évoquées par la presse, non officialisées."],
    [n("retiree"), "retirées", "Conservées dans le registre, avec leur date."],
  ] as const;
  return (
    <header id="haut" className="pb-10 pt-8 md:pb-14 md:pt-14">
      <p className="kicker">Élection présidentielle française · 11 et 25 avril 2027</p>
      <h1 className="t-display mt-3 max-w-4xl tracking-tight">Comprendre avant de choisir.</h1>
      <p className="prose-fr mt-5">
        France 2027 rassemble ce que l'on sait des candidatures, des programmes et de l'état du pays. Chaque information renvoie à sa source.
        Quand une information manque, c'est écrit. Le site ne note personne et ne recommande aucun vote.
      </p>
      <div className="mt-8 grid gap-px overflow-hidden border-y border-ink bg-line md:grid-cols-[1.1fr_2fr]">
        <div className="bg-surface p-5 md:p-6">
          <p className="label flex items-center gap-1.5"><CalendarDays size={14} aria-hidden="true" /> Premier tour</p>
          <p className="figure mt-2">{days > 0 ? `J−${frNumber(days)}` : "Jour J"}</p>
          <p className="mt-2 text-sm text-ink-2">Dimanche {frDate(store.election.firstRound)}. Second tour le {frDate(store.election.secondRound)}.</p>
          <div className="mt-3"><Cites ids={store.election.datesSources} label={null} /></div>
        </div>
        <dl className="grid grid-cols-2 gap-px bg-line">
          {counts.map(([v, label, note]) => (
            <div key={label} className="bg-surface p-5 md:p-6">
              <dd className="num font-serif text-4xl font-bold leading-none">{v}</dd>
              <dt className="mt-2 text-sm font-medium">candidatures {label}</dt>
              <p className="mt-1 text-xs text-muted">{note}</p>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-4 text-sm text-muted">
        Dernière mise à jour des données : {frDate(store.lastUpdate)} · {store.sources.length} sources consultées · {store.proposals.length} propositions documentées · {store.questions.reduce((a, q) => a + q.positions.length, 0)} positions sourcées.
        Mise à jour chaque vendredi, après relecture des sources ; rien ne change automatiquement. Voir le <a className="link" href="#journal">journal des mises à jour</a>.
      </p>
    </header>
  );
}

export function Overview() {
  const { store } = useApp();
  const today = new Date().toISOString().slice(0, 10);
  const recent = [...store.timeline.events].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const upcoming = store.election.milestones.filter((m) => m.date >= today);
  const next = upcoming.slice(0, 6);
  return (
    <Section id="apercu" title="Vue d'ensemble" lead={<p>Où en est la campagne, ce qui vient ensuite, et comment se déroule le scrutin.</p>}>
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="font-serif text-xl font-bold">Derniers faits marquants</h3>
          <ol className="mt-4 space-y-4">
            {recent.map((e, i) => (
              <li key={e.id} className={i === 0 ? "border-y border-ink py-4" : "grid grid-cols-[5.5rem_1fr] gap-3"}>
                <time dateTime={e.date} className={i === 0 ? "label" : "num pt-0.5 text-sm text-muted"}>{i === 0 ? `Dernier fait · ${frDate(e.date)}` : frDate(e.date, true)}</time>
                <div>
                  <p className={i === 0 ? "t-h3 mt-1" : "text-[0.95rem]"}>{e.text}</p>
                  {e.note && <p className="mt-1 text-xs text-muted">Sources divergentes : {e.note}</p>}
                  <div className="mt-1.5"><Cites ids={e.sources} label={null} /></div>
                </div>
              </li>
            ))}
          </ol>
          <a href="#historique" className="mt-4 inline-flex items-center gap-1 text-sm link">Toute la chronologie <ArrowRight size={14} aria-hidden="true" /></a>
        </div>
        <div>
          <h3 className="font-serif text-xl font-bold">Prochaines échéances</h3>
          <ol className="mt-4 space-y-4">
            {next.map((m, i) => (
              <li key={m.date + m.label} className={i === 0 ? "border-y border-ink py-4" : "grid grid-cols-[5.5rem_1fr] gap-3"}>
                <time dateTime={m.date} className={i === 0 ? "label" : "num pt-0.5 text-sm font-medium text-ink"}>{i === 0 ? `Prochaine échéance · dans ${frNumber(daysUntil(m.date))} jour${daysUntil(m.date) > 1 ? "s" : ""}` : frDate(m.date, true)}</time>
                <div>
                  {i === 0 && <p className="num mt-1 font-serif text-4xl font-extrabold leading-none">{frDate(m.date)}</p>}
                  <p className={i === 0 ? "mt-2 font-medium" : "text-[0.95rem]"}>{m.label}</p>
                  <div className="mt-1.5"><Cites ids={m.sources} label={null} /></div>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-muted">{store.election.datesNote}</p>
        </div>
      </div>
      <h3 className="mt-12 font-serif text-xl font-bold">Comment se déroule l'élection</h3>
      <div className="mt-4 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {store.election.howItWorks.map((h) => (
          <article key={h.title} className="flex flex-col gap-2 bg-surface p-5">
            <h4 className="label">{h.title}</h4>
            {h.key && <KeyLine>{h.key}</KeyLine>}
            <p className="text-sm text-ink-2">{h.text}</p>
            <div className="mt-auto pt-2"><Cites ids={h.sources} label={null} /></div>
          </article>
        ))}
      </div>
      <p className="mt-6 text-sm text-ink-2">
        Candidatures retirées récemment : {store.candidates.filter((c) => c.withdrawn).sort((a, b) => (b.withdrawn ?? "").localeCompare(a.withdrawn ?? "")).slice(0, 3).map((c, i) => <span key={c.id}>{i > 0 && ", "}<CandidateName id={c.id} /> ({frDate(c.withdrawn, true)})</span>)}.
      </p>
    </Section>
  );
}
