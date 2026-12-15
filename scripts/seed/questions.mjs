// Thèmes, questions et positions documentées. Une position absente s'affiche « Aucune position documentée à ce jour. »
export const THEMES = [
  ["pouvoir-achat", "Pouvoir d'achat", "Salaires, inflation, Smic, prix"], ["fiscalite", "Fiscalité", "Revenu, patrimoine, entreprises, TVA"],
  ["finances-publiques", "Finances publiques", "Dette, déficit, dépenses, recettes"], ["retraites", "Retraites", "Âge légal, durée de cotisation, financement"],
  ["travail", "Travail", "Emploi, chômage, temps de travail"], ["entrepreneuriat", "Entrepreneuriat", "PME, indépendants, normes"],
  ["industrie", "Industrie", "Réindustrialisation, commerce, innovation"], ["immigration", "Immigration", "Asile, titres de séjour, frontières"],
  ["securite", "Sécurité", "Police, justice, délinquance"], ["sante", "Santé", "Hôpital, médecins, accès aux soins"],
  ["education", "Éducation", "École, enseignants, universités"], ["logement", "Logement", "Construction, loyers, propriété"],
  ["famille", "Famille", "Allocations, garde d'enfants, natalité"], ["ecologie", "Écologie", "Climat, biodiversité, transition"],
  ["energie", "Énergie", "Nucléaire, renouvelables, prix"], ["agriculture", "Agriculture", "Revenus, normes, souveraineté alimentaire"],
  ["transports", "Transports", "Automobile, train, avion"], ["europe", "Europe", "Union européenne, traités, souveraineté"],
  ["defense", "Défense", "Armées, OTAN, budget militaire"], ["politique-etrangere", "Politique étrangère", "Diplomatie, Ukraine, conflits"],
  ["institutions", "Institutions", "Constitution, référendum, Parlement"], ["libertes", "Libertés publiques", "Droits fondamentaux, vie privée"],
  ["numerique", "Numérique et IA", "Intelligence artificielle, régulation"], ["protection-sociale", "Protection sociale", "Prestations, solidarité"],
  ["territoires", "Territoires", "Ruralité, outre-mer, décentralisation"],
].map(([id, label, scope]) => ({ id, label, scope }));

const Q = [];
// q(id, theme, text, context, contextSources, indicatorIds, positions)  position = [cand, summary, [measures], [sources]]
const q = (id, theme, text, context, contextSources, indicators, positions) => Q.push({ id, theme, text, context, contextSources, indicators, positions });

