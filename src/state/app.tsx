import { createContext, useContext } from "react";
import type { Store } from "@/lib/data";
import type { Notebook } from "@/lib/notebook";
import type { ChapterId } from "@/lib/chapters";

export type Focus = { kind: string; id: string; n: number } | null;
export type AppCtx = {
  store: Store;
  openSource: (id: string) => void;
  openCandidate: (id: string) => void;
  go: (anchor: string, focus?: { kind: string; id: string }) => void;
  focus: Focus;
  nb: Notebook;
  updateNb: (fn: (n: Notebook) => Notebook) => void;
  persistent: boolean;
  toast: (message: string) => void;
  compare: string[];
  setCompare: (ids: string[]) => void;
  /** Page affichée ; « tout » montre le site entier. */
  chapter: ChapterId;
};
export const Ctx = createContext<AppCtx | null>(null);
export function useApp(): AppCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error("Contexte applicatif manquant");
  return v;
}
