import { useCallback, useEffect, useState } from "react";
import { analyticsEnabled, readConsent, saveConsent, startAnalytics, stopAnalytics, type Consent } from "@/lib/analytics";

export type Page = { title: string; path: string };

/** Consentement à la mesure d'audience. Le bandeau s'ouvre tant qu'aucun choix valable n'est enregistré. */
export function useConsent(page: Page) {
  const enabled = analyticsEnabled();
  const [choice, setChoice] = useState<Consent | null>(() => (enabled ? readConsent() : null));
  const [open, setOpen] = useState(() => enabled && readConsent() === null);

  const decide = useCallback((c: Consent) => {
    saveConsent(c);
    setChoice(c);
    setOpen(false);
    if (c === "denied") stopAnalytics();
  }, []);

  // Une page vue par page du site ; le court délai évite de compter l'accueil quand un lien direct mène ailleurs.
  useEffect(() => {
    if (!enabled || choice !== "granted") return;
    const t = window.setTimeout(() => startAnalytics(page), 300);
    return () => window.clearTimeout(t);
  }, [enabled, choice, page]);

  return { enabled, choice, open, decide, reopen: () => setOpen(true), close: () => setOpen(false) };
}

export function ConsentBanner({ choice, onDecide, onClose }: { choice: Consent | null; onDecide: (c: Consent) => void; onClose: () => void }) {
  return (
    <section aria-labelledby="consentement-titre" className="no-print fixed inset-x-0 bottom-0 z-[75] border-t border-ink bg-paper">
      <div className="mx-auto flex max-w-[92rem] flex-col gap-4 px-4 py-4 md:flex-row md:items-end md:gap-8 md:px-8">
        <div className="min-w-0 flex-1">
          <h2 id="consentement-titre" className="font-serif text-lg font-bold">Mesure d'audience</h2>
          <p className="mt-1 max-w-3xl text-sm text-ink-2">
            Avec votre accord, nous utilisons Google Analytics pour compter les visites et voir quelles pages sont lues. Cela dépose des cookies et envoie à Google, y compris aux États-Unis, des informations sur votre visite : pages vues, appareil, ville approximative. Pas de publicité, pas de profil. Refuser ne change rien au site, et vous pouvez changer d'avis en bas de chaque page.
            {choice && <> Votre choix actuel : <strong className="text-ink">{choice === "granted" ? "accepté" : "refusé"}</strong>.</>}
            {" "}<a className="link" href="#methode" onClick={onClose}>En savoir plus</a>
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" className="btn min-w-28 justify-center" onClick={() => onDecide("denied")}>Refuser</button>
          <button type="button" className="btn min-w-28 justify-center" onClick={() => onDecide("granted")}>Accepter</button>
        </div>
      </div>
    </section>
  );
}
