# Rapport de couverture

État au 18 décembre 2026. Session initiale du 14 décembre 2026, puis mise à jour du 18 décembre 2026 ; ce rapport dit ce qui a été vérifié et ce qui reste à faire.

## Chiffres clés

| Élément | Nombre |
| --- | --- |
| Sources au registre (toutes ouvertes et lues) | 81, dont 55 primaires |
| Candidatures recensées | 51 : 32 déclarées, 3 investies, 9 potentielles, 7 retirées, 0 validée |
| Fiches détaillées | 8 (Attal, Glucksmann, Le Pen, Lisnard, Mélenchon, Philippe, Retailleau, Villepin) |
| Propositions phares | 38 |
| Questions thématiques | 28, sur les 25 thèmes ; 156 positions sourcées |
| Indicateurs | 23 (8 séries annuelles 2005–2025, 9 comparaisons européennes) |
| Recoupements d'affirmations | 11 |
| Tableaux de sondage | 7 (5 enquêtes, 26 hypothèses ou duels) |
| Événements de chronologie | 23 |

## Vérifié

- **Calendrier et règles** : dates du scrutin, parrainages, inscription, procuration, plafonds de dépenses, temps de parole (Service-Public, info.gouv.fr, Toute l'Europe, LCP). Constitution : articles 5 à 16, 20, 24, 34, 39, 45, 47, 49, 52, 55, 61, 72 relus sur Légifrance.
- **Candidatures** : statut et date pour 51 personnes, recoupés entre LCP, Toute l'Europe, Public Sénat et Wikipédia.
- **Situation de Marine Le Pen** : décisions de justice et calendrier (Public Sénat, 2 novembre, 11 et 16 décembre 2026 ; Le Club des juristes, 17 décembre 2026).
- **Programmes** : sites et documents de campagne des huit candidats détaillés, lus directement ; série « Europe » de Toute l'Europe pour sept d'entre eux.
- **Statistiques** : Insee, Eurostat (API), COR, Cour des comptes, SSMSI, Citepa, Douanes, Service-Public.
- **Sondages** : Ipsos bva (rapport complet), Odoxa (notice) et Ifop-Fiducial (rapport, 9e vague, 14-16 décembre) de décembre 2026.

## Incomplet

- **43 fiches essentielles** : statut et dates seulement. Programmes publiés mais non analysés : Clara Egger, Juan Branco ; Marine Tondelier (retirée).
- **Programmes partiellement lus** : livre de Jean-Luc Mélenchon (sommaire et compte rendu de LCP, pas le texte intégral) ; PDF de Gabriel Attal (pages citées) ; 258 propositions de Dominique de Villepin (une douzaine relevées) ; projet de Bruno Retailleau (6 thèmes « à venir » sur le site) ; pages thématiques d'Édouard Philippe (2 sur 18 lues en détail).
- **Analyse en six dimensions** : toutes les propositions n'ont pas les six angles renseignés ; les cases vides affichent « Non analysé dans cette version ».
- **Bilan des candidats** : fonctions citées par les sources seulement ; ni votes, ni HATVP, ni financement.
- **Indicateurs** : 15 sur 23 sans série annuelle régulière ; 14 sans comparaison européenne ; Royaume-Uni absent ; chômage du T3 2026 connu par le seul titre de la publication ; bilan électrique repris d'une source secondaire.
- **Sondages** : pas d'historique ; enquêtes de juillet 2026 reprises de Wikipédia.
- **Droit** : articles 88-1 et 89 non relus ; conformité européenne des mesures rapportée d'après Toute l'Europe, sans lecture des traités.
- **Archivage** : aucune copie archivée des sources ; contrôle automatique des liens impossible depuis l'environnement de fabrication (requêtes sortantes bloquées).
- **Portraits** : 44 sur 51, sous licence libre (Wikimedia Commons). Manquent : Augustin Billetdoux, Joël Chevé, Christian Collovati, Selma Labib, Jean-François Legendre, Mira Markovic, Benoît Mathieu.

## À chercher ensuite (par priorité)

1. Programmes de Fabien Roussel, Éric Zemmour, Nathalie Arthaud, Nicolas Dupont-Aignan, Clara Egger, Juan Branco, puis des autres candidatures déclarées.
2. Programme complet de Marine Le Pen et de Raphaël Glucksmann dès publication ; contre-budget du RN à la source.
3. Issue de la primaire de la droite et du centre (janvier 2027) ; décision de la Cour de cassation (QPC non transmises le 16 décembre 2026 ; audience du 4 mars 2027, arrêt attendu début avril).
4. Chiffrages indépendants (Institut Montaigne, OFCE, IPP, Rexecode) quand ils paraîtront.
5. Rubriques de vérification de la presse (Les Décodeurs, AFP Factuel, CheckNews, Les Surligneurs).
6. Indicateurs manquants : éducation (PISA, dépense par élève), défense (% du PIB), prix du logement et de l'énergie, dépense publique par fonction (COFOG), contribution nette au budget européen, durée annuelle du travail, protection sociale en % du PIB.
7. Comparaisons avec le Royaume-Uni (ONS, OCDE).
8. Accord de coalition LFI–Écologistes (document repéré, non ouvert).
9. Notices de la Commission des sondages ; historique des enquêtes.
10. Votes au Parlement, déclarations HATVP, comptes de campagne.
11. Liste officielle des candidats (attendue le 16 mars 2027) : passage au statut « validée ».
12. Portraits manquants ou de qualité insuffisante : les demander aux équipes de campagne.

## Contrôles exécutés

- `npm run validate` : 0 erreur, 0 avertissement.
- `npm test` : 41 tests réussis (calculateurs, filtres, comparateur, recherche, tendances, carnet, schémas et intégrité).
- `tsc --noEmit` et `vite build` : réussis.
- Contrôle visuel du site construit (bureau 1440 px en clair, mobile 390 px en sombre) : pas de débordement horizontal, pas d'erreur en console ; recherche, panneaux, comparateur, carnet et stockage local testés.
- Non exécutés : contrôle des liens (réseau bloqué), audit d'accessibilité outillé, test sur Safari et Firefox.