q("q-age-retraite", "retraites", "À quel âge pourra-t-on partir à la retraite ?",
  "La réforme de 2023, qui portait l'âge légal à 64 ans, est suspendue jusqu'en 2028 par la loi de financement de la sécurité sociale pour 2026. L'âge légal va de 62 ans 9 mois (personnes nées en 1964) à 63 ans 9 mois (nées en 1968), puis 64 ans à partir de la génération 1969. Le COR projette un déficit du système de 0,2 % du PIB en 2030 et de 2,4 % en 2070.",
  ["sp_retraite", "cor"], ["retraites-solde", "retraites-depenses"], [
  ["attal", "Supprimer l'âge légal : le départ dépendrait de la seule durée de cotisation.", ["Suppression de l'âge légal (programme, p. 50)", "Durée de cotisation requise : non précisée dans la partie lue"], ["att_pdf"]],
  ["le-pen", "Départ entre 60 et 62 ans selon l'âge d'entrée dans la vie active ; abrogation de la réforme de 2023 au 1er janvier 2028.", ["40 annuités pour un début avant 20 ans, 42 après 23 ans", "Taux plein maintenu à 67 ans", "Décote portée à 5 % par trimestre manquant"], ["ps_lep_retr"]],
  ["lisnard", "Porter l'âge légal à 65 ans, présenté comme « un impératif national urgent ».", ["Âge légal à 65 ans (calendrier non précisé)", "Minimum vieillesse de 1 000 € par mois"], ["lis_amb"]],
  ["melenchon", "Revenir à 60 ans à taux plein avec 40 annuités.", ["« droit à la retraite à 60 ans à taux plein pour 40 annuités de cotisations »", "Rétablissement progressif, calendrier non précisé"], ["lcp_mel"]],
  ["philippe", "65 ans et 45 ans de cotisation, atteints progressivement en moins de dix ans.", ["Âges de 55, 60 et 62 ans maintenus pour handicap, incapacité et invalidité", "« Un Français sur trois pourra partir avant 65 ans »"], ["phi_ret"]],
  ["retailleau", "Départ possible dès 63 ans ; taux plein garanti à 65 ans au lieu de 67.", ["14.01 « Pouvoir partir dès 63 ans, à 65 ans pour un taux plein garanti. »", "14.02 « Supprimer le couperet des 67 ans »"], ["ret_retr"]],
  ["villepin", "Un système « à trois étages obligatoires » ; aucun âge indiqué sur la page consultée.", ["Prop. 162"], ["vil_prog"]],
]);
q("q-capitalisation", "retraites", "Faut-il introduire une part de capitalisation ?",
  "Le système français repose principalement sur la répartition : les cotisations des actifs financent les pensions versées la même année. Les dépenses de retraite représentaient 422 Md€ en 2025 (14,1 % du PIB).",
  ["cor"], ["retraites-depenses"], [
  ["attal", "Oui : un compte de capitalisation ouvert à la naissance, abondé de 1 000 € par l'État.", ["Projection du candidat : 173 000 € à 65 ans avec 50 € par mois dès 23 ans à 6 % par an", "La moitié de l'intéressement et de la participation orientée vers l'épargne retraite"], ["att_pdf", "att_sal"]],
  ["le-pen", "Oui : un second pilier obligatoire et universel, d'abord pour les 52 ans et moins.", ["Objectif d'un fonds de « quasi 900 milliards d'euros en une génération »", "Mécanisme non détaillé"], ["ps_lep_retr"]],
  ["lisnard", "Oui : bascule progressive jusqu'à « environ 40% » des pensions.", ["Environ huit tranches, 116 Md€ d'actifs", "Agence publique unique"], ["lis_amb"]],
  ["melenchon", "Non : supprimer les avantages fiscaux de la capitalisation pour financer la répartition.", [], ["lcp_mel"]],
  ["philippe", "Oui, en complément : capitalisation collective pour tous les salariés, sans remplacer la répartition.", ["« 500 € par l'État dès le premier emploi »", "Plan d'épargne retraite ouvert à chaque Français"], ["phi_ret"]],
  ["retailleau", "Oui : « Donner à chaque salarié un capital pour sa retraite. »", ["14.06 capital retraite", "14.07 épargne retraite volontaire préservée"], ["ret_retr"]],
  ["villepin", "Trois étages obligatoires, sans précision sur la part de capitalisation.", ["Prop. 162"], ["vil_prog"]],
]);
q("q-salaires", "pouvoir-achat", "Que proposent-ils pour les salaires et le Smic ?",
  "Le Smic net est de 1 477,93 € par mois depuis le 1er juin 2026. Les prix ont augmenté de 2,8 % sur un an en novembre 2026, tirés par l'énergie (+18,6 %). Le pouvoir d'achat par unité de consommation a progressé de 13,4 % entre 2005 et 2025.",
  ["sp_smic", "insee_ipc", "insee_d_pa"], ["smic", "inflation", "pouvoir-achat"], [
  ["attal", "Supprimer la CSG sur les revenus d'activité, jusqu'à 270 € nets de plus par mois.", ["Exemple : +270 € par mois pour 2 200 € net", "Coût annoncé : 40 à 50 Md€, financé par des économies sociales", "Objectif : +50 % de salaires en dix ans"], ["att_sal", "att_pdf"]],
  ["melenchon", "Porter immédiatement le Smic à 1 700 € net.", ["Point d'indice et APL : +10 %", "Écart maximal de salaires de 1 à 20"], ["lcp_mel"]],
  ["philippe", "« Augmenter le salaire net des actifs en baissant la dépense sociale », sans montant chiffré.", [], ["phi_ret"]],
  ["retailleau", "« Rendre 500 euros par an à tous les salariés » et exonérer les heures supplémentaires de cotisations.", ["03.01 et 03.02", "03.03 revenu d'incitation à la reprise d'emploi"], ["ret_trav"]],
  ["villepin", "« Redistribuer des actionnaires vers les salariés », sans chiffre.", ["Prop. 105"], ["vil_prog"]],
]);
q("q-prix-energie", "energie", "Comment faire baisser la facture d'énergie ?",
  "Les prix de l'énergie ont augmenté de 18,6 % sur un an en novembre 2026. En 2021, 4,8 millions de ménages (17,4 %) étaient en situation de vulnérabilité énergétique.",
  ["insee_ipc", "insee_d_terr"], ["inflation"], [
  ["attal", "Un mégawattheure à 75 € pour les ménages, soit environ 200 € d'économies par an pour une famille de quatre selon le candidat.", [], ["att_pdf"]],
  ["le-pen", "TVA à 5,5 % sur l'énergie et prix de l'électricité fixé au niveau national.", ["Renégociation des règles européennes de formation des prix"], ["lep_brux", "te_lep"]],
  ["lisnard", "Sortir le nucléaire des règles européennes pour stabiliser les prix.", [], ["te_lis"]],
  ["melenchon", "« Sortie coordonnée » du marché européen de l'électricité.", [], ["te_mel"]],
  ["philippe", "Baisse du prix de l'électricité pour l'industrie ; soutien aux véhicules électriques d'occasion.", [], ["phi_prog"]],
]);
q("q-patrimoine", "fiscalite", "Faut-il taxer davantage les hauts patrimoines et les successions ?",
  "L'indice de Gini des niveaux de vie après redistribution est passé de 0,274 en 1996 à 0,302 en 2024. Début 2024, la moitié la mieux dotée des ménages détenait 93 % du patrimoine brut.",
  ["insee_d_pa"], ["gini"], [
  ["attal", "Non : aucune hausse d'impôt sur l'héritage ; donations facilitées.", ["Jusqu'à 100 000 € de donation par grand-parent sans impôt", "Fiscalité des petits-enfants alignée sur celle des enfants"], ["att_pdf"]],
  ["glucksmann", "Oui : contribution exceptionnelle d'un an sur les plus hauts patrimoines.", ["Recette attendue par le candidat : 50 Md€", "Seuil et taux non précisés"], ["glu_200"]],
  ["melenchon", "Oui : ISF avec volet climatique, héritage plafonné à 12 M€, taxe Zucman.", ["Impôt sur le revenu à 14 tranches", "Fin de la flat tax"], ["lcp_mel"]],
  ["philippe", "« Ne créer aucun nouvel impôt pendant cinq ans. »", [], ["phi_cp"]],
  ["villepin", "Oui : rétablir l'impôt sur la fortune « suivant un barème proche de celui de 2016 ».", ["Prop. 010"], ["vil_prog"]],
]);
q("q-impots-entreprises", "fiscalite", "Quelle fiscalité pour les entreprises ?",
  "Les recettes publiques représentaient 52,2 % du PIB en France en 2025, contre 46,3 % dans l'Union européenne.",
  ["es_rev"], ["recettes"], [
  ["attal", "Une « loi de paix fiscale et normative » sur cinq ans.", [], ["att_pdf"]],
  ["le-pen", "Au niveau européen : taux unique d'impôt sur les sociétés de 20 à 25 % pour les grandes entreprises.", [], ["lep_brux"]],
  ["lisnard", "Suppression de la C3S et, le cas échéant, de la CVAE (11,5 Md€).", ["Impôts de production ramenés de 2 % à 1 % du PIB"], ["lis_amb"]],
  ["melenchon", "Une « cotisation sociale » élargie aux revenus du capital.", [], ["lcp_mel"]],
  ["philippe", "50 Md€ d'impôts de production en moins.", [], ["phi_prog"]],
  ["villepin", "Passer de « plus de 400 taxes à seulement neuf impôts ».", ["Prop. 048"], ["vil_prog"]],
]);
q("q-deficit", "finances-publiques", "Quelle trajectoire pour le déficit et la dette ?",
  "Le déficit public a atteint 5,1 % du PIB en 2025 (152,5 Md€) et la dette 119,0 % du PIB fin juin 2026. La charge d'intérêts passe de 65,7 Md€ en 2025 à 77,4 Md€ en 2026. Selon la Cour des comptes, il manquait 89,6 Md€ en 2025 pour simplement stabiliser la dette.",
  ["cdc", "insee_dette"], ["deficit", "dette", "interets"], [
  ["attal", "Sous 3 % avant 2032, équilibre en 2037 ; 150 Md€ d'économies sur le quinquennat.", ["Deux tiers de l'effort sur les dépenses sociales", "Règle d'or par référendum, effective en 2037", "100 000 postes de fonctionnaires en moins"], ["att_pdf", "te_att"]],
  ["glucksmann", "Stabiliser la dette en 2032, tout en investissant 200 Md€ sur cinq ans.", [], ["glu_200"]],
  ["le-pen", "Le contre-budget du RN met en avant plus de 11 Md€ d'économies sur la contribution européenne ; pas de trajectoire complète dans les sources consultées.", [], ["te_lep"]],
  ["lisnard", "« Réduction drastique des dépenses publiques », sans montant sur les pages consultées.", [], ["lis_prog"]],
  ["melenchon", "Geler la part de la dette publique française détenue par la BCE ; suspendre la règle des 3 %.", ["Financement direct par la BCE : interdit par l'article 123 du TFUE, selon Toute l'Europe"], ["lcp_mel", "te_mel"]],
  ["philippe", "Sous 2,5 % du PIB en fin de quinquennat, « près de 150 milliards d'économies ».", ["Règle d'or par référendum", "250 000 postes en moins", "Moitié de l'effort sur la dépense sociale"], ["phi_cp"]],
  ["retailleau", "Trajectoire de 197 Md€, dont 146 Md€ pour réduire le déficit ; règle d'or.", ["Les sous-totaux affichés ne se recoupent pas"], ["ret_cp"]],
  ["villepin", "« Une trajectoire réaliste pour passer sous les 3 % de déficits ».", ["Prop. 001 et 002"], ["vil_prog"]],
]);
q("q-chomage", "travail", "Que deviennent l'assurance chômage et les aides sociales ?",
  "Le taux de chômage est de 8,2 % au troisième trimestre 2026 (+0,4 point sur un an). Le taux d'emploi des 15-64 ans a atteint 69 % en 2025, un niveau inédit depuis 1975.",
  ["insee_chom", "insee_d_emp"], ["chomage"], [
  ["attal", "Indemnisation limitée à 15 mois ; 8 mois de cotisation pour ouvrir des droits.", ["Travail le dimanche et le 1er mai sur la base du volontariat"], ["att_pdf"]],
  ["lisnard", "Contrat de travail unique fusionnant CDI et CDD ; charges négatives pour l'embauche d'allocataires du RSA de longue durée.", [], ["lis_amb"]],
  ["melenchon", "« Garantie d'autonomie » au niveau du seuil de pauvreté (1 337 €).", [], ["lcp_mel"]],
  ["philippe", "Chômage plafonné à 12 mois pour les moins de 50 ans ; trois jours de carence pour tous ; 30 % d'allocataires du RSA en moins.", [], ["phi_cp"]],
  ["retailleau", "« Plafonner les aides sociales à 70 % du SMIC » ; réduire les durées et plafonner les allocations chômage.", ["03.05 et 03.06"], ["ret_trav"]],
]);
q("q-normes", "entrepreneuriat", "Comment alléger les normes et les charges des entreprises ?",
  "Le coût horaire du travail était de 44,7 € en France en 2025, contre 45,7 € en Allemagne et 34,7 € en moyenne dans l'Union.",
  ["insee_d_comm"], [], [
  ["attal", "Statut « Auto-TPE » pour la première embauche ; réponse de l'administration en deux mois au plus.", [], ["att_sal", "att_pdf"]],
  ["le-pen", "Supprimer « des milliers de sur-normes ».", [], ["te_lep"]],
  ["lisnard", "« Choc massif de dérégulation » ; fin des surtranspositions.", [], ["lis_prog", "te_lis"]],
  ["philippe", "Zéro nouvelle norme et zéro surtransposition ; suppression du code de la commande publique.", [], ["phi_prog", "te_phi"]],
  ["retailleau", "Autorité indépendante d'évaluation des normes dotée d'un droit de veto ; loi organique contre la surtransposition.", [], ["te_ret"]],
]);
q("q-industrie", "industrie", "Comment protéger et relancer l'industrie ?",
  "Le déficit commercial s'établit à 65,2 Md€ en 2025. La part de la France dans les exportations mondiales de biens est passée de 5,1 % en 2000 à 2,6 % en 2025.",
  ["insee_d_comm"], ["commerce"], [
  ["attal", "Droits de douane européens sur les produits chinois vendus à perte ; opposition à l'accord UE-Mercosur.", [], ["te_att"]],
  ["glucksmann", "« Buy European Act » pour la défense, le vert et le numérique.", [], ["te_glu"]],
  ["le-pen", "« Préférence territoriale » dans la commande publique.", ["Contraire au principe européen de non-discrimination, selon Toute l'Europe"], ["te_lep"]],
  ["lisnard", "Loi européenne inspirée du « Buy American » ; clauses miroirs obligatoires.", [], ["te_lis"]],
  ["melenchon", "Moratoire sur la libre circulation illimitée des marchandises et des capitaux ; taxe kilométrique aux frontières.", [], ["lcp_mel", "te_mel"]],
  ["philippe", "Protéger le marché européen de la concurrence chinoise ; « Buy European Tech Act ».", [], ["te_phi"]],
  ["villepin", "« Buy European Act ».", ["Prop. 091"], ["vil_prog"]],
]);
q("q-immigration", "immigration", "Quel niveau d'immigration légale et quelles règles ?",
  "La France compte 8,0 millions d'immigrés en 2025, soit 11,6 % de la population. 377 000 premiers titres de séjour ont été délivrés en 2025 (études : 117 000 ; famille : 91 000 ; humanitaire : 88 000 ; économique : 51 000) et 152 904 demandes d'asile déposées. Rapportée à sa population, la France est au 22e rang de l'Union pour les premiers titres.",
  ["insee_d_imm"], ["immigres", "titres"], [
  ["attal", "Quotas votés par le Parlement et système à points.", ["Regroupement familial après 24 mois de présence au lieu de 18", "3 000 places de rétention en plus d'ici 2030", "Opposé aux centres de retour dans des pays tiers"], ["att_pdf", "te_att"]],
  ["glucksmann", "Force européenne de sauvetage en mer, fin de l'externalisation de l'asile ; volet national non dévoilé.", [], ["te_glu"]],
  ["le-pen", "Frontières extérieures de l'Union renforcées ; volet national non documenté dans les sources consultées.", [], ["te_lep", "lep_brux"]],
  ["lisnard", "Primauté du droit national en matière migratoire dans la Constitution ; rétention portée à 24 mois.", ["Asile traité dans les consulats", "Dérogation européenne de type danois"], ["te_lis"]],
  ["melenchon", "Refus du Pacte européen sur la migration et l'asile et du règlement retour.", [], ["te_mel"]],
  ["philippe", "Diviser par deux l'immigration légale ; moratoire sur le regroupement familial.", ["Dénonciation de l'accord de 1968 avec l'Algérie", "« Verrou Schengen »"], ["phi_prog", "te_phi"]],
  ["retailleau", "Quotas fixés par la loi ; suppression du droit du sol ; prestations sociales après cinq ans de séjour et de travail.", ["Entrées d'étudiants divisées par deux", "Dépenses de contrôle portées de 1,6 à environ 4 Md€ par an"], ["ret_proj", "te_ret"]],
  ["villepin", "Spécialiser la moitié des centres de rétention ; autorité indépendante d'information sur les migrations.", ["Prop. 054 et 057"], ["vil_prog"]],
]);
q("q-justice", "securite", "Quelles réponses pénales et quels moyens pour la sécurité ?",
  "En 2025, les services ont enregistré 975 victimes d'homicide (stable), 472 400 victimes de violences physiques (+5 %) et 211 600 cambriolages de logement (-3 %). Ces chiffres mesurent la délinquance enregistrée, pas l'ensemble des faits subis.",
  ["ssmsi"], ["homicides"], [
  ["attal", "Travaux d'intérêt général exécutés en trois mois ; 3 000 magistrats et greffiers recrutés ; suppression du juge d'application des peines.", ["47 000 réservistes sur la voie publique"], ["att_pdf"]],
  ["lisnard", "« Plan massif » pour la police sur dix ans, sans montant.", [], ["lis_amb"]],
  ["philippe", "Peines planchers rétablies ; courtes peines dès la première infraction ; 30 000 places de prison.", ["État d'urgence contre le narcotrafic", "Amendes prélevées sur les prestations sociales"], ["phi_prog"]],
]);
q("q-soins", "sante", "Comment améliorer l'accès aux soins ?",
  "La France compte 242 200 médecins en activité au 1er janvier 2026. L'accessibilité aux généralistes varie de 1 à 4,3 entre les territoires les moins et les mieux dotés. La dépense courante de santé atteint 353 Md€ en 2025 (11,8 % du PIB).",
  ["insee_d_sante"], ["medecins"], [
  ["attal", "20 000 assistants médicaux de plus et 3 000 docteurs juniors dans les territoires sous-dotés.", ["Vaccination contre les papillomavirus obligatoire de 11 à 14 ans"], ["att_pdf"]],
  ["philippe", "Chaque médecin exerce une semaine par an dans une zone sous-dotée ; pas de baisse des dépenses de santé.", [], ["phi_prog", "phi_cp"]],
  ["villepin", "Plafonner le reste à charge annuel selon le revenu.", ["Prop. 126"], ["vil_prog"]],
]);
q("q-ecole", "education", "Que proposent-ils pour l'école et les enseignants ?",
  "Aucune statistique officielle sur l'éducation n'a encore été relevée dans cette version (voir le rapport de couverture).", [], [], [
  ["attal", "Moins de 20 élèves par classe en primaire ; +200 € nets par mois pour tous les professeurs.", ["Coût annoncé : 2,5 Md€ par an"], ["att_pdf"]],
  ["lisnard", "Suppression de la carte scolaire.", [], ["lis_prog"]],
  ["philippe", "+20 % sur les salaires des enseignants ; statut d'école publique autonome.", [], ["phi_prog"]],
  ["villepin", "« Revaloriser les métiers pédagogiques d'au moins 10 % ».", ["Prop. 189"], ["vil_prog"]],
]);
q("q-logement", "logement", "Comment faciliter l'accès au logement ?",
  "57,3 % des ménages sont propriétaires de leur résidence principale en 2026. La France compte 38,6 millions de logements, dont 7,6 % vacants ; 3,9 millions de résidences principales sont classées F ou G.",
  ["insee_d_terr"], ["proprietaires"], [
  ["attal", "Banque nationale pour le logement (l'État achète une partie du bien avec l'acquéreur) ; État caution de tous les locataires.", ["Deux ans sans impôt sur la plus-value pour les vendeurs"], ["att_pdf"]],
  ["lisnard", "Abroger l'article 55 de la loi SRU sur les quotas de logements sociaux.", [], ["lis_amb"]],
  ["philippe", "Zéro frais de notaire pour les primo-accédants de moins de 35 ans ; moratoire de cinq ans sur les normes.", [], ["phi_prog"]],
  ["retailleau", "Gel des nouvelles normes de logement pendant dix ans ; abandon des renforcements de la RE2020.", [], ["te_ret"]],
  ["villepin", "« Banque publique du logement » et « Garantie Locative Universelle ».", ["Prop. 110, 111, 133"], ["vil_prog"]],
]);
q("q-famille", "famille", "Quelle politique familiale face à la baisse des naissances ?",
  "645 000 bébés sont nés en 2025 (-2,1 %). Le solde naturel est devenu négatif (-6 000) pour la première fois depuis la fin de la Seconde Guerre mondiale ; la fécondité est de 1,56 enfant par femme.",
  ["insee_demo"], ["fecondite"], [
  ["attal", "90 000 places en crèche en cinq ans ; pension alimentaire défiscalisée et versée automatiquement.", [], ["att_pdf"]],
  ["le-pen", "Majoration de pension portée à 12 % pour les mères de trois enfants ou plus.", [], ["ps_lep_retr"]],
  ["philippe", "Allocation de 350 € dès le premier enfant ; zéro impôt sur le revenu pour les ménages à revenus moyens pendant les trois premières années de l'enfant.", ["Prêt à taux zéro à chaque naissance"], ["phi_prog"]],
]);
q("q-climat", "ecologie", "Quels objectifs climatiques et quels moyens ?",
  "La France a émis 363,7 Mt CO2e en 2025 (-1,5 %), au-dessus du budget carbone de 347 Mt par an prévu pour 2024-2028. Les transports restent le premier poste (123,2 Mt).",
  ["citepa"], ["ges"], [
  ["attal", "Neutralité carbone en 2050 ; plan eau.", [], ["att_pdf"]],
  ["glucksmann", "200 Md€ d'argent public en cinq ans ; état d'urgence écologique dans la Constitution.", ["Doublement de la production renouvelable d'ici 2035"], ["glu_200"]],
  ["le-pen", "Taxe carbone aux frontières visant les importations polluantes ; contribution au budget européen liée à l'intensité carbone.", [], ["lep_brux"]],
  ["melenchon", "-65 % d'émissions d'ici 2033 ; « règle verte ».", [], ["lcp_mel"]],
  ["philippe", "Plan de « sécurité climatique » : adaptation, rénovation des bâtiments publics, stockage de l'eau.", [], ["phi_prog"]],
  ["retailleau", "« Supprimer le principe de précaution par référendum » ; volet écologie du projet « à venir ».", [], ["ret_proj"]],
  ["villepin", "Fixer un prix du carbone.", ["Prop. 004"], ["vil_prog"]],
]);
q("q-nucleaire", "energie", "Quelle place pour le nucléaire et les renouvelables ?",
  "En 2025, la France métropolitaine a produit 547,5 TWh d'électricité, dont 68,1 % d'origine nucléaire, 11,4 % hydraulique, 9,1 % éolienne et 6 % solaire ; 95,2 % de cette production est bas carbone.",
  ["rte"], ["electricite"], [
  ["attal", "« Plan Messmer II » : confirmation de la commande de 14 EPR 2.", ["Géothermie multipliée par cinq d'ici 2035"], ["att_pdf"]],
  ["glucksmann", "Doubler la production d'énergies renouvelables d'ici 2035.", [], ["glu_200"]],
  ["le-pen", "Relancer le traité Euratom pour faire construire des réacteurs français en Europe.", [], ["lep_brux"]],
  ["melenchon", "Sortie progressive du nucléaire ; 100 % renouvelables « au plus tard en 2060 ».", [], ["lcp_mel"]],
  ["philippe", "Huit EPR en plus des six déjà prévus.", [], ["te_phi"]],
  ["villepin", "« Une électricité abondante, bon marché, souveraine et décarbonée ».", ["Prop. 006"], ["vil_prog"]],
]);
q("q-agriculture", "agriculture", "Que proposent-ils pour l'agriculture ?",
  "L'excédent agroalimentaire français est tombé à 0,2 Md€ en 2025, son plus bas niveau depuis au moins 2000.", ["insee_d_comm"], [], [
  ["attal", "Opposition à l'accord UE-Mercosur ; clauses miroirs.", [], ["te_att"]],
  ["glucksmann", "PAC plafonnée par exploitation, en faveur des petites fermes et des jeunes agriculteurs.", [], ["te_glu"]],
  ["le-pen", "Prix rémunérateurs garantis ; priorité à l'installation des jeunes.", [], ["lep_brux"]],
  ["lisnard", "PAC recentrée sur la souveraineté alimentaire ; fin des surtranspositions.", [], ["te_lis"]],
  ["melenchon", "Blocage des accords commerciaux (Mercosur, Inde).", [], ["te_mel"]],
  ["philippe", "« Zéro surtransposition agricole ».", [], ["te_phi"]],
  ["retailleau", "Autoriser l'acétamipride ; ne pas aller au-delà des exigences des voisins européens.", [], ["te_ret"]],
]);
q("q-transports", "transports", "Quelles mesures pour les transports ?",
  "Les transports ont émis 123,2 Mt CO2e en 2025, pour un budget de 117 Mt par an sur 2024-2028.", ["citepa"], ["ges"], [
  ["glucksmann", "Fin des exonérations de taxe sur le kérosène des vols intérieurs dans les cent jours ; aides à l'achat de véhicules électriques.", [], ["glu_200"]],
  ["melenchon", "Interdiction des vols de nuit de 23 h à 6 h.", [], ["lcp_mel"]],
  ["philippe", "Soutien aux véhicules électriques d'occasion.", [], ["phi_prog"]],
]);
q("q-europe", "europe", "Quelle relation avec l'Union européenne ?",
  "Aucun des candidats dont le programme a été analysé ne propose de quitter l'Union européenne ou l'euro. Les désaccords portent sur le degré d'intégration et sur le respect des règles communes.",
  ["te_mel", "te_lep", "te_att"], [], [
  ["attal", "Fédéralisme assumé : « États-Unis d'Europe » entre pays volontaires.", [], ["te_att"]],
  ["glucksmann", "Plus d'intégration : majorité qualifiée étendue, ressources propres, emprunts communs.", [], ["te_glu"]],
  ["le-pen", "« Europe des nations » : moins de pouvoir à la Commission, contribution française réduite, pas d'élargissement.", [], ["te_lep", "lep_brux"]],
  ["lisnard", "Europe intergouvernementale « des projets » ; nouveau traité de « démocratisation ».", [], ["te_lis"]],
  ["melenchon", "Rester dans l'Union et l'euro, mais appliquer le programme même contre les traités ; nouveaux traités soumis à référendum.", ["« Avec nous, la France ne sortira ni de l'Union, ni de la zone euro »"], ["te_mel"]],
  ["philippe", "L'Union comme levier de puissance : marché unique achevé, protection commerciale.", [], ["te_phi"]],
  ["retailleau", "« Europe des États » : la Constitution prime sur le droit européen ; pas de sortie.", [], ["te_ret"]],
  ["villepin", "« Pacte de souveraineté européen ».", ["Prop. 087"], ["vil_prog"]],
]);
q("q-defense", "defense", "Quel effort de défense et quelle place dans l'OTAN ?",
  "Aucune statistique officielle sur le budget de la défense n'a encore été relevée dans cette version (voir le rapport de couverture).", [], [], [
  ["attal", "Budget de la défense à 3 % du PIB en 2032, 3,5 % en 2035 ; « dôme de fer européen ».", [], ["att_pdf"]],
  ["glucksmann", "Emprunt commun européen pour la défense ; extension de la dissuasion française aux partenaires.", ["Montant de 500 Md€ évoqué en 2025, non confirmé"], ["te_glu"]],
  ["le-pen", "Coopérations industrielles et de défense « librement consenties ».", [], ["lep_brux"]],
  ["lisnard", "Rester dans l'OTAN en réduisant la dépendance aux États-Unis.", [], ["te_lis"]],
  ["melenchon", "Sortie immédiate du commandement intégré de l'OTAN, puis progressive de l'alliance.", ["Refus de l'objectif de 5 % du PIB"], ["te_mel", "lcp_mel"]],
  ["philippe", "Service national universel obligatoire ; 1 % du PIB en équipements militaires européens.", [], ["phi_prog", "te_phi"]],
  ["villepin", "« Pérenniser l'effort de la Loi de Programmation Militaire ».", ["Prop. 050"], ["vil_prog"]],
]);
q("q-ukraine", "politique-etrangere", "Quel soutien à l'Ukraine ?",
  "Selon Toute l'Europe, la France est au 13e rang pour l'aide bilatérale à l'Ukraine rapportée au PIB (0,3 %).", ["te_lep"], [], [
  ["attal", "Poursuite de l'aide, utilisation des avoirs russes gelés, frappes en profondeur autorisées.", [], ["te_att"]],
  ["glucksmann", "Aide militaire et financière accrue ; bouclier antiaérien ; avoirs russes gelés.", [], ["te_glu"]],
  ["le-pen", "Arrêt de l'aide financière bilatérale dans les six mois ; maintien de l'aide défensive et humanitaire.", [], ["te_lep"]],
  ["lisnard", "Poursuite du soutien militaire à Kiev.", [], ["te_lis"]],
  ["melenchon", "Cessez-le-feu et retrait russe ; tout changement de frontière soumis au vote des populations.", [], ["te_mel"]],
  ["philippe", "Soutien « jusqu'à ce que les conditions de la paix soient réunies » ; adhésion à l'OTAN à terme.", [], ["te_phi"]],
  ["retailleau", "Maintien de l'aide militaire et financière au niveau actuel.", [], ["te_ret"]],
]);
q("q-institutions", "institutions", "Quelles réformes des institutions ?",
  "La Constitution de 1958 se révise selon son article 89 : vote identique des deux assemblées, puis référendum ou Congrès. L'article 11 permet au président de soumettre certains projets de loi au référendum.",
  ["legi_const"], [], [
  ["attal", "Un référendum par an ; 227 députés et 148 sénateurs en moins ; une strate de collectivité supprimée.", [], ["att_pdf"]],
  ["le-pen", "Recours au référendum pour la réforme des retraites faute de majorité absolue ; pas de projet institutionnel documenté.", [], ["ps_lep_retr"]],
  ["lisnard", "Référendum pour trancher face aux juridictions supranationales ; « décentralisation radicale ».", [], ["lis_prog", "te_lis"]],
  ["melenchon", "6e République par référendum ; proportionnelle ; abolition du 49.3.", [], ["lcp_mel"]],
  ["philippe", "Règle d'or budgétaire par référendum ; pas de thème « institutions » dans le programme.", [], ["phi_cp", "phi_prog"]],
  ["retailleau", "« Ouvrir le référendum à toute la matière législative. »", [], ["ret_proj"]],
  ["villepin", "Référendums réguliers ; rétablissement de l'ENA.", ["Prop. 017 et 060"], ["vil_prog"]],
]);
q("q-libertes", "libertes", "Quelles évolutions pour les droits et libertés ?",
  "Le Conseil constitutionnel contrôle la conformité des lois aux droits et libertés garantis par la Constitution, avant leur promulgation ou à l'occasion d'un procès.", ["legi_const"], [], [
  ["glucksmann", "Inscrire le droit à l'avortement et à la contraception dans la Charte des droits fondamentaux de l'Union.", [], ["te_glu"]],
  ["lisnard", "Retrait partiel de la Convention européenne des droits de l'homme « en dernier recours ».", [], ["te_lis"]],
  ["melenchon", "Garantie du droit à l'avortement dans toute l'Union.", [], ["te_mel"]],
]);
q("q-ia", "numerique", "Quelle stratégie pour le numérique et l'intelligence artificielle ?",
  "Aucune statistique officielle sur le numérique n'a encore été relevée dans cette version.", [], [], [
  ["attal", "Former 20 millions de salariés à l'IA ; réseaux sociaux interdits aux moins de 15 ans, par référendum.", [], ["att_pdf"]],
  ["glucksmann", "Plan européen pour l'IA ; réseau social européen ; interdiction de la marchandisation des données personnelles.", [], ["te_glu"]],
  ["lisnard", "Capacités européennes en IA, quantique et semi-conducteurs ; critique du règlement européen sur l'IA.", [], ["te_lis"]],
  ["melenchon", "Interdire les systèmes d'IA simulant une relation affective avec l'utilisateur.", [], ["lcp_mel"]],
  ["philippe", "100 000 ingénieurs formés par an ; pacte européen de puissance numérique.", [], ["phi_prog"]],
  ["retailleau", "Dérogation expérimentale de trois ans au RGPD et au règlement sur l'IA pour les projets stratégiques.", ["Suppose de modifier le droit de l'Union, selon Toute l'Europe"], ["te_ret"]],
]);
q("q-prestations", "protection-sociale", "Qui aurait droit à quelles prestations ?",
  "Le taux de pauvreté atteint 15,4 % en 2024, au plus haut depuis 1996, soit 9,8 millions de personnes sous le seuil de 1 337 € par mois.", ["insee_d_pa"], ["pauvrete"], [
  ["le-pen", "Suspension de l'APA et de l'Aspa pour les pensions supérieures à 3 000 €.", [], ["ps_lep_retr"]],
  ["lisnard", "Minimum vieillesse de 1 000 € par mois.", [], ["lis_amb"]],
  ["melenchon", "« Garantie d'autonomie » de 1 337 € ; APL revalorisées de 10 %.", [], ["lcp_mel"]],
  ["philippe", "Amendes prélevées directement sur les prestations ; 30 % d'allocataires du RSA en moins.", [], ["phi_prog", "phi_cp"]],
  ["retailleau", "Prestations conditionnées à cinq ans de séjour et de travail ; aides plafonnées à 70 % du Smic.", [], ["ret_proj", "ret_trav"]],
]);
q("q-territoires", "territoires", "Quelle organisation des territoires et quel avenir pour l'outre-mer ?",
  "Les communes rurales représentent 88 % des communes et environ un tiers de la population.", ["insee_d_terr"], [], [
  ["attal", "Supprimer une strate de collectivité.", [], ["att_pdf"]],
  ["lisnard", "« Décentralisation radicale ».", [], ["lis_prog"]],
  ["melenchon", "Indépendance de la Kanaky-Nouvelle-Calédonie au 1er janvier 2028, par référendum national.", [], ["lcp_mel"]],
  ["philippe", "Moratoire total sur l'immigration à Mayotte ; lutte contre le narcotrafic outre-mer.", [], ["phi_prog"]],
]);
export const QUESTIONS_RAW = Q;

// Échiquier : positions documentées par dimension (aucune coordonnée chiffrée).
export const DIMENSIONS = [
  { id: "economie", label: "Économie", poleA: "Intervention publique", poleB: "Libéralisme économique", questions: ["q-industrie", "q-normes", "q-deficit"] },
  { id: "redistribution", label: "Redistribution", poleA: "Redistribution accrue", poleB: "Baisse des prélèvements", questions: ["q-patrimoine", "q-impots-entreprises", "q-salaires"] },
  { id: "europe", label: "Europe", poleA: "Intégration européenne", poleB: "Souveraineté nationale", questions: ["q-europe"] },
  { id: "environnement", label: "Environnement", poleA: "Régulation environnementale", poleB: "Allègement des contraintes", questions: ["q-climat", "q-nucleaire"] },
  { id: "societe", label: "Société", poleA: "Orientation progressiste", poleB: "Orientation conservatrice", questions: ["q-libertes", "q-immigration", "q-famille"] },
  { id: "territoire", label: "Organisation du pouvoir", poleA: "Centralisation", poleB: "Décentralisation", questions: ["q-territoires", "q-institutions"] },
];
