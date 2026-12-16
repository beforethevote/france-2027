import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
export function useReducedMotion(): boolean {
  const [on, setOn] = useState(() => window.matchMedia(QUERY).matches);
  useEffect(() => { const m = window.matchMedia(QUERY); const f = () => setOn(m.matches); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);
  return on;
}

/** Déplacement animé des éléments [data-flip] d'un conteneur. Appeler la fonction rendue juste avant le changement d'état. */
export function useFlip(ref: RefObject<HTMLElement | null>) {
  const before = useRef<Map<string, DOMRect> | null>(null);
  const items = () => [...(ref.current?.querySelectorAll<HTMLElement>("[data-flip]") ?? [])];
  useLayoutEffect(() => {
    const old = before.current;
    if (!old) return;
    before.current = null;
    items().forEach((el) => el.getAnimations().forEach((a) => a.id === "flip" && a.cancel()));
    const css = getComputedStyle(document.documentElement);
    const easing = css.getPropertyValue("--motion-ease-story").trim() || "ease-out";
    const duration = (parseFloat(css.getPropertyValue("--motion-story")) || 1000) * (css.getPropertyValue("--motion-story").includes("ms") ? 0.7 : 700);
    const moves = items().map((el) => [el, old.get(el.dataset.flip!), el.getBoundingClientRect()] as const);
    for (const [el, a, b] of moves) {
      if (!b.width) continue;
      if (!a) { el.animate([{ opacity: 0 }, { opacity: 1 }], { id: "flip", duration: duration / 2, easing }); continue; }
      const dx = a.left - b.left, dy = a.top - b.top;
      if (Math.abs(dx) + Math.abs(dy) > 1) el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { id: "flip", duration, easing });
    }
  });
  return useCallback(() => {
    if (window.matchMedia(QUERY).matches) return;
    before.current = new Map(items().map((el) => [el.dataset.flip!, el.getBoundingClientRect()]));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}

/** Avancement (0 à 1) d'un bloc haut dont le contenu reste fixé à l'écran. */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, top: number): number {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const r = ref.current?.getBoundingClientRect();
      if (!r || !r.height) return;
      setP(Math.min(1, Math.max(0, (top - r.top) / Math.max(1, r.height - (window.innerHeight - top)))));
    };
    const on = () => { raf ||= requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [ref, top]);
  return p;
}

/** Vrai dès que l'élément est entré à l'écran. */
export function useSeen(ref: RefObject<Element | null>): boolean {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const o = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setSeen(true); o.disconnect(); } }, { rootMargin: "0px 0px -15% 0px" });
    o.observe(ref.current);
    return () => o.disconnect();
  }, [ref]);
  return seen;
}

/** Hauteur de l'en-tête fixe : plus grand sur téléphone, où il porte aussi les sections de la page. */
export function useHeaderHeight(): number {
  const [h, setH] = useState(64);
  useEffect(() => {
    const read = () => setH(Math.round(document.querySelector("[data-entete]")?.getBoundingClientRect().height ?? 64));
    read();
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, []);
  return h;
}
