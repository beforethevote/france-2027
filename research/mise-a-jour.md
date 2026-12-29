# Mise à jour hebdomadaire

Rythme : chaque vendredi à 18 h (heure de Paris). Du 1er mars 2027 au second tour (25 avril 2027), aussi le mardi.

Personne ne publie sans relecture : la mise à jour est proposée sous forme de *pull request* ; la publication a lieu à la fusion dans `main`.

## Déroulé

1. Vendredi 14:00 UTC : GitHub Actions contrôle les liens du registre et met à jour le ticket « Liens des sources à revoir ».
2. Vendredi vers 18 h (heure de Paris) : la mise à jour est préparée sur une branche `maj/AAAA-MM-JJ` (voir la liste ci-dessous), avec `npm run refresh` pour savoir quoi revérifier.
3. `npm run validate && npm test && npm run build` doivent passer.
4. Une *pull request* est ouverte avec le compte rendu (modèle plus bas).
5. Relecture humaine, puis fusion : le site est republié automatiquement.
6. Message de fin de passage (demandé par le responsable du site, à chaque mise à jour, même sans nouveauté) : un message en anglais qui commence par « France 2027 update ready for review » (ou « France 2027: nothing new this time »), avec le lien de la *pull request*, le nombre de changements, ce qui demande un arbitrage, la durée du passage et une **estimation du coût**. Pour le coût : compter ses appels d'outils, recherches et pages lues ; estimer les jetons d'entrée relus sur tout le passage (environ la somme de la taille du contexte à chaque étape, surtout en cache) et les jetons de sortie ; donner une fourchette en équivalent API aux prix de Claude Opus 5.5 (4 $ par million en entrée hors cache, 0,20 $ en cache, 20 $ en sortie). Préciser que c'est une estimation, que le passage consomme l'abonnement Claude sans facture séparée, et que GitHub Actions est gratuit sur ce dépôt public.
7. Une semaine sautée ne casse rien : le site continue d'afficher la date de l'état des données.

## Versions archivées

À chaque publication, le workflow « Publication » regarde la date de la dernière entrée de `data/changelog.json`. Si aucune version n'existe encore pour cette date, il crée une version GitHub (*release*) `donnees-AAAA-MM-JJ` avec deux fichiers : `site-AAAA-MM-JJ.zip` (le site tel que publié) et `donnees-AAAA-MM-JJ.zip` (le dossier `data/`). Il remet ensuite en ligne chaque version sous `/archives/AAAA-MM-JJ/`, avec un bandeau « Version archivée » et une balise qui l'exclut des moteurs de recherche, et une page `/archives/` qui les liste. Le journal du site renvoie vers la version de chaque date.

- Une version n'est créée qu'une fois, à la première publication d'une date de données, puis n'est plus modifiée. Une correction de mise en page fusionnée ensuite ne la change pas.
- Pas d'entrée au journal, pas de nouvelle version : c'est l'entrée `--log` de chaque mise à jour qui déclenche l'archive.
- Pour retirer une version (par exemple une erreur grave publiée par mégarde), supprimer la *release* et son tag sur GitHub, puis relancer « Publication ». Le signaler dans le journal.
- Un incident sur les archives n'empêche jamais la publication du site : les deux étapes sont marquées `continue-on-error` ; vérifier le résultat du workflow après fusion.

## Quoi revérifier, et quand

| Fichier | Rythme | À vérifier |
|---|---|---|
| `polling.json` | Chaque semaine | Nouvelles enquêtes d'intentions de vote : institut, commanditaire, dates de terrain, échantillon, méthode, hypothèses, notice de la Commission des sondages |
| `candidates.json`, `parties.json` | Chaque semaine | Déclarations, investitures, retraits (statut `retiree` + date, jamais supprimés), soutiens, publication de programme |
| `timeline.json` | Chaque semaine | Événements de campagne datés et sourcés |
| `programmes.json` | Chaque semaine | Programme publié, complété ou modifié |
| `proposals.json`, `questions.json` | Chaque semaine pour les candidats qui ont du nouveau, sinon chaque mois | Positions nouvelles ou modifiées : ajout dans `evolutions`, historique conservé |
| `sources.json` | Sources utilisées dans la semaine : chaque semaine. Liens : contrôle automatique chaque vendredi. Relecture complète : chaque mois | Pages disparues ou modifiées, corrections datées (`--stamp`, `--correct`) |
| `changelog.json` | À chaque mise à jour | Une entrée par mise à jour ; les corrections restent visibles |
| `election.json` | Chaque mois, puis chaque semaine à partir de mars | Dates officielles, parrainages, décisions du Conseil constitutionnel, liste officielle (attendue le 9 mars 2027) |
| `france-indicators.json` | Chaque mois, selon les calendriers de publication INSEE et Eurostat | Inflation (mensuelle), chômage, croissance, dette (trimestriels) |
| `public-finances.json` | Chaque mois, et après chaque loi de finances ou rapport de la Cour des comptes | Déficit, dette, budget |
| `fact-checks.json` | Quand une affirmation le demande | Nouvelle entrée `FC-…` seulement avec des sources lues |
| `institutions.json`, `themes.json` | Chaque trimestre | Contenus stables |
| `research/coverage-report.md`, `research/unresolved-questions.md`, `research/research-log.jsonl` | À chaque mise à jour | Ce qui reste à documenter, une ligne de journal par question traitée |

## Règles qui ne se discutent pas

- Rien d'inventé : aucun chiffre, aucune citation, aucune source, aucune adresse. Une source n'entre au registre que si elle a été ouverte et lue.
- Une position manquante s'affiche exactement « Aucune position documentée à ce jour. » Elle n'est jamais déduite du parti.
- Pas de note, de classement, de score, de pronostic ni de total des chiffrages. Ordre alphabétique partout.
- Ne jamais écrire que le site se met à jour tout seul. La date affichée est celle de la dernière mise à jour relue.
- L'historique se conserve : un retrait ou un changement de position s'ajoute, il n'écrase rien.
- Une source inaccessible se signale dans le compte rendu ; la donnée reste telle quelle.

## Modèle de compte rendu (description de la pull request)

```
## Mise à jour du AAAA-MM-JJ

### Ce qui change
- <fichier> : <changement> — <SRC-xxxx> <lien>

### Corrections
- <SRC-xxxx> : <ancien> → <nouveau> — <lien>

### Non vérifié cette semaine
- <ce qui n'a pas pu être relu, et pourquoi>

### Positions toujours non documentées
- <candidat> : <question>

### Contrôles
- validate : ok · tests : ok · build : ok
```
