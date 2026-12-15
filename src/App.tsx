import { Lockup, Wordmark } from "@/components/Logo";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Moon, NotebookPen, Search, Sun, SunMoon } from "lucide-react";
import { loadStore } from "@/lib/data";
import { Ctx, type AppCtx, type Focus } from "@/state/app";
import { useNotebook } from "@/hooks/useNotebook";
import { useTheme, type ThemeChoice } from "@/hooks/useTheme";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { SearchDialog } from "@/components/SearchDialog";
import { Hero, Overview } from "@/sections/Overview";
import { Indicators } from "@/sections/Indicators";
import { CandidateDrawer, Candidates } from "@/sections/Candidates";
import { Spectrum } from "@/sections/Spectrum";
import { Flagship } from "@/sections/Flagship";
import { Questions } from "@/sections/Questions";
import { Comparator } from "@/sections/Comparator";
import { Reality } from "@/sections/Reality";
import { Impact } from "@/sections/Impact";
import { Finances } from "@/sections/Finances";
import { FactChecks, History, Powers, Practical } from "@/sections/Records";
import { Polls } from "@/sections/Polls";
import { NotebookSection } from "@/sections/NotebookSection";
import { Registry, SourceDrawer } from "@/sections/Registry";
import { Journal, Method } from "@/sections/About";

const NAV = [
  ["apercu", "A", "Vue d'ensemble"], ["chiffres", "B", "La France en chiffres"], ["candidats", "C", "Les candidats"], ["echiquier", "D", "L'échiquier politique"],
  ["propositions", "E", "Propositions phares"], ["questions", "F", "Les grandes questions"], ["comparateur", "G", "Le comparateur"], ["realite", "H", "Promesses et réalité"],
  ["impact", "I", "Ce que cela changerait"], ["finances", "J", "Finances publiques"], ["verifications", "K", "Affirmations vérifiées"], ["historique", "L", "Chronologie"],
  ["pouvoirs", "M", "Pouvoirs du président"], ["sondages", "N", "Les sondages"], ["carnet", "O", "Mon carnet"], ["pratique", "P", "Informations pratiques"],
  ["sources", "", "Registre des sources"], ["journal", "", "Journal des mises à jour"], ["methode", "", "Méthode et couverture"],
] as const;
const IDS = NAV.map((n) => n[0]);
const THEME_NEXT: Record<ThemeChoice, ThemeChoice> = { auto: "light", light: "dark", dark: "auto" };
const THEME_LABEL: Record<ThemeChoice, string> = { auto: "Thème automatique", light: "Thème clair", dark: "Thème sombre" };

