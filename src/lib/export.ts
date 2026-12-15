// Export de fichiers : téléchargement classique du navigateur, sinon copie dans le presse-papiers.
export type ExportResult = "telecharge" | "copie" | "echec";

export async function exportFile(filename: string, content: string, mime = "text/plain"): Promise<ExportResult> {
  try {
    const url = URL.createObjectURL(new Blob([content], { type: `${mime};charset=utf-8` }));
    const a = document.createElement("a");
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    return "telecharge";
  } catch { /* voie suivante */ }
  try { await navigator.clipboard.writeText(content); return "copie"; } catch { return "echec"; }
}
export const EXPORT_MESSAGE: Record<ExportResult, string> = {
  telecharge: "Fichier enregistré.",
  copie: "Téléchargement indisponible ici : le contenu a été copié dans le presse-papiers.",
  echec: "Export impossible dans cet environnement.",
};
