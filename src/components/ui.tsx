import { useEffect, useRef, type ReactNode } from "react";
import { Bookmark, BookmarkCheck, X } from "lucide-react";
import { useApp } from "@/state/app";
import { frDate, initials, NO_POSITION, STATUS_LABEL, STATUS_SHORT } from "@/lib/format";
import { isBookmarked, toggleBookmark, type Bookmark as Bm } from "@/lib/notebook";
import { sectionOf } from "@/lib/chapters";
import { PORTRAITS } from "@/lib/portraits";
import type { Candidate, Status } from "@/types/schemas";

export function Section({ id, title, lead, children, aside }: { id: string; title: string; lead?: ReactNode; children: ReactNode; aside?: ReactNode }) {
  const { chapter } = useApp();
  const page = sectionOf(id)?.chapter;
  return (
    <section id={id} hidden={chapter !== "tout" && chapter !== page?.id} aria-labelledby={`${id}-titre`} className="rule-double scroll-mt-6 py-10 lg:scroll-mt-0 md:py-14">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          {page && page.sections.length > 1 && <p className="kicker">{page.label}</p>}
          <h2 id={`${id}-titre`} className="t-h2 mt-1">
            <a href={`#${id}`} className="decoration-line-strong decoration-1 underline-offset-4 hover:underline">{title}</a>
          </h2>
          {lead && <div className="prose-fr mt-3">{lead}</div>}
        </div>
        {aside && <div className="no-print flex flex-wrap gap-2">{aside}</div>}
      </header>
      {children}
    </section>
  );
}

/** Citation cliquable : ouvre la fiche de la source. */
export function Cite({ id, showId = false }: { id: string; showId?: boolean }) {
  const { store, openSource } = useApp();
  const s = store.source(id);
  if (!s) return <span className="cite">Source introuvable ({id})</span>;
  return (
    <button type="button" className="cite" onClick={() => openSource(id)} title={`${s.title} — ${id}`} aria-label={`Source : ${s.organisation}, ${s.title} (${id})`}>
      <span className="truncate">{s.organisation.split(" (")[0].split(",")[0]}</span>
      {showId && <span className="id">{id}</span>}
    </button>
  );
}
export function Cites({ ids, showId, label = "Sources" }: { ids: string[]; showId?: boolean; label?: string | null }) {
  if (!ids.length) return <p className="text-xs text-muted">Aucune source associée.</p>;
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {label && <span className="label mr-0.5">{label}</span>}
      {ids.map((id) => <Cite key={id} id={id} showId={showId} />)}
    </div>
  );
}

export function StatusBadge({ status, long = false }: { status: Status; long?: boolean }) {
  const cls = status === "retiree" ? "tag line-through decoration-1" : status === "potentielle" ? "tag border border-dashed border-line-strong bg-transparent" : "tag tag-accent";
  return <span className={cls} title={STATUS_LABEL[status]}>{long ? STATUS_LABEL[status] : STATUS_SHORT[status]}</span>;
}

/** Portrait « hors cadre » : même cadre et même taille pour tous. Sans photographie libre, initiales sur la hachure. */
export function Avatar({ c, size = 88, lazy = false }: { c: Candidate; size?: number; lazy?: boolean }) {
  const src = c.portrait ? PORTRAITS[c.id] : undefined;
  if (!src) return (
    <span aria-hidden="true" className="hatch inline-flex shrink-0 items-center justify-center border border-line" style={{ width: size, height: size }}>
      <span className="px-1.5 font-serif font-extrabold leading-tight text-ink" style={{ fontSize: size * 0.22 }}>{initials(c.name)}</span>
    </span>
  );
  return <span aria-hidden="true" className="portrait" style={{ width: size, height: size }}><img src={src} alt="" width={size} height={size} loading={lazy ? "lazy" : undefined} decoding="async" /></span>;
}

/** Crédit obligatoire du portrait : auteur, année, licence, page d'origine. */
export function PortraitCredit({ c }: { c: Candidate }) {
  const p = c.portrait;
  if (!p) return <>Aucune photographie sous licence libre trouvée à ce jour.</>;
  return (
    <>{p.author}{p.year && !p.author.includes(String(p.year)) ? `, ${p.year}` : ""}, {p.licenceUrl ? <a className="link" href={p.licenceUrl} target="_blank" rel="noopener noreferrer">{p.licence}</a> : p.licence}, via <a className="link" href={p.source} target="_blank" rel="noopener noreferrer">Wikimedia Commons</a></>
  );
}

export function CandidateName({ id, withParty = false }: { id: string; withParty?: boolean }) {
  const { store, openCandidate } = useApp();
  const c = store.candidate(id);
  if (!c) return <span>{id}</span>;
  return (
    <button type="button" onClick={() => openCandidate(id)} className="link text-left font-semibold">
      {c.name}{withParty && c.party ? <span className="font-normal text-muted"> · {c.party}</span> : null}
    </button>
  );
}

