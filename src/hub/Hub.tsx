import { useMemo, useState, type ReactNode } from "react";
import { Download, Moon, Sun, SunMoon } from "lucide-react";
import tokens from "../../design-system/tokens.json";
import { Lockup, Wordmark } from "@/components/Logo";
import { Avatar, CandidateName, Cites, Empty, NoPosition, Note, Segmented, Select, StatusBadge } from "@/components/ui";
import { HBars, SeriesChart } from "@/charts";
import { HundredEuros } from "@/graphics/HundredEuros";
import { loadStore } from "@/lib/data";
import { contrast } from "@/lib/contrast";
import { Ctx, type AppCtx } from "@/state/app";
import { EMPTY } from "@/lib/notebook";
import { useTheme, type ThemeChoice } from "@/hooks/useTheme";
import lockupSvg from "../../brand/logo/lockup-ink.svg?url";
import lockupInkSvg from "../../brand/logo/lockup-paper-on-ink.svg?url";
import wordmarkSvg from "../../brand/logo/wordmark-ink.svg?url";
import iconSvg from "../../brand/logo/icon-ink.svg?url";
import iconPaperSvg from "../../brand/logo/icon-paper.svg?url";
import faviconSvg from "../../brand/logo/favicon.svg?url";
import pointSvg from "../../brand/logo/point.svg?url";
import lockupPng from "../../brand/logo/lockup-ink-on-paper-1280.png?url";
import iconPng from "../../brand/logo/icon-ink-512.png?url";

/**
 * Page de marque vivante : tout ce qui s'affiche ici vient des jetons (design-system/tokens.json)
 * et des composants du site. Rien n'est recopié : si un jeton ou un composant change, cette page change.
 */
const REPO = "https://github.com/beforethevote/france-2027/blob/main/";
const VERSION = (tokens as { $extensions: { version: string } }).$extensions.version;
type Tok = { $value: unknown; $description?: string; $extensions?: Record<string, string> };
const group = (g: Record<string, unknown>) => Object.entries(g).filter(([k]) => !k.startsWith("$")) as [string, Tok][];
const NAV: [string, string][] = [["principes", "Principes"], ["logo", "Logo"], ["couleurs", "Couleurs"], ["typographie", "Typographie"], ["composants", "Composants"], ["graphiques", "Graphiques"], ["recits", "Récits au défilement"], ["mouvement", "Mouvement"], ["regles", "Règles et fichiers"]];

function Part({ id, n, title, lead, children }: { id: string; n: number; title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="rule-double py-10 md:py-14">
      <p className="kicker">{String(n).padStart(2, "0")}</p>
      <h2 id={`${id}-t`} className="t-h2 mt-1">{title}</h2>
      {lead && <div className="prose-fr mt-3">{lead}</div>}
      <div className="mt-8">{children}</div>
    </section>
  );
}
function Specimen({ label, children, note }: { label: string; children: ReactNode; note?: ReactNode }) {
  return (
    <figure className="border-t border-line pt-3">
      <figcaption className="eyebrow mb-3">{label}</figcaption>
      {children}
      {note && <p className="mt-3 text-xs text-muted">{note}</p>}
    </figure>
  );
}
const ratio = (v: number) => v.toFixed(1).replace(".", ",");

