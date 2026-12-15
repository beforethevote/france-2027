import { useState } from "react";
import { Download, FileText, Trash2, Upload } from "lucide-react";
import { Empty, Note, Section } from "@/components/ui";
import { useApp } from "@/state/app";
import { frDate } from "@/lib/format";
import { addQuestion, EMPTY, noteKey, parseNotebook, removeQuestion, setNote, setStance, STANCE_LABEL, toggleBookmark, toggleTheme, type Bookmark, type Stance } from "@/lib/notebook";
import { exportFile, EXPORT_MESSAGE } from "@/lib/export";

const KIND: Record<Bookmark["kind"], [string, string]> = { candidat: ["Candidats", "candidats"], proposition: ["Propositions", "propositions"], question: ["Questions", "questions"], source: ["Sources", "sources"], indicateur: ["Indicateurs", "chiffres"] };

export function NotebookSection() {
  const { store, nb, updateNb, persistent, go, openSource, openCandidate, toast } = useApp();
  const [q, setQ] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [importing, setImporting] = useState(false);
  const [raw, setRaw] = useState("");
  const label = (b: Bookmark) => b.kind === "candidat" ? store.candidate(b.id)?.name : b.kind === "proposition" ? store.proposal(b.id)?.title : b.kind === "question" ? store.questions.find((x) => x.id === b.id)?.text : b.kind === "source" ? store.source(b.id)?.title : store.indicators.find((x) => x.id === b.id)?.label;
  const open = (b: Bookmark) => b.kind === "source" ? openSource(b.id) : b.kind === "candidat" ? openCandidate(b.id) : go(KIND[b.kind][1], { kind: b.kind, id: b.id });
  const stances = Object.entries(nb.stances) as [string, Stance][];
  const isEmpty = !nb.bookmarks.length && !nb.themes.length && !nb.openQuestions.length && !stances.length && !Object.keys(nb.notes).length;

  const markdown = () => {
    const L: string[] = ["# Mon carnet de réflexion — France 2027", "", `Exporté le ${frDate(new Date().toISOString().slice(0, 10))}.`, ""];
    if (nb.themes.length) L.push("## Thèmes importants pour moi", "", ...nb.themes.map((t) => `- ${store.themeLabel(t)}`), "");
    (Object.keys(KIND) as Bookmark["kind"][]).forEach((k) => { const bs = nb.bookmarks.filter((b) => b.kind === k); if (bs.length) L.push(`## ${KIND[k][0]} gardés`, "", ...bs.flatMap((b) => [`- ${label(b) ?? b.id} (${b.id})`, ...(nb.notes[noteKey(b.kind, b.id)] ? [`  - Note : ${nb.notes[noteKey(b.kind, b.id)]}`] : [])]), ""); });
    if (stances.length) L.push("## Mes avis sur les propositions", "", ...stances.map(([id, s]) => `- ${STANCE_LABEL[s]} : ${store.proposal(id)?.title ?? id} (${store.candidate(store.proposal(id)?.candidate ?? "")?.name ?? ""}, ${id})`), "");
    if (nb.openQuestions.length) L.push("## Mes questions ouvertes", "", ...nb.openQuestions.map((x) => `- ${x.text}`), "");
    if (nb.history.length) L.push("## Historique", "", ...nb.history.map((h) => `- ${h.at.slice(0, 16).replace("T", " ")} : ${h.text}`), "");
    return L.join("\n");
  };
  const doImport = () => { const parsed = parseNotebook(raw); if (!parsed) { toast("Ce contenu n'est pas un carnet France 2027 valide."); return; } updateNb(() => parsed); setImporting(false); setRaw(""); toast("Carnet importé."); };

  return (
    <Section id="carnet" letter="O" title="Mon carnet de réflexion" lead={<p>Gardez des fiches, notez vos questions, suivez l'évolution de votre avis. Le carnet est enregistré dans ce navigateur uniquement : aucune préférence politique n'est envoyée à un serveur.</p>}
      aside={<>
        <button type="button" className="btn btn-sm" disabled={isEmpty} onClick={() => exportFile("france2027-carnet.md", markdown(), "text/markdown").then((r) => toast(EXPORT_MESSAGE[r]))}><FileText size={15} aria-hidden="true" /> Markdown</button>
        <button type="button" className="btn btn-sm" disabled={isEmpty} onClick={() => exportFile("france2027-carnet.json", JSON.stringify(nb, null, 2), "application/json").then((r) => toast(EXPORT_MESSAGE[r]))}><Download size={15} aria-hidden="true" /> JSON</button>
        <button type="button" className="btn btn-sm" onClick={() => setImporting((v) => !v)}><Upload size={15} aria-hidden="true" /> Importer</button>
      </>}>
      {!persistent && <div className="mb-5"><Note tone="warn">Le stockage local est indisponible dans ce navigateur ou ce mode d'affichage : votre carnet fonctionne, mais il sera perdu à la fermeture de la page. Exportez-le pour le conserver.</Note></div>}
      {importing && (
        <div className="card mb-5 p-4"><label className="label" htmlFor="import-carnet">Collez ici le contenu d'un carnet exporté en JSON</label>
          <textarea id="import-carnet" className="input mt-1 h-28 font-mono text-xs" value={raw} onChange={(e) => setRaw(e.target.value)} />
          <div className="mt-2 flex gap-2"><button type="button" className="btn btn-sm btn-primary" disabled={!raw.trim()} onClick={doImport}>Remplacer mon carnet</button><button type="button" className="btn btn-sm" onClick={() => setImporting(false)}>Annuler</button></div>
        </div>
      )}
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="font-serif text-xl font-bold">Fiches gardées</h3>
          {nb.bookmarks.length === 0 ? <div className="mt-3"><Empty>Rien pour l'instant. Le bouton « Garder » figure sur les fiches des candidats, des propositions, des questions, des indicateurs et des sources.</Empty></div> : (
            (Object.keys(KIND) as Bookmark["kind"][]).map((k) => {
              const bs = nb.bookmarks.filter((b) => b.kind === k);
              if (!bs.length) return null;
              return (
                <div key={k} className="mt-4"><p className="label">{KIND[k][0]}</p>
                  <ul className="mt-1 space-y-2">{bs.map((b) => (
                    <li key={b.id} className="card p-3">
                      <div className="flex items-start justify-between gap-2">
                        <button type="button" className="text-left text-sm font-medium hover:underline underline-offset-4" onClick={() => open(b)}>{label(b) ?? b.id}</button>
                        <button type="button" className="btn btn-sm btn-ghost shrink-0" aria-label={`Retirer ${label(b) ?? b.id} du carnet`} onClick={() => updateNb((n) => toggleBookmark(n, b.kind, b.id, label(b) ?? b.id))}><Trash2 size={14} aria-hidden="true" /></button>
                      </div>
                      <label className="sr-only" htmlFor={`note-${b.kind}-${b.id}`}>Note personnelle</label>
                      <textarea id={`note-${b.kind}-${b.id}`} className="input mt-2 min-h-16 text-sm" placeholder="Votre note (facultatif)" value={nb.notes[noteKey(b.kind, b.id)] ?? ""} onChange={(e) => updateNb((n) => setNote(n, noteKey(b.kind, b.id), e.target.value))} />
                    </li>
                  ))}</ul>
                </div>
              );
            })
          )}
          <h3 className="mt-8 font-serif text-xl font-bold">Mes avis sur les propositions</h3>
          {stances.length === 0 ? <div className="mt-3"><Empty>Aucun avis enregistré. Les boutons « Plutôt d'accord », « Plutôt pas d'accord » et « À creuser » figurent sous chaque proposition phare.</Empty></div> : (
            <ul className="mt-3 divide-y divide-line border-y border-line">{stances.map(([id, s]) => { const p = store.proposal(id); return (
              <li key={id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                <button type="button" className="min-w-0 text-left hover:underline underline-offset-4" onClick={() => go("propositions", { kind: "proposition", id })}>{p?.title ?? id}<span className="block text-xs text-muted">{store.candidate(p?.candidate ?? "")?.name}</span></button>
                <span className="flex items-center gap-1"><span className="tag">{STANCE_LABEL[s]}</span><button type="button" className="btn btn-sm btn-ghost" aria-label="Retirer cet avis" onClick={() => updateNb((n) => setStance(n, id, null, p?.title ?? id))}><Trash2 size={14} aria-hidden="true" /></button></span>
              </li>); })}</ul>
          )}
          <p className="mt-2 text-xs text-muted">Ces avis ne servent à aucun calcul : le site ne déduit ni proximité ni recommandation de vote.</p>
        </div>
        <div>
          <h3 className="font-serif text-xl font-bold">Les thèmes qui comptent pour moi</h3>
          <div className="mt-3 flex flex-wrap gap-1.5">{store.themes.themes.map((t) => <button key={t.id} type="button" className="btn btn-sm" aria-pressed={nb.themes.includes(t.id)} onClick={() => updateNb((n) => toggleTheme(n, t.id, t.label))}>{t.label}</button>)}</div>
          <h3 className="mt-8 font-serif text-xl font-bold">Mes questions ouvertes</h3>
          <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); updateNb((n) => addQuestion(n, q)); setQ(""); }}>
            <label className="sr-only" htmlFor="nouvelle-question">Nouvelle question</label>
            <input id="nouvelle-question" className="input" placeholder="Ce que je voudrais encore comprendre" value={q} onChange={(e) => setQ(e.target.value)} />
            <button type="submit" className="btn btn-primary shrink-0" disabled={!q.trim()}>Ajouter</button>
          </form>
          {nb.openQuestions.length > 0 && <ul className="mt-3 divide-y divide-line border-y border-line">{nb.openQuestions.map((x) => <li key={x.id} className="flex items-start justify-between gap-2 py-2.5 text-sm"><span>{x.text}<span className="block text-xs text-muted">{frDate(x.at.slice(0, 10))}</span></span><button type="button" className="btn btn-sm btn-ghost shrink-0" aria-label="Supprimer cette question" onClick={() => updateNb((n) => removeQuestion(n, x.id))}><Trash2 size={14} aria-hidden="true" /></button></li>)}</ul>}
          <h3 className="mt-8 font-serif text-xl font-bold">Historique de ma réflexion</h3>
          {nb.history.length === 0 ? <div className="mt-3"><Empty>L'historique se remplit à mesure que vous gardez des fiches ou changez d'avis.</Empty></div> : (
            <ol className="mt-3 max-h-72 space-y-1.5 overflow-y-auto border-l border-line-strong pl-4 text-sm">{nb.history.map((h, i) => <li key={h.at + i}><time className="num text-xs text-muted" dateTime={h.at}>{frDate(h.at.slice(0, 10), true)} à {new Date(h.at).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</time><span className="block text-ink-2">{h.text}</span></li>)}</ol>
          )}
          <div className="no-print mt-8 border-t border-line pt-4">
            {confirm ? <p className="flex flex-wrap items-center gap-2 text-sm">Effacer tout le carnet ? <button type="button" className="btn btn-sm btn-primary" onClick={() => { updateNb(() => EMPTY); setConfirm(false); toast("Carnet effacé."); }}>Oui, tout effacer</button><button type="button" className="btn btn-sm" onClick={() => setConfirm(false)}>Annuler</button></p>
              : <button type="button" className="btn btn-sm" disabled={isEmpty && !nb.history.length} onClick={() => setConfirm(true)}><Trash2 size={14} aria-hidden="true" /> Effacer mon carnet</button>}
          </div>
        </div>
      </div>
    </Section>
  );
}
