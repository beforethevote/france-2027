import type { ReactNode } from "react";

/** Cadre commun des graphiques animés : titre, mode d'emploi, réglages. */
export function Graphic({ title, hint, controls, children }: { title: string; hint: string; controls?: ReactNode; children: ReactNode }) {
  return (
    <div className="no-print mb-10">
      <h3 className="font-serif text-xl font-bold">{title}</h3>
      <p className="mt-1 max-w-[70ch] text-sm text-ink-2">{hint}</p>
      {controls && <div className="mt-3">{controls}</div>}
      {children}
    </div>
  );
}

/** Lecture de l'élément choisi, toujours visible en bas du graphique. */
export function Readout({ children, empty }: { children: ReactNode; empty: string }) {
  return <div aria-live="polite" className="sticky bottom-0 z-10 mt-4 min-h-16 border-y border-ink bg-paper py-3">{children || <p className="text-sm text-muted">{empty}</p>}</div>;
}

export function Group({ n, label, children }: { n: number; label: string; children: ReactNode }) {
  return (
    <div className="mt-4">
      <p data-flip={`g-${label}`} className="text-sm font-semibold"><span className="num mr-1.5 font-serif text-xl font-extrabold">{n}</span>{label}</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}
export const TILE = "block border outline-offset-2 transition-colors";
export const tileState = (on: boolean) => `${TILE} ${on ? "border-edition bg-surface-2 ring-2 ring-edition" : "border-transparent hover:border-ink"}`;
