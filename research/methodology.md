# Méthode

Version du 14 décembre 2026.

## Principes

1. **Les faits avant les opinions.** Le site décrit ; il ne recommande pas.
2. **Mêmes exigences pour tous.** Une seule fiche type par candidat, huit rubriques identiques par proposition, six angles d'analyse identiques.
3. **Rien d'inventé.** Chaque chiffre, citation, date ou position renvoie à une source du registre, ouverte et lue pendant la session de recherche. Aucune adresse n'est devinée ou reconstruite.
4. **Les manques sont visibles.** Formule fixe : « Aucune position documentée à ce jour. » Pour un champ : « Non précisé dans les sources consultées. »
5. **Pas de déduction.** La position d'un candidat ne se déduit ni de son parti, ni de ses positions passées, ni de celles de ses alliés.
6. **Pas de notation.** Ni classement, ni score, ni pourcentage de faisabilité, ni compatibilité, ni prévision électorale.

## Nature des informations

| Nature | Comment elle est signalée |
| --- | --- |
| Fait établi | Source officielle ou statistique publique citée |
| Promesse | « Selon le candidat », « le programme annonce » ; marqueur « Chiffrage publié par le candidat » |
| Analyse indépendante | Citée avec son auteur (presse spécialisée, Cour des comptes, COR) |
| Lecture de l'observatoire | Dite comme telle (choix des propositions phares, voie juridique, recoupements) |
| Inconnue | Rubrique « Ce que l'on ne sait pas », « Non analysé dans cette version » |

## Sources

- Hiérarchie : documents officiels et statistique publique ; documents de campagne pour ce que dit un candidat ; presse parlementaire et spécialisée (LCP, Public Sénat, Toute l'Europe) ; Wikipédia uniquement pour recouper, jamais seule sur un point contesté.
- Chaque source porte : identifiant stable, titre, auteur, organisme, adresse, date de publication, date de consultation, catégorie, caractère primaire ou secondaire, extrait, référence précise (page), limites, corrections, historique de vérification.
- Quand deux sources divergent, les deux valeurs sont affichées et l'écart est consigné dans `unresolved-questions.md`.
- Sources non accessibles (lemonde.fr, franceinfo.fr, pages nécessitant JavaScript, certains fichiers) : exclues et listées dans le journal de recherche.

## Candidatures

Cinq statuts : validée par le Conseil constitutionnel (aucune avant mars 2027), déclarée, investie par un parti, potentielle, retirée. Les retraits restent au registre avec leur date. Deux niveaux de fiche : « détaillée » quand des éléments de programme ont été lus à la source (8 candidats), « essentielle » sinon. Ce niveau dépend de la disponibilité des documents, pas de l'importance supposée d'une candidature. Depuis le 29 décembre 2026, la page « Les candidats » présente les fiches détaillées en premier et les fiches essentielles dans une liste plus courte ; l'ordre reste alphabétique dans chaque liste.

## Propositions phares

Retenues parce que le candidat les met lui-même en avant (titre de chapitre, page d'accueil, discours de présentation) ou parce que la presse spécialisée les désigne comme centrales. Cinq au plus ; quatre pour Raphaël Glucksmann et Marine Le Pen, faute de programme complet. Ce choix est une lecture éditoriale, signalée comme telle sur le site.

## Échiquier politique

Aucune coordonnée chiffrée : aucune source consultée n'en fournit, et en produire reviendrait à inventer. Six dimensions, chacune reliée à des questions précises ; les candidats y figurent par ordre alphabétique avec leur position documentée. Les étiquettes de famille politique sont celles des médias consultés, avec leurs divergences.

## Indicateurs

Pour chaque indicateur : définition, unité, période, source, limites, date de vérification. Les écarts à 5, 10 et 20 ans ne sont calculés que sur une série annuelle régulière observée (jamais sur une projection ni sur des points irréguliers). Le Royaume-Uni est absent des comparaisons : il n'est plus couvert par les séries Eurostat utilisées et aucune source comparable n'a été vérifiée.

## Finances publiques

Les montants des programmes ne sont jamais additionnés : périmètres, horizons et méthodes diffèrent. Aucun chiffrage indépendant n'a été trouvé au 14 décembre 2026 ; tous les montants sont ceux des candidats et signalés ainsi.

## Vérifications

Recoupements faits par l'observatoire entre une affirmation et une source publique. Cinq résultats descriptifs : concorde ; périmètre différent ; non vérifié ; chiffrage du candidat sans évaluation indépendante ; chiffres qui ne se recoupent pas dans le document. Pas d'étiquette « vrai/faux ».

## Sondages

Un tableau par enquête et par hypothèse. Pas de moyenne, pas de courbe, pas de projection : les listes testées diffèrent. Marge d'erreur, échantillon, méthode et commanditaires sont affichés quand la notice a été lue ; sinon, la mention « non relevé » apparaît.

## Calculateurs

Uniquement sur des règles documentées. Chaque calculateur affiche règle actuelle, règle proposée, formule, hypothèses, écart, sources et limites. Les paramètres qui ne viennent pas des sources (taux de CSG, taux de TVA actuel) sont présentés comme des hypothèses modifiables.

## Contrôles automatiques

`npm run validate` : schémas Zod de chaque fichier ; toute source citée existe ; toute source est citée ; pas d'identifiant, d'adresse ou de proposition en double ; références croisées (candidats, thèmes, indicateurs, voies) ; cinq propositions phares au plus ; total des hypothèses de sondage à 100. Le build échoue en cas d'erreur.
