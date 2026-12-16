import { useMemo, useState } from "react";
import { Download, ExternalLink, Search } from "lucide-react";
import { BookmarkButton, Drawer, Empty, Field, Note, Section, Select } from "@/components/ui";
import { SourceWall } from "@/graphics/SourceWall";
import { useApp } from "@/state/app";
import { CATEGORY_LABEL, frDate, norm } from "@/lib/format";
import { collectSourceRefs } from "@/lib/integrity";
import { toCsv } from "@/lib/filters";
import { exportFile, EXPORT_MESSAGE } from "@/lib/export";
import { RAW } from "@/lib/data";

export function SourceDrawer({ id, onClose }: { id: string | null; onClose: () => void }) {
  const { store, go, openCandidate } = useApp();
  const s = id ? store.source(id) : undefined;
  const uses = useMemo(() => {
    if (!s) return [] as string[];
    const labels: [string, unknown][] = [["Fiches candidats", store.candidates], ["Propositions", store.proposals], ["Grandes questions", store.questions], ["Indicateurs", store.indicators], ["Finances publiques", store.publicFinances], ["Vérifications", store.factChecks], ["Sondages", store.polling], ["Calendrier et informations pratiques", store.election], ["Institutions", store.institutions], ["Chronologie", store.timeline], ["Programmes", store.programmes]];
    return labels.map(([l, v]) => [l, collectSourceRefs(v).filter((x) => x === s.id).length] as const).filter(([, n]) => n > 0).map(([l, n]) => `${l} (${n})`);
  }, [s, store]);
  if (!s) return null;
  const jump = (anchor: string, focus?: { kind: string; id: string }) => { onClose(); setTimeout(() => go(anchor, focus), 50); };
  return (
    <Drawer open onClose={onClose} title={s.title} eyebrow={`${s.id} · ${CATEGORY_LABEL[s.category]}`}>
      <div className="flex flex-wrap gap-2">
        <a className="btn btn-sm btn-primary" href={s.url} target="_blank" rel="noopener noreferrer">Ouvrir la source <ExternalLink size={14} aria-hidden="true" /></a>
        <BookmarkButton kind="source" id={s.id} label={s.title} />
      </div>
      <dl className="mt-6 space-y-4">
        <Field label="Organisation">{s.organisation}</Field>
        <Field label="Auteur">{s.author ?? "Non indiqué"}</Field>
        <div className="grid grid-cols-2 gap-4"><Field label="Publication">{s.published ? frDate(s.published) : "Date non indiquée"}</Field><Field label="Dernière consultation">{frDate(s.accessed)}</Field></div>
        <Field label="Nature">{s.primary ? "Source primaire : le document d'origine." : "Source secondaire : elle rapporte ou résume d'autres documents."}</Field>
        <Field label="Ce que la source établit">{s.excerpt ?? "Aucun extrait enregistré."}</Field>
        {s.reference && <Field label="Référence précise">{s.reference}</Field>}
        <Field label="Limites">{s.limitations ?? "Aucune limite particulière relevée."}</Field>
        <Field label="Adresse"><a className="link break-all" href={s.url} target="_blank" rel="noopener noreferrer">{s.url}</a></Field>
        <Field label="Copie archivée">{s.archivedUrl ? <a className="link break-all" href={s.archivedUrl} target="_blank" rel="noopener noreferrer">{s.archivedUrl}</a> : "Aucune copie archivée enregistrée dans cette version."}</Field>
        {s.candidates.length > 0 && <Field label="Candidats concernés"><span className="flex flex-wrap gap-x-3 gap-y-1">{s.candidates.map((c) => <button key={c} type="button" className="underline decoration-1 underline-offset-4" onClick={() => { onClose(); setTimeout(() => openCandidate(c), 50); }}>{store.candidate(c)?.name ?? c}</button>)}</span></Field>}
        {s.themes.length > 0 && <Field label="Thèmes">{s.themes.map((t) => store.themeLabel(t)).join(", ")}</Field>}
        {s.proposalIds.length > 0 && <Field label="Propositions qui la citent"><ul className="space-y-1">{s.proposalIds.map((p) => <li key={p}><button type="button" className="text-left hover:underline underline-offset-4" onClick={() => jump("propositions", { kind: "proposition", id: p })}><span className="font-mono text-xs text-muted">{p}</span> {store.proposal(p)?.title}</button></li>)}</ul></Field>}
        <Field label="Utilisée dans">{uses.length ? uses.join(" · ") : "Nulle part pour l'instant."}</Field>
        <Field label="Historique de vérification"><ul className="space-y-1">{s.verificationHistory.map((v) => <li key={v.date + v.result}><span className="num">{frDate(v.date)}</span> : {v.result}</li>)}</ul></Field>
        <Field label="Corrections">{s.corrections.length ? <ul className="space-y-1">{s.corrections.map((c) => <li key={c.date + c.text}>{frDate(c.date)} : {c.text}</li>)}</ul> : "Aucune correction à ce jour."}</Field>
      </dl>
    </Drawer>
  );
}

