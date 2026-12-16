import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import path from "node:path";
import type { Plugin } from "vite";

// Politique de sécurité du contenu, ajoutée au build seulement (le serveur de développement injecte des scripts en ligne).
// Le site ne charge rien depuis un autre domaine : scripts, styles, polices et données sont servis avec la page.
const csp = (): Plugin => ({
  name: "csp",
  apply: "build",
  transformIndexHtml: (html) => html.replace("<head>", `<head>\n    <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'" />`),
});

// base "./" : le site se déploie tel quel dans n'importe quel dossier (GitHub Pages compris).
export default defineConfig({
  base: "./",
  plugins: [react(), tailwind(), csp()],
  resolve: { alias: { "@": path.resolve(__dirname, "src"), "@data": path.resolve(__dirname, "data") } },
  // Aucune ressource inlinée en data: : la politique de sécurité n'autorise que les fichiers du site, polices comprises.
  build: { chunkSizeWarningLimit: 1500, assetsInlineLimit: 0, rollupOptions: { input: { site: path.resolve(__dirname, "index.html"), marque: path.resolve(__dirname, "marque.html") } } },
});
