import { StrictMode, Suspense, lazy, Component, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
// Polices hébergées avec le site (aucune requête vers un service tiers). Licence SIL OFL 1.1.
// Spectral (titres, texte, grands chiffres) et Hanken Grotesk (interface) : brand/DESIGN-DECISIONS.md, D-10.
import "@fontsource/spectral/latin-400.css";
import "@fontsource/spectral/latin-400-italic.css";
import "@fontsource/spectral/latin-700.css";
import "@fontsource/spectral/latin-800.css";
import "@fontsource/spectral/latin-ext-400.css";
import "@fontsource/spectral/latin-ext-700.css";
import "@fontsource/spectral/latin-ext-800.css";
import "@fontsource-variable/hanken-grotesk/wght.css";
import "./index.css";

const App = lazy(() => import("./App"));

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div role="alert" className="mx-auto max-w-xl p-8">
        <p className="eyebrow">France 2027</p>
        <h1 className="t-h3 mt-2">Le site n'a pas pu s'afficher.</h1>
        <p className="mt-3 text-ink-2">Les données n'ont pas passé le contrôle de cohérence ou une erreur est survenue. Rechargez la page ; si le problème persiste, lancez « npm run validate » dans le projet.</p>
        <pre className="mt-4 overflow-auto border border-line bg-surface p-3 text-xs">{this.state.error.message}</pre>
      </div>
    );
  }
}

function Loading() {
  return (
    <div role="status" aria-live="polite" className="mx-auto max-w-xl p-8">
      <p className="eyebrow">France 2027</p>
      <p className="t-h3 mt-2">Chargement et vérification des données…</p>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode><Boundary><Suspense fallback={<Loading />}><App /></Suspense></Boundary></StrictMode>,
);