export function Registry() {
  const { store, openSource, toast } = useApp();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("toutes");
  const [prim, setPrim] = useState("toutes");
  const list = store.sources.filter((s) => (cat === "toutes" || s.category === cat) && (prim === "toutes" || (prim === "primaire") === s.primary) && (!q.trim() || norm(`${s.id} ${s.title} ${s.organisation} ${s.author ?? ""}`).includes(norm(q.trim()))));
  const csv = () => exportFile("france2027-sources.csv", toCsv([["id", "titre", "organisation", "auteur", "categorie", "primaire", "publication", "consultation", "url"], ...store.sources.map((s) => [s.id, s.title, s.organisation, s.author, s.category, s.primary ? "oui" : "non", s.published, s.accessed, s.url])]), "text/csv").then((r) => toast(EXPORT_MESSAGE[r]));
  const json = () => exportFile("france2027-donnees.json", JSON.stringify(RAW, null, 2), "application/json").then((r) => toast(EXPORT_MESSAGE[r]));
  return (
    <Section id="sources" title="Registre des sources" lead={<p>{store.sources.length} documents, tous ouverts et lus avant d'être cités. Chaque source porte un identifiant stable, une date de consultation et ses limites.</p>}
      aside={<><button type="button" className="btn btn-sm" onClick={csv}><Download size={15} aria-hidden="true" /> Sources (CSV)</button><button type="button" className="btn btn-sm" onClick={json}><Download size={15} aria-hidden="true" /> Toutes les données (JSON)</button></>}>
      <SourceWall />
      <div className="no-print grid gap-3 md:grid-cols-3">
        <label className="relative block"><span className="label">Recherche</span><Search size={16} className="pointer-events-none absolute bottom-3 left-3 text-muted" aria-hidden="true" /><input className="input mt-1 pl-9" type="search" placeholder="Titre, organisme, identifiant" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <Select label="Catégorie" value={cat} onChange={setCat} options={[{ value: "toutes", label: "Toutes" }, ...Object.entries(CATEGORY_LABEL).map(([value, label]) => ({ value, label }))]} />
        <Select label="Nature" value={prim} onChange={setPrim} options={[{ value: "toutes", label: "Primaires et secondaires" }, { value: "primaire", label: "Sources primaires" }, { value: "secondaire", label: "Sources secondaires" }]} />
      </div>
      <p className="mt-3 text-sm text-muted" aria-live="polite">{list.length} source{list.length > 1 ? "s" : ""} sur {store.sources.length} · {store.sources.filter((s) => s.primary).length} primaires.</p>
      {list.length === 0 ? <Empty>Aucune source ne correspond à cette recherche.</Empty> : (
        <ul className="mt-3 max-h-[36rem] divide-y divide-line overflow-y-auto rounded-md border border-line bg-surface">
          {list.map((s) => (
            <li key={s.id}><button type="button" onClick={() => openSource(s.id)} className="grid w-full gap-x-4 gap-y-0.5 px-4 py-3 text-left hover:bg-surface-2 md:grid-cols-[6rem_1fr_auto]">
              <span className="font-mono text-xs text-muted md:pt-0.5">{s.id}</span>
              <span className="min-w-0"><span className="block text-sm font-medium">{s.title}</span><span className="block text-xs text-muted">{s.organisation}{s.published ? ` · ${frDate(s.published, true)}` : ""}</span></span>
              <span className="flex items-start gap-1.5"><span className="tag">{CATEGORY_LABEL[s.category]}</span>{!s.primary && <span className="tag">Secondaire</span>}</span>
            </button></li>
          ))}
        </ul>
      )}
      <div className="mt-4"><Note>Aucune copie archivée n'a encore été créée : le champ existe dans chaque fiche et reste à remplir. Les adresses du registre sont contrôlées chaque semaine ; les liens à revoir sont signalés publiquement dans le dépôt du projet.</Note></div>
    </Section>
  );
}
