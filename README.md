# France 2027 · Comprendre avant de choisir

**Understand before you choose.** Open-source, evidence-based observatory of the 2027 French presidential election. Explore candidates, compare policies, examine promises and verify sources.

Site : **https://beforethevote.github.io/france-2027/**

Observatoire neutre et sourcé de l'élection présidentielle française de 2027 (premier tour le 11 avril, second tour le 25 avril). Site en six pages et un carnet personnel, en français, sans serveur : toutes les données sont des fichiers JSON publics, vérifiés à chaque publication. Chaque information renvoie à sa source ; quand une information manque, c'est écrit. Le site ne note personne et ne recommande aucun vote.

**Mise à jour chaque vendredi à 18 h (heure de Paris)**, et aussi le mardi du 1er mars au second tour. Chaque mise à jour est relue avant publication : rien ne se met à jour automatiquement. La date de l'état des données est affichée sur le site et dans le journal des mises à jour (voir « Mettre à jour »).

## Démarrer

```bash
npm install
npm run dev          # site en local
npm run validate     # schémas, citations, doublons, règles éditoriales
npm test             # calculateurs, filtres, comparateur, carnet, données, jetons de design
npm run tokens       # régénère design-system/tokens.css depuis design-system/tokens.json
npm run design-audit # jetons, valeurs codées en dur, réutilisation des composants, accessibilité
npm run build        # validate + tsc + build dans dist/
```

`dist/` est autonome (chemins relatifs) : il se dépose tel quel sur n'importe quel hébergement statique.

## Organisation

```
data/                 référence unique des contenus (JSON)
  sources.json          registre des sources, identifiants SRC-0001…
  candidates.json       candidatures, statut, programme, évolutions
  parties.json          partis (dérivés des candidatures)
  themes.json           25 thèmes, 6 dimensions de l'échiquier
  questions.json        grandes questions et positions sourcées
  programmes.json       état de publication des programmes
  proposals.json        propositions phares, identifiants PROP-0001…
  public-finances.json  repères budgétaires et engagements par candidat
  france-indicators.json indicateurs, séries, comparaisons
  fact-checks.json      recoupements de l'observatoire, FC-0001…
  polling.json          enquêtes d'opinion, par hypothèse
  election.json         calendrier, règles, informations pratiques
  institutions.json     acteurs et parcours d'une promesse
  timeline.json         chronologie de la campagne
  changelog.json        journal des mises à jour (affiché sur le site)
brand/                identité : BRAND.md, VOICE.md, IMAGERY.md, DESIGN-DECISIONS.md, CHANGELOG.md, logo/, licenses/
design-system/        tokens.json (source unique des jetons), tokens.css (généré), composants, motifs, mouvement, accessibilité, gouvernance
DESIGN.md             résumé du système de design (à lire avant toute modification visible)
AGENTS.md, CLAUDE.md  consignes pour les agents de code
marque.html           page « Marque et système de design » (source dans src/hub/)
research/
  methodology.md        règles éditoriales et méthode
  research-log.jsonl    journal de recherche (une ligne par question)
  coverage-report.md    ce qui est vérifié, incomplet, à chercher
  unresolved-questions.md contradictions et questions ouvertes
  notes-raw.md          notes brutes de la session de recherche
scripts/
  validate-data.ts      contrôle des données (bloque le build en cas d'erreur)
  check-sources.ts      contrôle des liens → research/link-report.json
  refresh-data.ts       aide à la mise à jour manuelle
  seed/                 import initial du 14 décembre 2026 (archive ; ne pas relancer)
src/
  types/schemas.ts      schémas Zod, source des types
  lib/                  données, intégrité, filtres, calculateurs, carnet, export
  components/ charts/ sections/ hooks/ state/
tests/                  vitest
```

## Règles éditoriales (résumé)

- Aucune information, statistique, citation ou adresse inventée. Une source n'entre au registre que si elle a été ouverte et lue.
- Une position manquante s'affiche « Aucune position documentée à ce jour. » Elle n'est jamais déduite du parti.
- Pas de note, de classement, de score de crédibilité, de pourcentage de faisabilité, de pronostic, ni de total des chiffrages.
- Au plus cinq propositions phares par candidat ; moins si moins sont documentées.
- Ordre alphabétique partout ; portraits au même format pour tous, initiales quand aucune photographie libre n'existe.

Détail dans `research/methodology.md`.

## Mettre à jour

