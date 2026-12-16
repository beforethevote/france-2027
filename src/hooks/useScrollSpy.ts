import { useEffect, useState } from "react";

/** Renvoie l'identifiant de la dernière section affichée dont le titre a passé le haut de l'écran. */
export function useScrollSpy(ids: string[], key: string): string {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const shown = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e && e.offsetParent !== null);
      if (!shown.length) return;
      const passed = shown.filter((e) => e.getBoundingClientRect().top <= window.innerHeight * 0.3);
      setActive((passed.at(-1) ?? shown[0]).id);
    };
    const on = () => { raf ||= requestAnimationFrame(read); };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [ids.join("|"), key]); // eslint-disable-line react-hooks/exhaustive-deps
  return active;
}
