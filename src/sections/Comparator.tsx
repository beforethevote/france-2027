import { useMemo, useState } from "react";
import { Download, FileText } from "lucide-react";
import { Cites, Empty, NoPosition, Note, Section, Segmented, Select } from "@/components/ui";
import { useApp } from "@/state/app";
import { comparableQuestions, compareRow, MAX_COMPARE, MIN_COMPARE, toCsv, toggleCompare } from "@/lib/filters";
import { MARKER_LABEL, NO_POSITION } from "@/lib/format";
import { exportFile, EXPORT_MESSAGE } from "@/lib/export";

type Level = "express" | "detaille" | "sources";
type Mode = "questions" | "propositions" | "finances" | "application";
type Cell = { main: string; details: string[]; sources: string[]; documented: boolean };
type Row = { id: string; title: string; sub?: string; cells: Cell[] };
const NONE: Cell = { main: NO_POSITION, details: [], sources: [], documented: false };

export function Comparator() {
  const { store, compare, setCompare, toast } = useApp();
  const [level, setLevel] = useState<Level>("express");
  const [mode, setMode] = useState<Mode>("questions");
  const [theme, setTheme] = useState("tous");
  const [onlyDocumented, setOnlyDocumented] = useState(true);
  const selected = compare.map((id) => store.candidate(id)).filter((c) => !!c).sort((a, b) => a!.sortKey.localeCompare(b!.sortKey, "fr")) as NonNullable<ReturnType<typeof store.candidate>>[];
  const ids = selected.map((c) => c.id);
  const nPos = (id: string) => store.questions.filter((q) => q.positions.some((p) => p.candidate === id)).length;

  const rows: Row[] = useMemo(() => {
    if (ids.length < MIN_COMPARE) return [];
    if (mode === "questions") {
      const qs = onlyDocumented ? comparableQuestions(store.questions, ids, theme, 1) : store.questions.filter((q) => theme === "tous" || q.theme === theme);
      return qs.map((q) => ({ id: q.id, title: q.text, sub: store.themeLabel(q.theme), cells: compareRow(q, ids).map((c) => ({ main: c.summary, details: c.measures, sources: c.sources, documented: c.documented })) }));
    }
    if (mode === "propositions" || mode === "application") {
      const themes = store.themes.themes.filter((t) => theme === "tous" || t.id === theme);
      return themes.map((t) => ({
        id: t.id, title: t.label, sub: mode === "application" ? "Voie juridique et points d'attention" : "Propositions phares",
        cells: ids.map((id) => {
          const ps = store.proposals.filter((p) => p.candidate === id && p.theme === t.id);
          if (!ps.length) return { ...NONE, main: "Aucune proposition phare documentée sur ce thème." };
          return mode === "propositions"
            ? { main: ps.map((p) => p.title).join(" · "), details: ps.map((p) => p.short), sources: [...new Set(ps.flatMap((p) => p.sources))], documented: true }
            : { main: ps.map((p) => store.institutions.pathways.find((w) => w.id === p.path)?.label ?? p.path).join(" · "), details: ps.flatMap((p) => p.markers.map((m) => `${p.title} : ${MARKER_LABEL[m]}`)), sources: [...new Set(ps.flatMap((p) => p.sources))], documented: true };
        }),
      })).filter((r) => !onlyDocumented || r.cells.some((c) => c.documented));
    }
    const fields = [["trajectory", "Trajectoire de déficit et de dette"], ["savings", "Économies annoncées"], ["taxes", "Impôts et prélèvements"], ["spending", "Dépenses nouvelles"], ["rule", "Règle budgétaire"], ["costing", "Nature du chiffrage"]] as const;
    return fields.map(([k, label]) => ({ id: k, title: label, cells: ids.map((id) => { const c = store.publicFinances.commitments.find((x) => x.candidate === id); return c ? { main: c[k], details: [], sources: c.sources, documented: true } : NONE; }) }));
  }, [ids.join(","), mode, theme, onlyDocumented, store]); // eslint-disable-line react-hooks/exhaustive-deps

  const exportView = (fmt: "csv" | "md") => {
    const names = selected.map((c) => c.name);
    if (fmt === "csv") {
      const data = [["rubrique", "ligne", ...names, "sources"], ...rows.map((r) => [r.sub ?? "", r.title, ...r.cells.map((c) => [c.main, ...(level === "express" ? [] : c.details)].join(" | ")), [...new Set(r.cells.flatMap((c) => c.sources))].join(" ")])];
      exportFile("france2027-comparaison.csv", toCsv(data), "text/csv").then((r) => toast(EXPORT_MESSAGE[r]));
    } else {
      const md = [`# Comparaison : ${names.join(", ")}`, "", `Données vérifiées le ${store.lastUpdate}. Source : France 2027.`, "", ...rows.flatMap((r) => [`## ${r.title}`, "", ...r.cells.flatMap((c, i) => [`**${names[i]}** : ${c.main}`, ...(level === "express" ? [] : c.details.map((d) => `- ${d}`)), ...(c.sources.length ? [`Sources : ${c.sources.map((s) => { const src = store.source(s); return src ? `[${s}](${src.url})` : s; }).join(", ")}`] : []), ""])])].join("\n");
      exportFile("france2027-comparaison.md", md, "text/markdown").then((r) => toast(EXPORT_MESSAGE[r]));
    }
  };

  return (
    <Section id="comparateur" letter="G" title="Le comparateur" lead={<p>Choisissez de deux à cinq candidats et lisez leurs positions côte à côte. Le comparateur n'attribue aucune note et ne calcule aucune proximité.</p>}>
      <fieldset className="no-print card p-4 md:p-5">
        <legend className="label px-1">Candidats à comparer ({ids.length} sur {MAX_COMPARE} au maximum)</legend>
        <div className="flex max-h-44 flex-wrap gap-1.5 overflow-y-auto">
          {store.active.map((c) => {
            const on = ids.includes(c.id);
            return <button key={c.id} type="button" className="btn btn-sm" aria-pressed={on} disabled={!on && ids.length >= MAX_COMPARE} onClick={() => setCompare(toggleCompare(compare, c.id))} title={`${nPos(c.id)} position(s) documentée(s)`}>{c.name}<span className="num text-xs opacity-70">{nPos(c.id)}</span></button>;
          })}
        </div>
        <p className="mt-2 text-xs text-muted">Ordre alphabétique. Le chiffre indique le nombre de questions pour lesquelles une position est documentée.</p>
      </fieldset>
      <div className="no-print mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-[auto_auto_minmax(12rem,1fr)_auto] xl:items-end">
        <div><p className="label mb-1">Ce que l'on compare</p><Segmented label="Mode de comparaison" value={mode} onChange={setMode} options={[{ value: "questions", label: "Réponses aux questions" }, { value: "propositions", label: "Propositions phares" }, { value: "finances", label: "Budget" }, { value: "application", label: "Mise en œuvre" }]} /></div>
        <div><p className="label mb-1">Niveau de lecture</p><Segmented label="Niveau de détail" value={level} onChange={setLevel} options={[{ value: "express", label: "Express" }, { value: "detaille", label: "Détaillé" }, { value: "sources", label: "Sources" }]} /></div>
        {mode !== "finances" ? <Select label="Thème" value={theme} onChange={setTheme} options={[{ value: "tous", label: "Tous les thèmes" }, ...store.themes.themes.map((t) => ({ value: t.id, label: t.label }))]} /> : <span />}
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="size-4 accent-[var(--accent)]" checked={onlyDocumented} onChange={(e) => setOnlyDocumented(e.target.checked)} /> Masquer les lignes sans aucune position</label>
      </div>

      {ids.length < MIN_COMPARE ? <div className="mt-6"><Empty>Sélectionnez au moins deux candidats pour afficher la comparaison.</Empty></div> : rows.length === 0 ? <div className="mt-6"><Empty>Aucune ligne à comparer avec ces critères. Pour ces candidats et ce thème : {NO_POSITION.toLowerCase()}</Empty></div> : (
        <>
          <div className="mt-6 hidden gap-4 border-b border-line-strong pb-2 md:grid" style={{ gridTemplateColumns: `12rem repeat(${ids.length}, minmax(0, 1fr))` }} aria-hidden="true">
            <span />{selected.map((c) => <span key={c.id} className="font-serif text-lg font-bold leading-tight">{c.name}<span className="block font-sans text-xs font-normal text-muted">{c.party}</span></span>)}
          </div>
          <div className="divide-y divide-line">
            {rows.map((r) => (
              <div key={r.id} className="grid gap-3 py-4 md:gap-4" style={{ gridTemplateColumns: undefined }}>
                <div className="grid gap-3 md:gap-4 md:[grid-template-columns:var(--cols)]" style={{ ["--cols" as string]: `12rem repeat(${ids.length}, minmax(0, 1fr))` }}>
                  <div><p className="font-medium leading-snug">{r.title}</p>{r.sub && <p className="text-xs text-muted">{r.sub}</p>}</div>
                  {r.cells.map((c, i) => (
                    <div key={ids[i]} className="min-w-0 border-l-2 border-line pl-3 md:border-l-0 md:pl-0">
                      <p className="label md:hidden">{selected[i].name}</p>
                      {c.documented ? <p className="text-sm">{c.main}</p> : <NoPosition />}
                      {level !== "express" && c.details.length > 0 && <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[0.8125rem] text-ink-2">{c.details.map((d) => <li key={d}>{d}</li>)}</ul>}
                      {level === "sources" && c.sources.length > 0 && <div className="mt-2"><Cites ids={c.sources} showId label={null} /></div>}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="no-print mt-4 flex flex-wrap gap-2">
            <button type="button" className="btn btn-sm" onClick={() => exportView("csv")}><Download size={15} aria-hidden="true" /> Exporter en CSV</button>
            <button type="button" className="btn btn-sm" onClick={() => exportView("md")}><FileText size={15} aria-hidden="true" /> Exporter en Markdown</button>
          </div>
        </>
      )}
      <div className="mt-6"><Note>Une case vide ne signifie pas qu'un candidat n'a pas d'avis : elle signifie qu'aucune position n'a pu être lue à la source au {store.lastUpdate.split("-").reverse().join("/")}. La position d'un candidat n'est jamais déduite de son parti.</Note></div>
    </Section>
  );
}
