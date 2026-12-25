import { useEffect, useState } from "react";
import { Note, PortraitCredit, Section } from "@/components/ui";
import { useApp } from "@/state/app";
import { frDate } from "@/lib/format";
import { analyticsEnabled } from "@/lib/analytics";

const TYPE: Record<string, string> = { creation: "Création", ajout: "Ajout", mise_a_jour: "Mise à jour", correction: "Correction", retrait: "Retrait" };

export function Journal() {
  const { store } = useApp();
  const log = [...store.changelog].sort((a, b) => b.date.localeCompare(a.date));
  // Liste des versions archivées, produite à la publication (absente en développement et dans les versions archivées elles-mêmes).
  const [archived, setArchived] = useState<Set<string>>(new Set());
  useEffect(() => {
    fetch("./archives/index.json").then((r) => (r.ok ? r.json() : [])).then((l: { date: string }[]) => setArchived(new Set(l.map((x) => x.date)))).catch(() => {});
  }, []);
  return (
    <Section id="journal" title="Journal des mises à jour" lead={<p>Les données sont mises à jour chaque vendredi (le mardi aussi de mars au second tour), après relecture de chaque source. Rien ne se met à jour automatiquement. Chaque modification des données est datée et décrite ici ; une information corrigée n'est pas effacée en silence.{archived.size > 0 && <> Chaque version publiée reste consultable telle quelle : <a className="underline" href="./archives/">versions archivées</a>.</>}</p>}>
      <ol className="space-y-4">
        {log.map((c) => (
          <li key={c.date + c.title} className="card p-5 md:px-7">
            <p className="eyebrow"><time dateTime={c.date}>{frDate(c.date)}</time> · {TYPE[c.type]}</p>
            <h3 className="mt-1 font-serif text-xl font-bold">{c.title}</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-2">{c.details.map((d) => <li key={d}>{d}</li>)}</ul>
            <p className="mt-2 text-xs text-muted">Fichiers concernés : {c.affected.join(", ")}.</p>
            {archived.has(c.date) && <p className="mt-2 text-sm"><a className="underline" href={`./archives/${c.date}/`}>Voir le site tel qu'il était publié avec ces données</a></p>}
          </li>
        ))}
      </ol>
      <div className="mt-4"><Note>Pour actualiser : relancer la recherche, modifier les fichiers du dossier « data », exécuter « npm run refresh » puis « npm run validate », ajouter une entrée à ce journal et republier. La procédure complète figure dans le fichier README du projet.</Note></div>
    </Section>
  );
}

export function Method() {
  const { store } = useApp();
  const n = store.candidates.length, det = store.detailed.length;
  const covered = [
    ["Calendrier et règles du scrutin", "Vérifié sur des sources officielles et la presse spécialisée."],
    ["Recensement des candidatures", `${n} candidatures avec statut, date et sources ; plusieurs dates divergent selon les sources et sont signalées.`],
    ["Programmes", `${det} candidats avec des éléments de programme lus à la source ; ${store.proposals.length} propositions phares et ${store.questions.reduce((a, q) => a + q.positions.length, 0)} positions.`],
    ["Indicateurs", `${store.indicators.length} indicateurs issus de l'Insee, d'Eurostat, du COR, de la Cour des comptes, du SSMSI, du Citepa.`],
    ["Sondages", `${store.polling.polls.length} tableaux issus de quatre enquêtes ; deux lues dans leur notice d'origine.`],
  ];
  const portraits = store.candidates.filter((c) => c.portrait);
  const sansPortrait = store.candidates.filter((c) => !c.portrait);
  const missing = [
    `Programmes des ${store.active.length - det} autres candidatures recensées (fiches essentielles uniquement).`,
    "Chiffrages indépendants des programmes : aucun trouvé à ce jour.",
    "Rubriques de vérification de la presse : non accessibles ; les recoupements sont ceux de l'observatoire.",
    "Votes passés, déclarations d'intérêts et de patrimoine, financement des campagnes.",
    ...(sansPortrait.length ? [`Portraits sous licence libre : il en manque ${sansPortrait.length} (${sansPortrait.map((c) => c.name).join(", ")}).`] : []),
    "Indicateurs d'éducation, de défense, de prix du logement et de l'énergie ; dépense publique par fonction ; comparaisons avec le Royaume-Uni.",
    "Articles 88-1 et 89 de la Constitution : non relus dans le texte.",
    "Copies archivées des sources : pas encore réalisées (les liens, eux, sont contrôlés chaque semaine).",
    "Historique complet des sondages et notices de la Commission des sondages.",
  ];
  return (
    <Section id="methode" title="Méthode et couverture" lead={<p>Comment ce site est fait, ce qu'il couvre, et ce qui lui manque encore.</p>}>
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="font-serif text-xl font-bold">Les règles suivies</h3>
          <ul className="mt-3 space-y-2.5 text-[0.95rem] text-ink-2">
            <li><strong className="text-ink">Rien n'est inventé.</strong> Chaque chiffre, citation ou position renvoie à un document ouvert et lu le {frDate(store.lastUpdate)}.</li>
            <li><strong className="text-ink">Les mêmes rubriques pour tous.</strong> Chaque proposition est décrite avec les mêmes huit champs, chaque candidat avec la même fiche.</li>
            <li><strong className="text-ink">Les manques sont écrits.</strong> « Aucune position documentée à ce jour » signifie que rien n'a pu être lu, pas que le candidat n'a pas d'avis.</li>
            <li><strong className="text-ink">Pas de déduction.</strong> La position d'un candidat n'est jamais tirée de l'étiquette de son parti.</li>
            <li><strong className="text-ink">Pas de note.</strong> Ni classement, ni score de crédibilité, ni pourcentage de faisabilité, ni pronostic.</li>
            <li><strong className="text-ink">Faits, promesses et analyses sont séparés.</strong> Les chiffres des candidats sont signalés comme tels ; les analyses de l'observatoire aussi.</li>
            <li><strong className="text-ink">Ordre alphabétique.</strong> Aucun candidat n'est mis en avant par la mise en page.</li>
          </ul>
          <h3 className="mt-8 font-serif text-xl font-bold">Les cinq statuts de candidature</h3>
          <dl className="mt-3 space-y-2 text-sm text-ink-2">
            <div><dt className="inline font-medium text-ink">Validée par le Conseil constitutionnel : </dt><dd className="inline">figure sur la liste officielle. Aucune avant mars 2027.</dd></div>
            <div><dt className="inline font-medium text-ink">Déclarée : </dt><dd className="inline">la personne a annoncé publiquement sa candidature.</dd></div>
            <div><dt className="inline font-medium text-ink">Investie par un parti : </dt><dd className="inline">désignée par un vote ou une instance de son parti.</dd></div>
            <div><dt className="inline font-medium text-ink">Potentielle : </dt><dd className="inline">évoquée par la presse ou par l'intéressé, sans annonce formelle.</dd></div>
            <div><dt className="inline font-medium text-ink">Retirée : </dt><dd className="inline">candidature abandonnée ; la fiche est conservée avec sa date.</dd></div>
          </dl>
        </div>
        <div>
          <h3 className="font-serif text-xl font-bold">Ce qui est couvert</h3>
          <dl className="mt-3 divide-y divide-line border-y border-line">{covered.map(([k, v]) => <div key={k} className="py-2.5"><dt className="text-sm font-medium">{k}</dt><dd className="text-sm text-ink-2">{v}</dd></div>)}</dl>
          <h3 className="mt-8 font-serif text-xl font-bold">Ce qui manque encore</h3>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-2">{missing.map((m) => <li key={m}>{m}</li>)}</ul>
        </div>
      </div>
      <div className="mt-8 max-w-3xl">
        <h3 className="font-serif text-xl font-bold">Vie privée et mesure d'audience</h3>
        {analyticsEnabled() ? (
          <div className="mt-3 space-y-2 text-sm text-ink-2">
            <p>Le site utilise Google Analytics 4 pour compter les visites et savoir quelles pages sont lues, <strong className="text-ink">seulement si vous l'acceptez</strong>. Tant que vous n'avez pas cliqué sur « Accepter », aucun script de Google n'est chargé et aucun cookie n'est déposé. Refuser ne change rien au site.</p>
            <p>Si vous acceptez, Google reçoit les pages vues, le type d'appareil et de navigateur, la langue et une localisation approximative (ville), et dépose des cookies « _ga » valables 13 mois au plus. Google Analytics ne conserve pas les adresses IP. Les données peuvent être traitées aux États-Unis, dans le cadre du Data Privacy Framework UE–États-Unis. Les signaux publicitaires et le partage pour la publicité sont désactivés. L'observatoire ne voit que des chiffres agrégés.</p>
            <p>Votre choix est gardé 6 mois dans ce navigateur, puis redemandé. Vous pouvez le changer à tout moment avec le lien « Changer mon choix » en bas de chaque page ; un refus efface les cookies de mesure. Les copies archivées du site ne sont pas mesurées.</p>
            <p>Le carnet de réflexion et le choix du thème restent dans votre navigateur (stockage local) et ne sont jamais transmis.</p>
          </div>
        ) : (
          <p className="mt-3 text-sm text-ink-2">Pas de mesure d'audience, pas de cookie. Le carnet de réflexion et le choix du thème restent dans votre navigateur (stockage local) et ne sont jamais transmis.</p>
        )}
      </div>
      <details className="mt-8 border-y border-line py-3">
        <summary className="cursor-pointer font-serif text-xl font-bold">Crédits des {portraits.length} portraits</summary>
        <p className="mt-3 max-w-3xl text-sm text-ink-2">Les photographies viennent de Wikimedia Commons. Toutes ont été recadrées, détourées et passées en noir et blanc, sans retouche du visage. Chaque portrait modifié reste sous la licence de sa photographie d'origine.</p>
        <ul className="mt-3 gap-x-8 text-sm text-ink-2 md:columns-2">{portraits.map((c) => <li key={c.id} className="mb-2 break-inside-avoid"><strong className="text-ink">{c.name}</strong> : <PortraitCredit c={c} /></li>)}</ul>
      </details>
      <div className="mt-6"><Note>Une erreur, une source à ajouter ? Les données sont de simples fichiers JSON, exportables depuis le registre des sources. Le rapport de couverture complet et le journal de recherche sont livrés avec le projet (dossier « research »).</Note></div>
    </Section>
  );
}