/** « L'essentiel » : les deux à quatre points à retenir d'une partie, calculés à partir des données. */
export function KeyPoints({ items }: { items: { figure: ReactNode; text: ReactNode }[] }) {
  return (
    <div className="mb-8">
      <p className="label">L'essentiel</p>
      <dl className={`mt-2 grid grid-cols-2 gap-px overflow-hidden border-y border-ink bg-line ${items.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        {items.map((k, i) => (
          <div key={i} className="flex flex-col-reverse justify-end bg-surface p-4 md:p-5">
            <dt className="mt-2 text-sm text-ink-2">{k.text}</dt>
            <dd className="num font-serif text-3xl font-extrabold leading-none md:text-4xl">{k.figure}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Le fait à retenir d'un bloc de texte, sorti du paragraphe et placé au-dessus. */
export function KeyLine({ children }: { children: ReactNode }) {
  return <p className="num font-serif text-2xl font-extrabold leading-tight">{children}</p>;
}

/** Une limite ou une condition : filet d'encre à gauche, pour qu'elle ne se perde pas dans le texte. */
export function Limit({ label = "Limite", children }: { label?: string; children: ReactNode }) {
  return <p className="border-l-2 border-ink pl-3 text-sm text-ink"><span className="font-bold">{label}. </span>{children}</p>;
}

export function Verified({ date }: { date: string }) {
  return <span className="text-xs text-muted">Vérifié le {frDate(date)}</span>;
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="border border-dashed border-line-strong p-6 text-sm text-muted">{children}</div>;
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="label">{label}</dt>
      <dd className="mt-1 text-[0.95rem] text-ink-2">{children}</dd>
    </div>
  );
}

export function Segmented<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: { value: T; label: string }[]; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex flex-wrap gap-1">
      {options.map((o) => (
        <button key={o.value} type="button" className="btn btn-sm" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>{o.label}</button>
      ))}
    </div>
  );
}

export function Select({ value, onChange, options, label }: { value: string; onChange: (v: string) => void; options: { value: string; label: string }[]; label: string }) {
  return (
    <label className="flex min-w-0 flex-col gap-1">
      <span className="label">{label}</span>
      <select className="input" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}

export function BookmarkButton({ kind, id, label }: { kind: Bm["kind"]; id: string; label: string }) {
  const { nb, updateNb, toast } = useApp();
  const on = isBookmarked(nb, kind, id);
  return (
    <button type="button" className="btn btn-sm no-print" aria-pressed={on} onClick={() => { updateNb((n) => toggleBookmark(n, kind, id, label)); toast(on ? "Retiré du carnet." : "Ajouté à votre carnet."); }}>
      {on ? <BookmarkCheck size={15} aria-hidden="true" /> : <Bookmark size={15} aria-hidden="true" />}
      {on ? "Dans le carnet" : "Garder"}
    </button>
  );
}

/** Panneau latéral (bureau) ou feuille basse (mobile). Échap ferme, le focus revient au déclencheur. */
export function Drawer({ open, onClose, title, eyebrow, children, wide = false }: { open: boolean; onClose: () => void; title: string; eyebrow?: string; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopPropagation(); onClose(); } };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = overflow; previous?.focus?.(); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end md:items-stretch" role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" aria-label="Fermer" className="absolute inset-0 cursor-default bg-scrim/40" onClick={onClose} tabIndex={-1} />
      <div ref={ref} tabIndex={-1} className={`relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-xl border border-line bg-paper outline-none md:max-h-none md:rounded-none md:border-y-0 md:border-r-0 ${wide ? "md:max-w-3xl" : "md:max-w-xl"}`}>
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 md:px-7">
          <div className="min-w-0">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 className="mt-0.5 font-serif text-xl font-bold leading-snug md:text-2xl">{title}</h2>
          </div>
          <button type="button" className="btn btn-sm btn-ghost shrink-0" onClick={onClose} aria-label="Fermer le panneau"><X size={18} aria-hidden="true" /></button>
        </div>
        <div className="overflow-y-auto px-5 py-5 md:px-7">{children}</div>
      </div>
    </div>
  );
}

export function Note({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "warn" }) {
  return <div className={`border-l-2 px-4 py-3 text-sm ${tone === "warn" ? "border-warn bg-warn-soft text-ink" : "border-line-strong bg-surface-2 text-ink-2"}`}>{children}</div>;
}

/** « Aucune position documentée à ce jour. » sur la hachure : la seule façon de montrer un manque (D-14). */
export function NoPosition({ className = "" }: { className?: string }) {
  return <p className={`hatch px-2 py-1.5 text-sm ${className}`}><span className="px-1.5 py-0.5 font-semibold text-ink-2">{NO_POSITION}</span></p>;
}
