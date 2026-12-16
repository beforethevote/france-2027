import { describe, expect, it, beforeEach } from "vitest";
import { isArchive, readConsent, saveConsent } from "@/lib/analytics";

const mem = new Map<string, string>();
beforeEach(() => {
  mem.clear();
  (globalThis as unknown as { window: unknown }).window = { localStorage: { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v) } };
});

describe("consentement à la mesure d'audience", () => {
  it("n'a pas de choix par défaut", () => expect(readConsent()).toBeNull());
  it("garde un refus comme un accord", () => {
    saveConsent("denied", 0); expect(readConsent(1000)).toBe("denied");
    saveConsent("granted", 0); expect(readConsent(1000)).toBe("granted");
  });
  it("redemande après 6 mois", () => {
    saveConsent("granted", 0);
    expect(readConsent(181 * 86400e3)).toBe("granted");
    expect(readConsent(183 * 86400e3)).toBeNull();
  });
  it("ignore une valeur illisible", () => { mem.set("france2027.consentement.v1", "{oops"); expect(readConsent()).toBeNull(); });
  it("ne mesure pas les archives", () => {
    expect(isArchive("/france-2027/archives/2026-12-18/")).toBe(true);
    expect(isArchive("/france-2027/")).toBe(false);
  });
});
