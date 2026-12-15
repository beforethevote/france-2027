import { useEffect, useState } from "react";

export type ThemeChoice = "auto" | "light" | "dark";
const KEY = "france2027.theme";

export function useTheme() {
  const [choice, setChoice] = useState<ThemeChoice>(() => {
    try { const v = window.localStorage.getItem(KEY); return v === "light" || v === "dark" ? v : "auto"; } catch { return "auto"; }
  });
  useEffect(() => {
    const root = document.documentElement;
    if (choice === "auto") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", choice);
    try { if (choice === "auto") window.localStorage.removeItem(KEY); else window.localStorage.setItem(KEY, choice); } catch { /* préférence non conservée */ }
  }, [choice]);
  return { choice, setChoice };
}
