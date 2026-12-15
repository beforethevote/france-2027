import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { useApp } from "@/state/app";
import { searchAll, type Hit } from "@/lib/filters";

const KIND: Record<Hit["kind"], string> = { candidat: "Candidat", proposition: "Proposition", question: "Question", indicateur: "Indicateur", source: "Source", verification: "Vérification" };

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { store, go, openCandidate, openSource } = useApp();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const hits = useMemo(() => searchAll(store, q), [store, q]);
  useEffect(() => { if (open) { setQ(""); setActive(0); setTimeout(() => input.current?.focus(), 20); } }, [open]);
  useEffect(() => { setActive(0); }, [q]);
  if (!open) return null;
  const choose = (h: Hit) => {
    onClose();
    setTimeout(() => { if (h.kind === "candidat") openCandidate(h.id); else if (h.kind === "source") openSource(h.id); else go(h.anchor, { kind: h.kind, id: h.id }); }, 40);
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, hits.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter" && hits[active]) { e.preventDefault(); choose(hits[active]); }
  };
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center p-3 pt-[8vh]" role="dialog" aria-modal="true" aria-label="Recherche">
      <button type="button" aria-label="Fermer la recherche" tabIndex={-1} className="absolute inset-0 cursor-default bg-black/40" onClick={onClose} />
      <div className="relative w-full max-w-2xl overflow-hidden rounded-lg border border-linestrong bg-paper shadow-[var(--shadow)]" onKeyDown={onKey}>
        <label className="flex items-center gap-3 border-b border-line px-4">
          <Search size={18} className="text-muted" aria-hidden="true" /><span className="sr-only">Rechercher dans tout le site</span>
          <input ref={input} autoFocus style={{ outline: "none" }} className="h-14 w-full bg-transparent text-lg outline-none placeholder:text-muted" placeholder="Un candidat, un thème, un chiffre, une source" value={q} onChange={(e) => setQ(e.target.value)} role="combobox" aria-expanded={hits.length > 0} aria-controls="resultats-recherche" aria-activedescendant={hits[active] ? `hit-${active}` : undefined} />
          <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-xs text-muted sm:block">Échap</kbd>
        </label>
        <ul id="resultats-recherche" role="listbox" className="max-h-[60vh] overflow-y-auto">
          {q.trim().length < 2 ? <li className="p-5 text-sm text-muted">Saisissez au moins deux lettres. La recherche porte sur les candidats, les propositions, les questions, les indicateurs, les vérifications et les sources.</li>
            : hits.length === 0 ? <li className="p-5 text-sm text-muted">Aucun résultat pour « {q} ». Le site ne couvre que ce qui a pu être documenté.</li>
            : hits.map((h, i) => (
              <li key={h.kind + h.id} id={`hit-${i}`} role="option" aria-selected={i === active}>
                <button type="button" onClick={() => choose(h)} onMouseEnter={() => setActive(i)} className={`grid w-full grid-cols-[6.5rem_1fr] gap-3 px-4 py-2.5 text-left ${i === active ? "bg-accentsoft" : ""}`}>
                  <span className="eyebrow pt-1">{KIND[h.kind]}</span>
                  <span className="min-w-0"><span className="block truncate text-sm font-medium">{h.title}</span><span className="block truncate text-xs text-muted">{h.sub}</span></span>
                </button>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
