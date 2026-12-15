const files = import.meta.glob<string>("../assets/portraits/*.webp", { eager: true, query: "?url", import: "default" });

/** Adresse de chaque portrait détouré, par identifiant de candidat. */
export const PORTRAITS: Record<string, string> = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split("/").pop()!.replace(".webp", ""), url]));