Il n'y a pas de mise à jour automatique : chaque donnée est relue à sa source avant d'être publiée. Rythme : chaque vendredi à 18 h (heure de Paris), et aussi le mardi du 1er mars au second tour. Le détail du processus et ce qu'il faut revérifier à chaque passage sont dans [`research/mise-a-jour.md`](research/mise-a-jour.md).

Chaque mise à jour des données reste consultable telle qu'elle a été publiée, sur la page [Versions archivées](https://beforethevote.github.io/france-2027/archives/), et téléchargeable (site et données en zip) dans les [versions GitHub](https://github.com/beforethevote/france-2027/releases). Le fonctionnement est décrit dans `research/mise-a-jour.md`.

1. `npm run refresh` liste les sources consultées il y a plus de 30 jours, les échéances dont la date est passée et l'âge du dernier sondage.
2. Relire les sources, puis modifier les fichiers de `data/`. Nouvelle source : ajouter une entrée avec l'identifiant `SRC-` suivant (ne jamais réutiliser ni renuméroter un identifiant).
3. Dater la vérification : `npm run refresh -- --stamp SRC-0012 "Relue, inchangée"`. Pour une correction : `npm run refresh -- --correct SRC-0012 "Chiffre corrigé : …"` (la correction reste visible dans la fiche de la source).
4. Ajouter une entrée au journal : `npm run refresh -- --log mise_a_jour "Titre" "Détail" --files polling,sources`.
5. `npm run validate && npm test && npm run build`.
6. Ajouter une ligne à `research/research-log.jsonl` et tenir `research/coverage-report.md` à jour.
7. Proposer les changements par une *pull request*. Les contrôles (données, tests, build, audit des dépendances) tournent automatiquement ; une fois la demande relue et fusionnée dans `main`, le site est republié en deux minutes environ. Si un contrôle échoue, la version en ligne reste inchangée.

Ne pas écraser une information historique : une candidature retirée passe au statut `retiree` avec sa date ; une position qui change s'ajoute dans `evolutions`.

`npm run check-sources` contrôle les adresses du registre. Il tourne aussi chaque vendredi après-midi sur GitHub Actions, avant la mise à jour,, qui ouvre un ticket « Liens des sources à revoir » si besoin.

## Contribuer

Une erreur, une source manquante, une position non documentée ? Ouvrez un ticket avec le lien vers la source. Les règles éditoriales ci-dessus s'appliquent à toute contribution : rien n'entre sans source ouverte et lue.

## Limites connues

- Stockage : le carnet de réflexion vit dans `localStorage` (clé `france2027.carnet.v1`). Rien n'est transmis. Si le stockage est refusé, le site l'indique et le carnet dure le temps de la visite.
- Exports : téléchargement natif, sinon copie dans le presse-papiers.
- Impression : pas de bouton (l'impression pilotée par script est bloquée dans certains hébergements) ; la feuille de style d'impression s'applique avec Ctrl/⌘ + P.
- Liens directs : `#section`, `#candidat-<id>`, `#source-SRC-0001`, `#comparer.<id>.<id>`. Selon l'hébergement (page encapsulée), seuls les liens de section peuvent fonctionner.
- Polices : Spectral et Hanken Grotesk, hébergées avec le site (aucune requête vers un service tiers).
- Vie privée : mesure d'audience Google Analytics 4 **soumise au consentement** (recommandations CNIL). Avant un clic sur « Accepter », aucun script tiers n'est chargé et aucun cookie n'est déposé ; « Refuser » est aussi simple qu'« Accepter » ; le choix est gardé 6 mois (`localStorage`, clé `france2027.consentement.v1`) et modifiable en bas de chaque page ; cookies limités à 13 mois, signaux publicitaires désactivés ; les copies sous `/archives/` ne sont pas mesurées. L'identifiant de mesure se règle dans `src/lib/analytics.ts` (vide : pas de mesure, pas de bandeau). La politique de sécurité du contenu n'autorise que les domaines de Google Analytics, et seulement quand un identifiant est renseigné ; tout le reste est servi avec la page.
- Couverture : voir `research/coverage-report.md`.

## Licences

- Code de l'application : [MIT](LICENSE).
- Données (`data/`), documents de recherche (`research/`) et contenus éditoriaux : [CC BY 4.0](LICENSE-CONTENT.md). Les contenus de tiers cités restent à leurs auteurs.
- Polices : SIL Open Font License 1.1.

Sécurité : voir [SECURITY.md](SECURITY.md).