export default function App() {
  const store = useMemo(loadStore, []);
  const { nb, update, persistent } = useNotebook();
  const { choice, setChoice } = useTheme();
  const [sourceId, setSourceId] = useState<string | null>(null);
  const [candId, setCandId] = useState<string | null>(null);
  const [focus, setFocus] = useState<Focus>(null);
  const [searching, setSearching] = useState(false);
  const [compare, setCompare] = useState<string[]>([]);
  const [toastMsg, setToastMsg] = useState("");
  const timer = useRef<number | undefined>(undefined);
  const active = useScrollSpy(IDS as unknown as string[]);

  const toast = useCallback((m: string) => { setToastMsg(m); window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setToastMsg(""), 4000); }, []);
  const go = useCallback((anchor: string, f?: { kind: string; id: string }) => {
    if (f) setFocus((prev) => ({ ...f, n: (prev?.n ?? 0) + 1 }));
    try { window.history.replaceState(null, "", `#${anchor}`); } catch { /* navigation par ancre indisponible */ }
    requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ block: "start" }));
  }, []);
  const openSource = useCallback((id: string) => { setCandId(null); setSourceId(id); }, []);
  const openCandidate = useCallback((id: string) => { setSourceId(null); setCandId(id); }, []);

  // Liens directs : #candidat-<id>, #source-SRC-0001, #comparer.<id>.<id>
  useEffect(() => {
    const read = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (h.startsWith("candidat-") && store.candidate(h.slice(9))) { setCandId(h.slice(9)); document.getElementById("candidats")?.scrollIntoView(); }
      else if (h.startsWith("source-") && store.source(h.slice(7))) { setSourceId(h.slice(7)); document.getElementById("sources")?.scrollIntoView(); }
      else if (h.startsWith("comparer.")) { setCompare(h.split(".").slice(1).filter((id) => store.candidate(id)).slice(0, 5)); document.getElementById("comparateur")?.scrollIntoView(); }
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [store]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      const typing = el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable;
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) { e.preventDefault(); setSearching(true); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const ctx: AppCtx = { store, openSource, openCandidate, go, focus, nb, updateNb: update, persistent, toast, compare, setCompare };
  const ThemeIcon = choice === "auto" ? SunMoon : choice === "light" ? Sun : Moon;
  const saved = nb.bookmarks.length + Object.keys(nb.stances).length + nb.openQuestions.length;

  return (
    <Ctx.Provider value={ctx}>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-ink">Aller au contenu</a>
      <div className="no-print sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-[92rem] items-center gap-3 px-4 py-2.5 md:px-8">
          <a href="#haut" className="flex items-center gap-3 leading-none" aria-label="France 2027, retour en haut"><Wordmark className="h-6 w-[7.1rem] md:h-7 md:w-[8.3rem]" /><span className="hidden text-xs font-semibold text-muted md:inline">Comprendre avant de choisir</span></a>
          <button type="button" onClick={() => setSearching(true)} className="btn ml-auto min-w-0 justify-start text-muted md:w-72" aria-label="Rechercher dans tout le site">
            <Search size={16} aria-hidden="true" /><span className="hidden truncate sm:inline">Rechercher</span><kbd className="ml-auto hidden border border-line px-1.5 font-mono text-[0.68rem] md:inline">/</kbd>
          </button>
          <a href="#carnet" className="btn" aria-label={`Mon carnet, ${saved} élément${saved > 1 ? "s" : ""}`}><NotebookPen size={16} aria-hidden="true" /><span className="hidden sm:inline">Carnet</span>{saved > 0 && <span className="num rounded-full bg-accent px-1.5 text-xs text-accent-ink">{saved}</span>}</a>
          <button type="button" className="btn" onClick={() => setChoice(THEME_NEXT[choice])} aria-label={`${THEME_LABEL[choice]}. Changer de thème.`} title={THEME_LABEL[choice]}><ThemeIcon size={16} aria-hidden="true" /></button>
        </div>
        <nav aria-label="Sections (défilement horizontal)" className="border-t border-line lg:hidden">
          <ul className="flex gap-1 overflow-x-auto px-3 py-1.5 [scrollbar-width:none]">
            {NAV.map(([id, l, label]) => <li key={id}><a href={`#${id}`} aria-current={active === id ? "true" : undefined} className={`block whitespace-nowrap px-2.5 py-1.5 text-sm ${active === id ? "bg-accent-soft font-medium text-accent" : "text-ink-2"}`}>{l && <span className="num mr-1 text-xs font-semibold text-muted">{l}</span>}{label}</a></li>)}
          </ul>
        </nav>
      </div>

      <div className="mx-auto grid max-w-[92rem] gap-10 px-4 md:px-8 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <nav aria-label="Sections" className="no-print sticky top-16 hidden h-[calc(100dvh-4.5rem)] overflow-y-auto py-8 lg:block">
          <ul className="space-y-0.5 border-l border-line">
            {NAV.map(([id, l, label], i) => (
              <li key={id} className={i === 16 ? "mt-4 pt-0" : ""}>
                <a href={`#${id}`} aria-current={active === id ? "true" : undefined} className={`-ml-px flex gap-2 border-l-2 py-1 pl-3 text-sm leading-snug ${active === id ? "border-accent font-semibold text-ink" : "border-transparent text-ink-2 hover:text-ink"}`}>
                  <span className="num w-3 shrink-0 text-xs font-semibold leading-5 text-muted">{l}</span>{label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <main id="contenu" className="min-w-0 pb-16">
          <Hero />
          <Overview /><Indicators /><Candidates /><Spectrum /><Flagship /><Questions /><Comparator /><Reality /><Impact /><Finances />
          <FactChecks /><History /><Powers /><Polls /><NotebookSection /><Practical /><Registry /><Journal /><Method />
          <footer className="rule-double pt-10">
            <Lockup className="w-full max-w-3xl" />
            <p className="t-h2 mt-10">Comprendre. Comparer. Vérifier. Choisir.</p>
            <p className="mt-4 max-w-2xl text-sm text-muted">France 2027 est un observatoire indépendant, sans lien avec un parti, un candidat ou une institution. Il ne donne aucune consigne de vote. Données vérifiées le {store.lastUpdate.split("-").reverse().join("/")} ; elles sont mises à jour chaque vendredi, après relecture, jamais automatiquement. Code et données ouverts : <a className="link" href="https://github.com/beforethevote/france-2027">github.com/beforethevote/france-2027</a>.</p>
            <p className="mt-2 text-sm text-muted">Pour imprimer cette page ou l'enregistrer en PDF, utilisez la fonction d'impression de votre navigateur (Ctrl + P ou ⌘ + P) : la mise en page s'adapte.</p>
          </footer>
        </main>
      </div>

      <SourceDrawer id={sourceId} onClose={() => setSourceId(null)} />
      <CandidateDrawer id={candId} onClose={() => setCandId(null)} />
      <SearchDialog open={searching} onClose={() => setSearching(false)} />
      <div aria-live="polite" role="status" className="no-print pointer-events-none fixed inset-x-0 bottom-4 z-[80] flex justify-center px-4">
        {toastMsg && <p className="bg-ink px-4 py-2.5 text-sm text-paper">{toastMsg}</p>}
      </div>
    </Ctx.Provider>
  );
}