export default function Hub() {
  const store = useMemo(loadStore, []);
  const { choice, setChoice } = useTheme();
  const site = (hash: string) => { window.location.href = `./#${hash}`; };
  const ctx: AppCtx = {
    store, openSource: (id) => site(`source-${id}`), openCandidate: (id) => site(`candidat-${id}`), go: (a) => site(a), focus: null,
    nb: EMPTY, updateNb: () => {}, persistent: false, toast: () => {},
    compare: [], setCompare: () => {}, chapter: "tout",
  };
  const [seg, setSeg] = useState("une");
  const [sel, setSel] = useState("dette");
  const colors = group(tokens.color);
  const text = group(tokens.text);
  const motion = group(tokens.motion);
  const debt = store.indicators.find((i) => i.id === "dette")!;
  const series = debt.series ?? [];
  const people = [...store.active].sort((a, b) => a.name.localeCompare(b.name, "fr"));
  const withPhoto = people.find((c) => c.portrait), without = people.find((c) => !c.portrait);
  const Theme = choice === "auto" ? SunMoon : choice === "light" ? Sun : Moon;
  const NEXT: Record<ThemeChoice, ThemeChoice> = { auto: "light", light: "dark", dark: "auto" };

  return (
    <Ctx.Provider value={ctx}>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-ink">Aller au contenu</a>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-[76rem] items-center gap-3 px-4 py-2.5 md:px-8">
          <a href="./" className="flex items-center gap-3" aria-label="Retour au site France 2027"><Wordmark className="h-6 w-[7.1rem]" /></a>
          <span className="hidden text-xs font-semibold text-muted sm:inline">Marque et système de design · version {VERSION}</span>
          <button type="button" className="btn ml-auto" onClick={() => setChoice(NEXT[choice])} aria-label={`Thème : ${choice}. Changer de thème.`}><Theme size={16} aria-hidden="true" /></button>
        </div>
      </header>

      <main id="contenu" className="mx-auto max-w-[76rem] px-4 pb-20 md:px-8">
        <div className="py-10 md:py-16">
          <p className="kicker">Marque et système de design · version {VERSION}</p>
          <h1 className="t-display mt-3 max-w-4xl tracking-tight">Comment France 2027 se présente.</h1>
          <p className="t-lede mt-5 max-w-[68ch] text-ink-2">Cette page est construite avec les composants et les jetons du site lui-même. Ce que vous voyez ici est ce que voient les lecteurs : si une règle change, cette page change avec elle.</p>
          <nav aria-label="Sommaire de la page de marque" className="mt-8 border-y border-ink py-3">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">{NAV.map(([id, l], i) => <li key={id}><a className="link" href={`#${id}`}><span className="num text-muted">{String(i + 1).padStart(2, "0")}</span> {l}</a></li>)}</ul>
          </nav>
        </div>

        <Part id="principes" n={1} title="Principes" lead={<p>Un journal de référence, sans camp. Encre sur papier, une seule couleur d'édition, des sources partout.</p>}>
          <ol className="grid gap-6 md:grid-cols-3">
            {[
              ["Chaque fait a sa source", "L'étiquette de source suit l'affirmation qu'elle soutient, avec sa date."],
              ["Les manques sont écrits", "« Aucune position documentée à ce jour. » sur la hachure, jamais une case vide."],
              ["Même place pour tous", "Ordre alphabétique, même taille, pas de couleur de parti, pas de classement."],
              ["Un seul rouge", "Le rouge d'édition marque où l'on est, ou la seule chose à regarder dans un graphique."],
              ["Le mouvement explique", "Une animation montre un changement dans les données. Elle se coupe si le lecteur le demande."],
              ["Rien d'officiel", "Ni Marianne, ni drapeau tricolore, ni style d'administration."],
            ].map(([t, d], i) => <li key={t} className="border-t border-ink pt-3"><p className="figure !text-4xl">{i + 1}</p><p className="t-h3 mt-2">{t}</p><p className="mt-1 text-sm text-ink-2">{d}</p></li>)}
          </ol>
        </Part>

        <Part id="logo" n={2} title="Logo « Le point »" lead={<p>« France 2027. » se termine par un point : on fait le point, chaque phrase finit sur un fait. Le point est un carré rouge d'édition.</p>}>
          <div className="grid gap-6 md:grid-cols-2">
            <Specimen label="Bloc-marque · en-tête, réseaux, documents"><div className="border border-line p-6"><Lockup className="w-full" /></div></Specimen>
            <Specimen label="Bloc-marque inversé"><div className="border border-ink bg-ink p-6"><img src={lockupInkSvg} alt="France 2027. Comprendre avant de choisir, en blanc sur encre" className="w-full" /></div></Specimen>
            <Specimen label="Logotype · barres de navigation" note="Largeur minimale : 96 px."><div className="border border-line p-6"><Wordmark className="h-12 w-[14.2rem]" /></div></Specimen>
            <Specimen label="Icône, favicon et point seul" note="Icône dès 32 px ; en dessous, le favicon. Le point seul sert de puce ou de marque de fin, jamais de logo.">
              <div className="flex flex-wrap items-end gap-5 border border-line p-6">
                <img src={iconSvg} alt="Icône 27. sur encre" width={96} height={96} /><img src={iconPaperSvg} alt="Icône 27. sur papier" width={96} height={96} className="border border-line" />
                <img src={faviconSvg} alt="Favicon" width={32} height={32} /><img src={faviconSvg} alt="" width={16} height={16} /><img src={pointSvg} alt="Point rouge seul" width={20} height={20} />
              </div>
            </Specimen>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {[["Bloc-marque SVG", lockupSvg, "france-2027-bloc-marque.svg"], ["Bloc-marque PNG", lockupPng, "france-2027-bloc-marque.png"], ["Logotype SVG", wordmarkSvg, "france-2027-logotype.svg"], ["Icône SVG", iconSvg, "france-2027-icone.svg"], ["Icône PNG 512", iconPng, "france-2027-icone-512.png"]].map(([l, href, name]) =>
              <a key={l} className="btn btn-sm" href={href} download={name}><Download size={14} aria-hidden="true" />{l}</a>)}
          </div>
          <div className="mt-6"><Note>À ne pas faire : changer la couleur du texte, ajouter le drapeau, déformer, changer de police, ajouter une ombre, poser sur une photo sans fond encre ou papier. Toutes les règles : <a className="link" href={`${REPO}brand/BRAND.md`}>brand/BRAND.md</a>.</Note></div>
        </Part>

        <Part id="couleurs" n={3} title="Couleurs" lead={<p>Lues dans <code>design-system/tokens.json</code>. Le contraste est calculé ici même, sur le papier clair et le papier sombre.</p>}>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-4">
            {colors.map(([k, t]) => {
              const light = t.$value as string, dark = t.$extensions?.dark ?? light;
              const cl = contrast(light, tokens.color.paper.$value), cd = contrast(dark, tokens.color.paper.$extensions.dark);
              return (
                <li key={k}>
                  <div className="flex h-20 border border-line"><span className="flex-1" style={{ background: light }} /><span className="flex-1" style={{ background: dark }} /></div>
                  <p className="mt-2 text-sm font-semibold">{k}</p>
                  <p className="num text-xs text-ink-2">{light} · {dark}</p>
                  <p className="num text-xs text-muted">Sur papier : {ratio(cl)} · {ratio(cd)}</p>
                  {t.$description && <p className="mt-1 text-xs text-muted">{t.$description}</p>}
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-sm text-ink-2">Texte : 4,5 au moins. Bordures de contrôles : 3 au moins. Les tests du dépôt vérifient chaque paire, en clair et en sombre.</p>
        </Part>

        <Part id="typographie" n={4} title="Typographie" lead={<p>Spectral pour lire, Hanken Grotesk pour se repérer. Les deux sont libres (SIL OFL 1.1) et hébergées avec le site.</p>}>
          <div className="space-y-6">
            {text.map(([k, t]) => (
              <div key={k} className="grid gap-2 border-t border-line pt-3 md:grid-cols-[12rem_1fr]">
                <p className="eyebrow">.t-{k} · {t.$value as string} / {t.$extensions?.mobile} · {t.$extensions?.family === "serif" ? "Spectral" : "Hanken Grotesk"} {t.$extensions?.weight}</p>
                <p className={`t-${k}`}>{k === "figure" ? "119,0 %" : k === "label" || k === "ui" ? "Mis à jour le 18 décembre 2026 · Source : Insee" : k === "body" || k === "lede" ? "Ce que proposent les candidats, mesure par mesure, avec la source de chaque chiffre." : "La dette publique atteint 119,0 % du PIB"}</p>
              </div>
            ))}
          </div>
        </Part>

        <Part id="composants" n={5} title="Composants" lead={<p>Les composants réels du site. Les règles d'usage sont dans <a className="link" href={`${REPO}design-system/COMPONENTS.md`}>COMPONENTS.md</a>.</p>}>
          <div className="grid gap-8 md:grid-cols-2">
            <Specimen label="Surtitre, titre, métadonnées"><p className="kicker">Finances publiques</p><p className="t-h3 mt-1">La dette publique atteint 119,0 % du PIB</p><p className="eyebrow mt-2">IND-dette · fin juin 2026</p></Specimen>
            <Specimen label="Grand chiffre et sources"><p className="figure">{debt.latest.v.toFixed(1).replace(".", ",")} %</p><p className="mt-2 text-sm text-ink-2">du PIB, {debt.latest.period}</p><div className="mt-2"><Cites ids={debt.sources.slice(0, 2)} /></div></Specimen>
            <Specimen label="Position absente (hachure)"><NoPosition /></Specimen>
            <Specimen label="Avertissement et état vide"><Note tone="warn">Vérification partielle : la source date de plus de 30 jours.</Note><div className="mt-3"><Empty>Sélectionnez au moins deux candidats pour afficher la comparaison.</Empty></div></Specimen>
            <Specimen label="Boutons">
              <div className="flex flex-wrap gap-2"><button type="button" className="btn">Bouton</button><button type="button" className="btn btn-primary">Principal</button><button type="button" className="btn btn-sm">Petit</button><button type="button" className="btn btn-ghost">Discret</button><button type="button" className="btn" disabled>Indisponible</button></div>
            </Specimen>
            <Specimen label="Choix">
              <Segmented label="Exemple de choix" value={seg} onChange={setSeg} options={[{ value: "une", label: "Une" }, { value: "deux", label: "Deux" }, { value: "trois", label: "Trois" }]} />
              <div className="mt-3 max-w-xs"><Select label="Indicateur" value={sel} onChange={setSel} options={store.indicators.slice(0, 5).map((i) => ({ value: i.id, label: i.label }))} /></div>
              <input className="input mt-3 max-w-xs" placeholder="Champ de saisie" aria-label="Champ de saisie d'exemple" />
            </Specimen>
            <Specimen label="Étiquettes et statuts">
              <div className="flex flex-wrap items-center gap-2"><span className="tag">Étiquette</span><span className="tag tag-accent">Encre</span><span className="tag tag-warn">À revérifier</span><span className="chip">Pastille</span>
                {(["validee", "declaree", "potentielle", "retiree"] as const).map((s) => <StatusBadge key={s} status={s} long />)}</div>
            </Specimen>
            <Specimen label="Portrait « hors cadre » et initiales" note="Même taille et même traitement pour tous. Sans photo libre : les initiales sur la hachure.">
              <div className="flex flex-wrap items-end gap-6">
                {withPhoto && <div className="text-center"><Avatar c={withPhoto} size={96} /><p className="mt-2 text-sm"><CandidateName id={withPhoto.id} /></p></div>}
                {without && <div className="text-center"><Avatar c={without} size={96} /><p className="mt-2 text-sm"><CandidateName id={without.id} /></p></div>}
              </div>
            </Specimen>
            <Specimen label="Liens et filets"><p className="text-ink-2">Un <a className="link" href="#composants">lien dans le texte</a> est toujours souligné.</p><div className="rule mt-4" /><div className="rule-double mt-4" /></Specimen>
          </div>
        </Part>

        <Part id="graphiques" n={6} title="Graphiques" lead={<p>Une série en encre ; la seule chose à regarder en rouge. Chaque graphique a son tableau de données et un résumé lu par les lecteurs d'écran.</p>}>
          <div className="grid gap-10 lg:grid-cols-2">
            <Specimen label="Série temporelle · SeriesChart"><SeriesChart points={series} unit={debt.unit} decimals={debt.decimals} title={`${debt.label}, France`} /></Specimen>
            <Specimen label="Barres horizontales · HBars (jamais pour classer des candidats)">
              <HBars title="Exemple : dette publique, quelques années" unit={debt.unit} decimals={1} highlight="2020" items={series.filter((p) => ["2005", "2009", "2019", "2020", "2025"].includes(p.x)).map((p) => ({ label: p.x, v: p.y }))} />
            </Specimen>
          </div>
          <div className="mt-8 grid grid-cols-5 gap-px" aria-label="Échelle bleue séquentielle, du plus faible au plus fort">
            {[1, 2, 3, 4, 5].map((i) => <div key={i} className="h-10" style={{ background: `var(--data-${i})` }} />)}
          </div>
          <p className="mt-2 text-xs text-muted">Échelle bleue : seulement pour des quantités mesurées (cartes, intensité). Jamais pour un candidat ou un parti.</p>
        </Part>

        <Part id="recits" n={7} title="Récits au défilement" lead={<p>Un graphique reste fixé pendant que les étapes défilent ; il change quand une étape atteint le milieu de l'écran. Avec « moins d'animations », chaque étape s'affiche directement.</p>}>
          <HundredEuros />
        </Part>

        <Part id="mouvement" n={8} title="Mouvement" lead={<p>Le mouvement explique un changement ou montre où l'on est. Il ne décore pas.</p>}>
          <table className="tbl"><thead><tr><th scope="col">Jeton</th><th scope="col">Valeur</th><th scope="col">Usage</th></tr></thead>
            <tbody>{motion.map(([k, t]) => <tr key={k}><td className="font-semibold">--motion-{k}</td><td className="num">{Array.isArray(t.$value) ? `cubic-bezier(${t.$value.join(", ")})` : String(t.$value)}</td><td>{t.$description}</td></tr>)}</tbody></table>
        </Part>

        <Part id="regles" n={9} title="Règles et fichiers" lead={<p>Tout est dans le dépôt, lisible par une personne comme par un outil.</p>}>
          <ul className="grid gap-x-8 gap-y-2 text-sm md:grid-cols-2">
            {[["DESIGN.md", "Résumé du système, à lire en premier"], ["brand/BRAND.md", "Identité, logo, couleurs, typographie"], ["brand/VOICE.md", "Ton et règles éditoriales"], ["brand/IMAGERY.md", "Images, portraits, icônes"], ["brand/DESIGN-DECISIONS.md", "Toutes les décisions et leur statut"], ["design-system/tokens.json", "Source unique des jetons"], ["design-system/COMPONENTS.md", "Composants"], ["design-system/PATTERNS.md", "Modèles de page et récits"], ["design-system/MOTION.md", "Mouvement"], ["design-system/ACCESSIBILITY.md", "Accessibilité (WCAG 2.2 AA)"], ["design-system/GOVERNANCE.md", "Comment une règle change"]].map(([f, d]) =>
              <li key={f} className="flex justify-between gap-4 border-t border-line py-2"><a className="link font-semibold" href={`${REPO}${f}`}>{f}</a><span className="text-right text-muted">{d}</span></li>)}
          </ul>
        </Part>

        <footer className="rule-double pt-10"><Lockup className="w-full max-w-xl" /><p className="mt-6 text-sm text-muted">Version {VERSION} du système de design. <a className="link" href="./">Retour au site</a>.</p></footer>
      </main>
    </Ctx.Provider>
  );
}
