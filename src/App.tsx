import { Lockup, Wordmark } from "@/components/Logo";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { List, Moon, NotebookPen, Search, Sun, SunMoon } from "lucide-react";
import { loadStore } from "@/lib/data";
import { Ctx, type AppCtx, type Focus } from "@/state/app";
import { useNotebook } from "@/hooks/useNotebook";
import { useTheme, type ThemeChoice } from "@/hooks/useTheme";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { SearchDialog } from "@/components/SearchDialog";
import { ChapterEnd, ContentsDialog, ContentsGrid } from "@/components/Contents";
import { CHAPTERS, SECTIONS, sectionOf, type ChapterId } from "@/lib/chapters";
import { Calendar } from "@/graphics/Calendar";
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
import { ConsentBanner, useConsent } from "@/components/Consent";

const IDS = SECTIONS.map((s) => s.id);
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
  const [chapter, setChapter] = useState<ChapterId>("accueil");
  const [contents, setContents] = useState(false);
  const chapterRef = useRef<ChapterId>("accueil");
  const active = useScrollSpy(IDS, chapter);
  const page = useMemo(() => {
    const c = CHAPTERS.find((x) => x.id === chapter);
    return { title: c ? c.label : "Tout le site", path: chapter === "accueil" ? "" : `#${c ? c.sections[0][0] : "tout"}` };
  }, [chapter]);
  const consent = useConsent(page);

  const toast = useCallback((m: string) => { setToastMsg(m); window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setToastMsg(""), 4000); }, []);
  /** Affiche la page qui contient une ancre, puis place l'ancre en haut de l'écran. */
  const reveal = useCallback((anchor: string) => {
    const s = sectionOf(anchor);
    const next: ChapterId = s ? s.chapter.id : anchor === "haut" || anchor === "" ? "accueil" : chapterRef.current;
    const same = chapterRef.current === "tout" || chapterRef.current === next;
    if (!same) { chapterRef.current = next; setChapter(next); }
    const first = !s || s.id === s.chapter.sections[0][0];
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (chapterRef.current !== "tout" && first && (s ? s.chapter.id !== "accueil" : true)) window.scrollTo({ top: 0, behavior: "instant" });
      else document.getElementById(anchor)?.scrollIntoView({ block: "start", behavior: "instant" });
    }));
  }, []);
  const go = useCallback((anchor: string, f?: { kind: string; id: string }) => {
    try { if (window.location.hash !== `#${anchor}`) window.history.pushState(null, "", `#${anchor}`); } catch { /* navigation par ancre indisponible */ }
    if (!f) return reveal(anchor);
    const s = sectionOf(anchor);
    if (s && chapterRef.current !== "tout" && chapterRef.current !== s.chapter.id) { chapterRef.current = s.chapter.id; setChapter(s.chapter.id); }
    setFocus((prev) => ({ ...f, n: (prev?.n ?? 0) + 1 }));
  }, [reveal]);
  const openSource = useCallback((id: string) => { setCandId(null); setSourceId(id); }, []);
  const openCandidate = useCallback((id: string) => { setSourceId(null); setCandId(id); }, []);

  // Liens directs : #candidat-<id>, #source-SRC-0001, #comparer.<id>.<id>
  useEffect(() => {
    const read = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (h.startsWith("candidat-") && store.candidate(h.slice(9))) { setCandId(h.slice(9)); reveal("candidats"); }
      else if (h.startsWith("source-") && store.source(h.slice(7))) { setSourceId(h.slice(7)); reveal("sources"); }
      else if (h.startsWith("comparer.")) { setCompare(h.split(".").slice(1).filter((id) => store.candidate(id)).slice(0, 5)); reveal("comparateur"); }
      else if (h === "" || h === "haut" || sectionOf(h)) reveal(h);
    };
    read();
    // Les liens internes passent par « go » : la page visée doit être affichée avant de défiler.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const h = (e.target as Element).closest?.('a[href^="#"]')?.getAttribute("href")?.slice(1);
      if (h && (h === "haut" || sectionOf(h))) { e.preventDefault(); go(h); }
    };
    window.addEventListener("popstate", read);
    document.addEventListener("click", onClick);
    return () => { window.removeEventListener("popstate", read); document.removeEventListener("click", onClick); };
  }, [store, go, reveal]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      const typing = el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable;
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) { e.preventDefault(); setSearching(true); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const ctx: AppCtx = { store, openSource, openCandidate, go, focus, nb, updateNb: update, persistent, toast, compare, setCompare, chapter };
  const ThemeIcon = choice === "auto" ? SunMoon : choice === "light" ? Sun : Moon;
  const saved = nb.bookmarks.length + Object.keys(nb.stances).length + nb.openQuestions.length;

  return (
    <Ctx.Provider value={ctx}>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-ink">Aller au contenu</a>
      <div data-entete className="no-print sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-[92rem] items-center gap-2 px-4 sm:gap-3 py-2.5 md:px-8">
          <a href="#haut" className="flex items-center gap-3 leading-none" aria-label="France 2027, retour en haut"><Wordmark className="h-6 w-[7.1rem] md:h-7 md:w-[8.3rem]" /><span className="hidden text-xs font-semibold text-muted md:inline">Comprendre avant de choisir</span></a>
          <button type="button" className="btn ml-auto" onClick={() => setContents(true)} aria-haspopup="dialog"><List size={16} aria-hidden="true" /> Sommaire</button>
          <button type="button" onClick={() => setSearching(true)} className="btn min-w-0 justify-start text-muted md:w-60" aria-label="Rechercher dans tout le site">
            <Search size={16} aria-hidden="true" /><span className="hidden truncate sm:inline">Rechercher</span><kbd className="ml-auto hidden border border-line px-1.5 font-mono text-[0.68rem] md:inline">/</kbd>
          </button>
          <a href="#carnet" className={`btn ${saved ? "" : "max-sm:hidden"}`} aria-label={`Mon carnet, ${saved} élément${saved > 1 ? "s" : ""}`}><NotebookPen size={16} aria-hidden="true" /><span className="hidden sm:inline">Carnet</span>{saved > 0 && <span className="num rounded-full bg-accent px-1.5 text-xs text-accent-ink">{saved}</span>}</a>
          <button type="button" className="btn" onClick={() => setChoice(THEME_NEXT[choice])} aria-label={`${THEME_LABEL[choice]}. Changer de thème.`} title={THEME_LABEL[choice]}><ThemeIcon size={16} aria-hidden="true" /></button>
        </div>
        <nav aria-label="Sections de cette page" className="border-t border-line lg:hidden">
          <ul className="flex gap-1 overflow-x-auto px-3 py-1 [scrollbar-width:none]">
            {SECTIONS.filter((s) => chapter === "tout" || s.chapter.id === chapter).map((s) => <li key={s.id}><a href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined} className={`block whitespace-nowrap px-2.5 py-2 text-sm ${active === s.id ? "font-semibold text-ink underline decoration-2 underline-offset-[6px]" : "text-ink-2"}`}>{s.label}</a></li>)}
          </ul>
        </nav>
      </div>

      <div className="mx-auto grid max-w-[92rem] gap-10 px-4 md:px-8 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <nav aria-label="Sections" className="no-print sticky top-16 hidden h-[calc(100dvh-4.5rem)] overflow-y-auto py-6 lg:block">
          {CHAPTERS.map((c) => (
            <div key={c.id} className="mb-3">
              {c.sections.length > 1 && <p className={`mb-0.5 text-xs font-semibold ${chapter === c.id ? "text-edition" : "text-muted"}`}>{c.label}</p>}
              <ul className="border-l border-line">
                {c.sections.map(([id, label]) => (
                  <li key={id}><a href={`#${id}`} aria-current={active === id ? "true" : undefined} className={`-ml-px block border-l-2 py-[3px] pl-3 text-sm leading-snug ${active === id ? "border-accent font-semibold text-ink" : "border-transparent text-ink-2 hover:text-ink"}`}>{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <main id="contenu" className="min-w-0 pb-16">
          <div hidden={chapter !== "accueil" && chapter !== "tout"}><Hero /><Calendar /><nav aria-label="Tout le contenu du site" className="no-print mb-12"><h2 className="t-h2 mb-5">Tout le contenu</h2><ContentsGrid /></nav></div>
          <Overview /><History /><Indicators /><Candidates /><Polls />
          <Flagship /><Questions /><Comparator /><Spectrum /><Reality /><Impact /><Finances />
          <Powers /><Practical /><FactChecks /><Registry /><Journal /><Method /><NotebookSection />
          <ChapterEnd />
          <footer className="rule-double pt-10">
            <Lockup className="w-full max-w-3xl" />
            <p className="t-h2 mt-10">Comprendre. Comparer. Vérifier. Choisir.</p>
            <p className="mt-4 max-w-2xl text-sm text-muted">France 2027 est un observatoire indépendant, sans lien avec un parti, un candidat ou une institution. Il ne donne aucune consigne de vote. Données vérifiées le {store.lastUpdate.split("-").reverse().join("/")} ; elles sont mises à jour chaque vendredi, après relecture, jamais automatiquement. Code et données ouverts : <a className="link" href="https://github.com/beforethevote/france-2027">github.com/beforethevote/france-2027</a>. Logo, couleurs et règles : <a className="link" href="./marque.html">marque et système de design</a>.</p>
            <p className="mt-2 text-sm text-muted">{chapter === "tout" ? <>Tout le site est affiché sur une seule page. <button type="button" className="link" onClick={() => { chapterRef.current = "accueil"; setChapter("accueil"); window.scrollTo({ top: 0 }); }}>Revenir aux pages séparées</button>.</> : <>Pour chercher dans tout le texte ou tout imprimer, <button type="button" className="link" onClick={() => { chapterRef.current = "tout"; setChapter("tout"); window.scrollTo({ top: 0 }); }}>affichez le site sur une seule page</button>.</>} Pour imprimer cette page ou l'enregistrer en PDF, utilisez la fonction d'impression de votre navigateur (Ctrl + P ou ⌘ + P) : la mise en page s'adapte.</p>
            <p className="no-print mt-2 text-sm text-muted">{consent.enabled
              ? <>Mesure d'audience (Google Analytics) : {consent.choice === "granted" ? "acceptée" : consent.choice === "denied" ? "refusée" : "en attente de votre choix"}. <button type="button" className="link" onClick={consent.reopen}>Changer mon choix</button>.</>
              : <>Pas de mesure d'audience ni de cookie.</>}</p>
          </footer>
        </main>
      </div>

      <SourceDrawer id={sourceId} onClose={() => setSourceId(null)} />
      <CandidateDrawer id={candId} onClose={() => setCandId(null)} />
      <ContentsDialog open={contents} active={active} onClose={() => setContents(false)} onSearch={() => { setContents(false); setSearching(true); }} />
      <SearchDialog open={searching} onClose={() => setSearching(false)} />
      {consent.open && <div aria-hidden="true" className="h-56 md:h-32" />}
      {consent.open && <ConsentBanner choice={consent.choice} onDecide={consent.decide} onClose={consent.close} />}
      <div aria-live="polite" role="status" className="no-print pointer-events-none fixed inset-x-0 bottom-4 z-[80] flex justify-center px-4">
        {toastMsg && <p className="bg-ink px-4 py-2.5 text-sm text-paper">{toastMsg}</p>}
      </div>
    </Ctx.Provider>
  );
}
