import { useEffect, useMemo, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useApp } from "@/state/app";
import { CHAPTERS, SECTIONS, sectionCounts } from "@/lib/chapters";

/** Toutes les sections du site, par page, avec ce qu'elles contiennent. */
export function ContentsGrid({ active, onGo }: { active?: string; onGo?: () => void }) {
  const { store } = useApp();
  const counts = useMemo(() => sectionCounts(store), [store]);
  return (
    <div className="columns-1 gap-8 sm:columns-2 xl:columns-3">
      {CHAPTERS.map((c) => (
        <div key={c.id} className="mb-7 break-inside-avoid border-t border-ink pt-2">
          <p className="t-h3">{c.label}</p>
          <ul className="mt-1 divide-y divide-line">
            {c.sections.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={onGo} aria-current={active === id ? "true" : undefined} className="group flex min-h-11 items-center justify-between gap-3 py-1.5">
                  <span><span className="block text-[0.95rem] font-semibold underline-offset-4 group-hover:underline">{label}</span><span className="block text-xs text-muted">{counts[id]}</span></span>
                  <ArrowRight size={15} aria-hidden="true" className="shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-ink motion-reduce:transition-none" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function ContentsDialog({ open, onClose, active, onSearch }: { open: boolean; onClose: () => void; active: string; onSearch: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = ref.current; if (!d) return; if (open && !d.open) { d.showModal(); document.body.style.overflow = "hidden"; } else if (!open && d.open) d.close(); if (!open) document.body.style.overflow = ""; }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="sommaire-titre" className="no-print m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-paper text-ink">
      {open && <div className="mx-auto max-w-[76rem] px-4 pb-12 pt-5 md:px-8">
        <div className="flex items-center justify-between gap-3">
          <h2 id="sommaire-titre" className="t-h2">Sommaire</h2>
          <button type="button" className="btn" onClick={onClose}><X size={16} aria-hidden="true" /> Fermer</button>
        </div>
        <p className="mb-7 mt-2 text-sm text-ink-2">{SECTIONS.length} sections. Pour un nom, un mot ou un chiffre, <button type="button" className="link" onClick={onSearch}>lancez une recherche</button>.</p>
        <ContentsGrid active={active} onGo={onClose} />
      </div>}
    </dialog>
  );
}

/** Bas de page : la page précédente et la page suivante. */
export function ChapterEnd() {
  const { chapter } = useApp();
  const i = CHAPTERS.findIndex((c) => c.id === chapter);
  if (i < 0) return null;
  const prev = CHAPTERS[i - 1], next = CHAPTERS[i + 1];
  return (
    <nav aria-label="Page précédente et page suivante" className="no-print mb-12 grid gap-px border-y border-ink bg-line sm:grid-cols-2">
      {prev ? <a href={`#${prev.sections[0][0]}`} className="flex items-center gap-4 bg-paper py-5 pr-4 hover:bg-surface-2"><ArrowLeft size={20} aria-hidden="true" /><span><span className="label block">Page précédente</span><span className="t-h3">{prev.label}</span></span></a> : <span className="hidden bg-paper sm:block" />}
      {next ? <a href={`#${next.sections[0][0]}`} className="flex items-center justify-end gap-4 bg-paper py-5 pl-4 text-right hover:bg-surface-2"><span><span className="label block">Page suivante</span><span className="t-h3">{next.label}</span></span><ArrowRight size={20} aria-hidden="true" /></a> : <span className="hidden bg-paper sm:block" />}
    </nav>
  );
}
