// Mesure d'audience Google Analytics 4, soumise au consentement (recommandations CNIL).
// Rien n'est chargé ni déposé avant un clic sur « Accepter » : pas de script Google, pas de cookie.
// Le choix (accepté ou refusé) est gardé 6 mois dans ce navigateur, puis redemandé.
// Les copies archivées (/archives/…) ne sont jamais mesurées et n'affichent pas de bandeau.

/** Identifiant de mesure GA4 (« G-… »). Vide : la mesure est désactivée et aucun bandeau n'apparaît. */
export const GA_MEASUREMENT_ID: string = "G-9MTBFG8LP9";

export type Consent = "granted" | "denied";
const KEY = "france2027.consentement.v1";
const SIX_MONTHS = 182 * 24 * 3600 * 1000;
/** Durée de vie maximale des cookies de mesure : 13 mois (CNIL). */
const COOKIE_MAX_AGE = 13 * 30 * 24 * 3600;

type Gtag = (...args: unknown[]) => void;
declare global { interface Window { dataLayer?: unknown[]; gtag?: Gtag } }

export const isArchive = (path = typeof location === "undefined" ? "" : location.pathname) => /\/archives\//.test(path);
export const analyticsEnabled = () => /^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID) && !isArchive();

/** Choix enregistré, ou null s'il n'y en a pas, s'il a expiré ou si le stockage est refusé. */
export function readConsent(now = Date.now()): Consent | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as { choice?: string; at?: number };
    if ((v.choice !== "granted" && v.choice !== "denied") || typeof v.at !== "number" || now - v.at > SIX_MONTHS) return null;
    return v.choice;
  } catch { return null; }
}

export function saveConsent(choice: Consent, now = Date.now()) {
  try { window.localStorage.setItem(KEY, JSON.stringify({ choice, at: now })); } catch { /* choix non conservé : le bandeau reviendra à la prochaine visite */ }
}

let loaded = false;
let active = false;
/** Interrupteur officiel de gtag.js : à true, plus aucune donnée n'est envoyée ni aucun cookie lu. */
const setDisabled = (off: boolean) => { (window as unknown as Record<string, boolean>)[`ga-disable-${GA_MEASUREMENT_ID}`] = off; };

/** Charge gtag.js et envoie la première page vue. À n'appeler qu'après consentement. */
export function startAnalytics(page: { title: string; path: string }) {
  if (!analyticsEnabled()) return;
  if (active) return trackPage(page);
  setDisabled(false);
  active = true;
  if (loaded) { window.gtag?.("consent", "update", { analytics_storage: "granted" }); return trackPage(page); }
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  // gtag doit pousser l'objet « arguments » lui-même : c'est ce que lit la bibliothèque de Google.
  // eslint-disable-next-line prefer-rest-params
  window.gtag = function gtag() { window.dataLayer!.push(arguments); };
  window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, {
    send_page_view: false, // les pages vues sont envoyées à chaque changement de page du site (navigation par ancre)
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: COOKIE_MAX_AGE,
    cookie_flags: "SameSite=Lax;Secure",
  });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.appendChild(s);
  trackPage(page);
}

let last = "";
/** Envoie une page vue, une seule fois par page consécutive. Sans effet tant que la mesure n'est pas lancée. */
export function trackPage({ title, path }: { title: string; path: string }) {
  if (!active || !window.gtag || path === last) return;
  last = path;
  window.gtag("event", "page_view", { page_title: title, page_location: location.origin + location.pathname + path });
}

/** Retrait du consentement : arrête la mesure et efface les cookies Google Analytics de ce site. */
export function stopAnalytics() {
  if (!GA_MEASUREMENT_ID) return;
  setDisabled(true);
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  active = false;
  last = "";
  const host = location.hostname;
  const domains = ["", host, `.${host}`];
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_")) {
      for (const d of domains) document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}
