import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import path from "node:path";
import { readFileSync } from "node:fs";
import type { Plugin } from "vite";

// Politique de sécurité du contenu, ajoutée au build seulement (le serveur de développement injecte des scripts en ligne).
// Scripts, styles, polices et données sont servis avec la page. Seule exception : Google Analytics, quand un identifiant
// de mesure est renseigné dans src/lib/analytics.ts ; son script n'est chargé qu'après le consentement du visiteur.
const gaId = /GA_MEASUREMENT_ID: string = "(G-[A-Z0-9]+)"/.exec(readFileSync(path.resolve(__dirname, "src/lib/analytics.ts"), "utf8"))?.[1];
const ga = gaId ? { script: " https://*.googletagmanager.com", connect: " https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com", img: " https://*.google-analytics.com https://*.googletagmanager.com" } : { script: "", connect: "", img: "" };
const csp = (): Plugin => ({
  name: "csp",
  apply: "build",
  transformIndexHtml: (html) => html.replace("<head>", `<head>\n    <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'${ga.script}; style-src 'self' 'unsafe-inline'; img-src 'self' data:${ga.img}; font-src 'self'; connect-src 'self'${ga.connect}; object-src 'none'; base-uri 'self'; form-action 'none'" />`),
});

// base "./" : le site se déploie tel quel dans n'importe quel dossier (GitHub Pages compris).
export default defineConfig({
  base: "./",
  plugins: [react(), tailwind(), csp()],
  resolve: { alias: { "@": path.resolve(__dirname, "src"), "@data": path.resolve(__dirname, "data") } },
  // Aucune ressource inlinée en data: : la politique de sécurité n'autorise que les fichiers du site, polices comprises.
  build: { chunkSizeWarningLimit: 1500, assetsInlineLimit: 0, rollupOptions: { input: { site: path.resolve(__dirname, "index.html"), marque: path.resolve(__dirname, "marque.html") } } },
});
