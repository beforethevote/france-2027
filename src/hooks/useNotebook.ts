import { useCallback, useEffect, useState } from "react";
import { EMPTY, KEY, parseNotebook, type Notebook } from "@/lib/notebook";

function read(): { nb: Notebook; persistent: boolean } {
  try {
    const raw = window.localStorage.getItem(KEY);
    return { nb: (raw && parseNotebook(raw)) || EMPTY, persistent: true };
  } catch { return { nb: EMPTY, persistent: false }; }
}

/** Carnet stocké dans le navigateur. Si le stockage local est refusé, le carnet vit le temps de la visite. */
export function useNotebook() {
  const [{ nb, persistent }, setState] = useState(read);
  useEffect(() => {
    if (!persistent) return;
    try { window.localStorage.setItem(KEY, JSON.stringify(nb)); } catch { setState((s) => ({ ...s, persistent: false })); }
  }, [nb, persistent]);
  const update = useCallback((fn: (n: Notebook) => Notebook) => setState((s) => ({ ...s, nb: fn(s.nb) })), []);
  return { nb, update, persistent };
}
