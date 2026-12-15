// Propositions phares. Méthode de sélection : voir research/methodology.md.
// Marqueurs descriptifs : chiffrage_candidat, chiffrage_independant, financement_non_precise, loi_necessaire,
// revision_constitutionnelle, referendum_envisage, dependance_ue, accord_international, calendrier_non_precise,
// estimations_divergentes, donnees_insuffisantes.
const NS = "Non précisé dans les sources consultées.";
const list = [];
const p = (candidate, theme, title, type, path, o) => list.push({ candidate, theme, title, type, path, flagship: true, date: null, problem: NS, who: NS, cost: NS, unknown: [], markers: [], analysis: {}, ...o });

// ───────── Gabriel Attal
p("attal", "pouvoir-achat", "« Droit au brut » : supprimer la CSG sur les revenus d'activité", "baisse_prelevement", "loi_finances", {
  date: "2026-12-14", sources: ["att_sal", "att_pdf"],
  short: "Supprimer la CSG sur les salaires, dans la limite de 270 € par mois, pour augmenter le salaire net sans coût pour l'employeur.",
  what: "Suppression de la CSG sur les revenus d'activité, jusqu'à 270 € par mois. Exemple du candidat : un salaire de 2 200 € net gagnerait 270 € par mois, soit 3 240 € par an.",
  problem: "Selon le candidat : l'écart entre salaire brut et salaire net (« Je veux que le travail paie davantage et tout de suite »).",
  how: "L'employeur « ne paie pas un euro de plus » ; la baisse de recettes serait compensée par des économies sur la dépense sociale, « en commençant par l'assurance chômage et les indemnités journalières ».",
  who: "Les salariés ; le programme chiffre la mesure pour les salaires inférieurs à 3 000 € bruts.",
  requires: "Une loi de financement de la sécurité sociale (la CSG finance la protection sociale) et des économies équivalentes votées en parallèle.",
  cost: "Environ 40 Md€ par an selon le programme (p. 17), « environ 40 à 50 milliards d'euros » selon le site (14 décembre 2026). Chiffrage du candidat.",
  unknown: ["Date d'entrée en vigueur : « dès l'été 2027 » dans le programme, non précisée sur le site.", "Gain exact pour chaque niveau de salaire, notamment au Smic.", "Détail des économies sur l'assurance chômage et les indemnités journalières."],
  markers: ["chiffrage_candidat", "loi_necessaire", "estimations_divergentes"],
  analysis: { financier: "Deux ordres de grandeur circulent dans les documents du candidat (40 Md€, puis 40 à 50 Md€). Aucune évaluation indépendante trouvée. À titre de repère, la dépense publique totale était de 1 694 Md€ en 2025 selon la Cour des comptes.", effets: "Effet direct visé : hausse du salaire net. Les effets indirects dépendent des économies retenues pour compenser, qui ne sont pas détaillées.", preuves: "Aucune évaluation indépendante consultée dans cette version." } });
p("attal", "finances-publiques", "Zéro déficit en dix ans et règle d'or constitutionnelle", "reduction_depense", "revision_constitutionnelle", {
  sources: ["att_pdf", "te_att", "cdc"],
  short: "150 Md€ d'économies sur le quinquennat, déficit sous 3 % avant 2032, équilibre en 2037, règle d'or adoptée par référendum.",
  what: "« Passer sous les 3 % de déficit avant 2032, et avoir un budget à l'équilibre en 2037. » Plan de 150 Md€ d'économies, dont les deux tiers sur les dépenses sociales, avec un « frein d'urgence » de 20 Md€ dès l'été 2027 et 100 000 postes de fonctionnaires en moins (3 Md€).",
  problem: "Le déficit public (5,1 % du PIB en 2025) et la dette (119,0 % du PIB fin juin 2026).",
  how: "Règle d'or inscrite dans la Constitution par référendum, effective en 2037 ; le gouvernement devrait démissionner si la trajectoire n'est pas tenue trois ans de suite hors crise.",
  who: "Bénéficiaires de prestations sociales (deux tiers de l'effort), agents publics, usagers des services publics.",
  requires: "Une révision constitutionnelle pour la règle d'or ; des lois de finances et de financement de la sécurité sociale chaque année.",
  cost: "Économies annoncées : 150 Md€ sur le quinquennat (chiffrage du candidat).",
  unknown: ["Répartition des 150 Md€ par poste de dépense.", "Compatibilité avec la baisse de CSG, elle-même chiffrée à 40-50 Md€."],
  markers: ["chiffrage_candidat", "revision_constitutionnelle", "referendum_envisage", "dependance_ue"],
  analysis: { financier: "La Cour des comptes estime que revenir sous 3 % en 2029 supposerait de réduire la dépense primaire d'environ 0,5 % par an en volume pendant trois ans.", juridique: "Toute l'Europe note que la trajectoire est moins exigeante que celle arrêtée par le Conseil de l'UE en janvier 2025, qui vise la sortie de la procédure de déficit excessif en 2029.", institutionnel: "Une révision constitutionnelle passe par l'article 89 (vote identique des deux assemblées, puis référendum ou Congrès). Le recours direct au référendum de l'article 11 pour réviser la Constitution est juridiquement discuté." } });
p("attal", "retraites", "Supprimer l'âge légal et créer un compte de capitalisation à la naissance", "reforme_structurelle", "loi_ordinaire", {
  sources: ["att_pdf"],
  short: "Un système fondé sur la seule durée de cotisation, complété par un compte de capitalisation abondé de 1 000 € par l'État à chaque naissance.",
  what: "Suppression de l'âge légal de départ au profit de la durée de cotisation (p. 50). Compte de capitalisation ouvert à la naissance, abondé de 1 000 € par l'État.",
  how: "Le programme illustre le compte par une projection : 173 000 € à 65 ans avec 50 € par mois dès 23 ans à 6 % par an ; sans versement, 50 000 € à 6 % ou 14 000 € à 4 %.",
  who: "Tous les assurés ; les enfants à naître pour le compte de capitalisation.",
  requires: "Une loi (les règles des retraites relèvent du législateur) ; un financement annuel des abondements (environ 645 000 naissances en 2025).",
  cost: "Non chiffré dans la partie lue. Repère : 1 000 € × 645 000 naissances en 2025 représenteraient environ 0,65 Md€ par an (calcul de l'observatoire, hors frais de gestion).",
  unknown: ["Durée de cotisation requise.", "Sort des âges de 62 à 64 ans actuellement applicables et de l'âge d'annulation de la décote.", "Les rendements de 4 % et 6 % sont des hypothèses du candidat, non des garanties."],
  markers: ["loi_necessaire", "financement_non_precise", "calendrier_non_precise"],
  analysis: { preuves: "Le COR projette un déficit du système de 0,2 % du PIB en 2030 et relève que le recul de l'âge est le seul levier favorable à l'emploi ; il n'a pas évalué cette proposition.", effets: "Un système sans âge légal fait dépendre le départ de l'âge d'entrée dans la vie active : effets différents selon les carrières, non modélisés dans les sources consultées." } });
p("attal", "institutions", "Réforme des institutions : un référendum par an, moins de parlementaires", "reforme_institutionnelle", "revision_constitutionnelle", {
  sources: ["att_pdf", "att_pdf"],
  short: "« La plus grande réforme de nos institutions depuis 1958 » : référendum annuel, 227 députés et 148 sénateurs en moins, suppression d'une strate de collectivité.",
  what: "Trois axes : partager le pouvoir (un référendum chaque année, suppression d'une strate de collectivité, 7,5 Md€ d'économies), simplifier (227 députés et 148 sénateurs en moins), planifier (lois de programmation sur dix ans, évaluation annuelle publique).",
  how: "Calendrier annoncé pour les cent premiers jours ; détail des textes non lu.",
  who: "Parlementaires, collectivités territoriales, électeurs.",
  requires: "Le nombre de parlementaires relève d'une loi organique ; la suppression d'une catégorie de collectivités inscrite dans la Constitution et l'élargissement du référendum supposent une révision constitutionnelle.",
  cost: "7,5 Md€ d'économies annoncées (chiffrage du candidat).",
  unknown: ["Quelle strate de collectivité serait supprimée.", "Champ et mode de déclenchement du référendum annuel."],
  markers: ["chiffrage_candidat", "revision_constitutionnelle", "referendum_envisage"],
  analysis: { institutionnel: "Le Sénat doit approuver toute révision constitutionnelle dans les mêmes termes que l'Assemblée nationale (article 89), y compris une réforme qui réduit son effectif." } });
p("attal", "europe", "Bâtir des « États-Unis d'Europe » entre pays volontaires", "europe", "union_europeenne", {
  sources: ["te_att"],
  short: "Un noyau de pays volontaires aligne fiscalité et protection sociale, émet une dette commune et investit dans douze projets stratégiques.",
  what: "« Un saut fédéral économique, technologique et écologique » : alignement fiscal et social, régulateur financier européen, union bancaire approfondie, dette commune pour l'adaptation climatique. Les fonctions régaliennes resteraient nationales.",
  how: "Noyau de départ : les États fondateurs, ouvert à d'autres (Espagne, Portugal, Pologne, pays nordiques et baltes).",
  who: "États membres volontaires ; contribuables et entreprises concernés par l'harmonisation.",
  requires: "Selon Toute l'Europe, une révision des traités, donc l'unanimité des États membres.",
  unknown: ["Quels États seraient prêts à s'engager.", "Montant de la dette commune."],
  markers: ["dependance_ue", "accord_international", "financement_non_precise", "calendrier_non_precise"],
  analysis: { juridique: "Une révision des traités exige l'unanimité et la ratification par chaque État membre.", institutionnel: "Le président négocie les traités, mais leur ratification passe par le Parlement ou par référendum." } });

// ───────── Raphaël Glucksmann
p("glucksmann", "ecologie", "200 milliards d'euros d'investissement public pour sortir des énergies fossiles", "depense", "loi_finances", {
  date: "2026-11-09", sources: ["glu_200", "glu_eco"],
  short: "200 Md€ d'argent public sur cinq ans et l'état d'urgence écologique inscrit dans la Constitution.",
  what: "« Nous investirons, sur la durée du quinquennat, 200 milliards d'euros d'argent public. » Aides aux ménages pour les véhicules électriques, les pompes à chaleur et la rénovation ; doublement de la production renouvelable d'ici 2035, surtout par financement privé.",
  problem: "Selon le candidat : la dépendance aux hydrocarbures importés (« plusieurs dizaines de milliards d'euros » par an) et l'urgence climatique.",
  how: "« Nous déclarerons l'état d'urgence écologique et nous l'inscrirons dans la Constitution. » Premières mesures dans les cent jours.",
  who: "Ménages (aides), collectivités, filières de l'énergie et du bâtiment.",
  requires: "Lois de finances successives ; révision de l'article 1er de la Constitution pour l'urgence écologique.",
  cost: "200 Md€ sur cinq ans (cumul sur le quinquennat, soit 40 Md€ par an en moyenne ; chiffrage du candidat, sans détail par mesure).",
  unknown: ["Répartition des 200 Md€ par mesure et par année.", "Part financée par l'emprunt européen évoqué."],
  markers: ["chiffrage_candidat", "loi_necessaire", "revision_constitutionnelle", "dependance_ue"],
  analysis: { financier: "Le candidat affirme viser aussi la stabilisation de la dette en 2032. La Cour des comptes chiffre à 89,6 Md€ l'écart entre le déficit 2025 et celui qui aurait stabilisé la dette.", preuves: "Le candidat dit s'appuyer sur des « études de référence » sur les besoins d'investissement public, non citées sur la page ; émissions 2025 : 363,7 Mt CO2e pour un budget carbone de 347 Mt par an." } });
p("glucksmann", "fiscalite", "Contribution exceptionnelle sur les plus hauts patrimoines", "hausse_prelevement", "loi_finances", {
  date: "2026-11-09", sources: ["glu_200"],
  short: "Un prélèvement d'un an sur les plus hauts patrimoines, censé rapporter 50 Md€ à un fonds climat.",
  what: "Contribution exceptionnelle, sur une seule année, sur les plus hauts patrimoines ; le candidat en attend 50 Md€, affectés à un fonds dédié au climat.",
  problem: "Financer l'investissement écologique : « nous demanderons plus à ceux qui peuvent le plus ».",
  how: NS, who: "Les détenteurs des plus hauts patrimoines (seuil non précisé).",
  requires: "Une loi de finances, sous le contrôle du Conseil constitutionnel.",
  cost: "Recette attendue : 50 Md€, une seule fois (chiffrage du candidat).",
  unknown: ["Seuil d'assujettissement, taux, assiette.", "Aucune estimation indépendante du rendement trouvée."],
  markers: ["chiffrage_candidat", "loi_necessaire", "donnees_insuffisantes"],
  analysis: { juridique: "Le Conseil constitutionnel contrôle les lois fiscales, notamment au regard de l'égalité devant les charges publiques ; les paramètres n'étant pas publiés, aucune analyse n'est possible à ce stade.", financier: "Recette ponctuelle : elle ne finance pas une dépense récurrente au-delà de l'année de perception." } });
p("glucksmann", "ecologie", "Livret de souveraineté écologique et sociale", "epargne", "loi_ordinaire", {
  date: "2026-11-09", sources: ["glu_200"],
  short: "Fusionner le Livret A (plafond doublé) et le LDDS en un livret à 2,5 % prêtant aux collectivités.",
  what: "Doublement du plafond du Livret A, fusionné avec le LDDS dans un « Livret de souveraineté écologique et sociale » rémunéré à 2,5 % ; les fonds seraient prêtés à taux bas aux collectivités.",
  how: NS, who: "Épargnants ; collectivités emprunteuses.",
  requires: "Une modification des règles de l'épargne réglementée (loi et textes réglementaires).",
  unknown: ["Effet sur le financement du logement social, aujourd'hui adossé au Livret A.", "Coût pour les finances publiques d'un taux fixé à 2,5 %."],
  markers: ["loi_necessaire", "financement_non_precise", "donnees_insuffisantes"], analysis: {} });
p("glucksmann", "europe", "Une Europe « puissante » : majorité qualifiée et emprunt commun pour la défense", "europe", "union_europeenne", {
  sources: ["te_glu"],
  short: "Étendre le vote à la majorité qualifiée, augmenter les ressources propres de l'UE et financer la défense par un emprunt commun.",
  what: "Extension de la majorité qualifiée (politique étrangère, fiscalité) ; ressources propres accrues ; emprunt commun de 500 Md€ pour la défense (proposé en février 2025, non confirmé pour 2027) ; « Buy European Act ».",
  how: "Par clause passerelle ou révision des traités.", who: "États membres, industries de défense, contribuables européens.",
  requires: "L'unanimité des États membres pour étendre la majorité qualifiée.",
  cost: "Emprunt commun de 500 Md€ évoqué en 2025 ; montant non confirmé.",
  unknown: ["Plusieurs mesures « restent à confirmer » selon Toute l'Europe, faute de programme complet."],
  markers: ["dependance_ue", "accord_international", "donnees_insuffisantes"],
  analysis: { juridique: "L'utilisation des avoirs russes gelés (plus de 210 Md€) se heurte au veto de la Belgique, relève Toute l'Europe." } });

// ───────── Marine Le Pen (pas de programme complet : quatre propositions documentées)
p("le-pen", "retraites", "Réforme des retraites : départ entre 60 et 62 ans", "reforme_structurelle", "loi_ordinaire", {
  date: "2026-11-17", sources: ["ps_lep_retr", "cor", "sp_retraite"],
  short: "Départ entre 60 et 62 ans selon l'âge d'entrée dans la vie active, abrogation de la réforme de 2023 et pilier de capitalisation obligatoire.",
  what: "Départ entre 60 et 62 ans par paliers de six mois ; taux plein avec 40 annuités pour un début d'activité avant 20 ans, 42 annuités après 23 ans ; maintien du taux plein à 67 ans ; abrogation de la réforme de 2023 au 1er janvier 2028 ; second pilier de capitalisation obligatoire pour les 52 ans et moins.",
  problem: "Selon le RN : lier l'âge de départ à la durée réellement travaillée (« progressivité »).",
  how: "Financement par une décote portée à 5 % par trimestre manquant (plafonnée à 50 %), un trimestre validé à partir d'un mi-temps, la moitié de l'excédent de l'Unédic, la suspension de l'APA et de l'Aspa au-delà de 3 000 € de pension.",
  who: "Actifs ayant commencé tôt (gagnants annoncés) ; assurés aux carrières incomplètes (décote alourdie) ; pères de trois enfants (majoration de 10 % supprimée progressivement) et mères (majoration portée à 12 %).",
  requires: "Une loi ; Marine Le Pen dit privilégier la concertation et le débat parlementaire, et recourir au référendum faute de majorité absolue.",
  cost: "Selon le RN, en 2032 : coût brut de 18,6 Md€, économies de 5,8 Md€ et 2,7 Md€, solde net de +4,7 Md€. Chiffres du parti, non vérifiés de façon indépendante.",
  unknown: ["Conditions exactes des paliers entre 20 et 23 ans.", "Mécanisme et financement du fonds de capitalisation (« quasi 900 milliards d'euros en une génération »).", "Aucune évaluation indépendante trouvée."],
  markers: ["chiffrage_candidat", "loi_necessaire", "referendum_envisage", "donnees_insuffisantes"],
  analysis: { financier: "Le COR estime le déficit du système à 5,1 Md€ en 2025 et à 0,2 % du PIB en 2030 à législation constante ; il n'a pas chiffré cette réforme. L'estimation du RN exclut les effets de croissance.", institutionnel: "Un référendum sur une réforme sociale est possible au titre de l'article 11 (« réformes relatives à la politique économique, sociale ou environnementale »), sur proposition du gouvernement ou des deux assemblées.", effets: "Le COR note que le recul de l'âge est le seul levier qui soutient l'emploi ; un abaissement de l'âge agit en sens inverse sur ce paramètre, sans que l'ampleur soit chiffrée ici." } });
p("le-pen", "europe", "Réduire la contribution française au budget européen", "reduction_depense", "union_europeenne", {
  date: "2026-10-14", sources: ["lep_brux", "te_lep"],
  short: "Plafonner la contribution nette de la France à 5 Md€ par an dans le budget européen 2028-2034.",
  what: "Plafonner la contribution nette française à 5 Md€ par an ; le contre-budget du RN avance 8,9 Md€ d'économies et 2,2 Md€ de droits de douane conservés.",
  problem: "Selon la candidate, la contribution nette française approche 10 Md€ par an.",
  how: "Négociation du cadre financier 2028-2034 ; abandon de programmes jugés hors compétences de l'Union.",
  who: "Budget de l'État ; bénéficiaires français et européens des fonds de l'Union.",
  requires: "Un accord unanime des États membres sur le cadre financier pluriannuel.",
  cost: "Économie revendiquée : plus de 11 Md€ (chiffrage du RN).",
  unknown: ["Contreparties demandées par les partenaires.", "Le chiffre de contribution nette avancé n'a pas été recoupé avec une source officielle dans cette version."],
  markers: ["chiffrage_candidat", "dependance_ue", "accord_international"],
  analysis: { juridique: "Selon Toute l'Europe, la France ne peut pas réduire seule sa contribution, et les droits de douane sont une ressource propre de l'Union : les conserver serait contraire au droit européen.", institutionnel: "Le cadre financier pluriannuel est adopté à l'unanimité au Conseil, après approbation du Parlement européen." } });
p("le-pen", "energie", "TVA à 5,5 % sur l'énergie et prix français de l'électricité", "baisse_prelevement", "loi_finances", {
  date: "2026-10-14", sources: ["lep_brux", "te_lep", "insee_ipc"],
  short: "Appliquer le taux réduit de TVA à l'énergie et renégocier les règles européennes de fixation du prix de l'électricité.",
  what: "TVA sur l'énergie au taux réduit de 5,5 % ; renégociation des règles européennes pour que la France fixe son prix intérieur de l'électricité ; relance du traité Euratom.",
  problem: "Les prix de l'énergie : +18,6 % sur un an en novembre 2026 selon l'Insee.",
  how: NS, who: "Ménages et entreprises consommateurs d'énergie.",
  requires: "Une loi de finances pour la TVA, dans le cadre de la directive européenne sur la TVA ; une renégociation européenne pour le prix de l'électricité.",
  unknown: ["Coût budgétaire de la baisse de TVA (non chiffré dans les sources consultées).", "Énergies concernées (électricité, gaz, carburants).", "Part de la baisse répercutée sur les prix."],
  markers: ["financement_non_precise", "loi_necessaire", "dependance_ue", "donnees_insuffisantes"],
  analysis: { juridique: "Le prix européen de l'électricité repose sur le coût marginal, principe maintenu par la réforme de 2024 ; un prix national supposerait une renégociation, note Toute l'Europe." } });
p("le-pen", "politique-etrangere", "Arrêter l'aide financière bilatérale à l'Ukraine", "international", "decision_executif", {
  sources: ["te_lep"],
  short: "Fin de l'aide financière bilatérale et des contributions aux nouveaux dispositifs européens dans les six mois ; maintien de l'aide défensive et humanitaire.",
  what: "Arrêt, dans les six mois, de l'aide financière bilatérale française et des contributions aux nouveaux dispositifs européens d'aide ; formation militaire, armes défensives et aide humanitaire maintenues ; le prêt européen de 90 Md€ serait honoré.",
  how: NS, who: "L'Ukraine ; les partenaires européens.",
  requires: "Des décisions de l'exécutif et des lois de finances ; des négociations européennes pour les dispositifs communs.",
  unknown: ["Montant économisé.", "Définition des armes « défensives »."],
  markers: ["financement_non_precise", "dependance_ue"],
  analysis: { preuves: "Selon Toute l'Europe, la France est au 13e rang pour l'aide bilatérale à l'Ukraine rapportée au PIB (0,3 %)." } });

// ───────── David Lisnard
p("lisnard", "retraites", "Âge légal à 65 ans et bascule partielle vers la capitalisation", "reforme_structurelle", "loi_ordinaire", {
  sources: ["lis_amb", "cor"],
  short: "Porter d'abord l'âge légal à 65 ans, puis financer environ 40 % des pensions par capitalisation.",
  what: "Relèvement de l'âge légal à 65 ans, « un impératif national urgent » ; socle de base pour tous à 65 ans et minimum vieillesse de 1 000 € par mois ; capitalisation introduite par tranches (environ huit), jusqu'à 116 Md€ et « environ 40% » des pensions ; agence publique unique.",
  how: "Montée en charge progressive de la capitalisation ; remplacement des organismes existants par une agence centrale.",
  who: "Actifs et futurs retraités ; caisses de retraite existantes.",
  requires: "Une loi ; un financement de la transition, les cotisations orientées vers la capitalisation ne finançant plus les pensions en cours.",
  unknown: ["Calendrier du passage à 65 ans.", "Financement de la période de transition."],
  markers: ["loi_necessaire", "financement_non_precise", "calendrier_non_precise"],
  analysis: { financier: "Les dépenses de retraite représentaient 422 Md€ en 2025 (14,1 % du PIB) selon le COR ; le coût de transition vers la capitalisation n'est chiffré dans aucune source consultée.", preuves: "Le COR relève que le recul de l'âge est le seul levier favorable à l'emploi et à l'activité." } });
p("lisnard", "fiscalite", "Diviser par deux les impôts de production", "baisse_prelevement", "loi_finances", {
  sources: ["lis_amb"],
  short: "Supprimer la C3S et, le cas échéant, la CVAE (11,5 Md€) pour ramener les impôts de production de 2 % à 1 % du PIB.",
  what: "Suppression de la C3S et, « le cas échéant », de la CVAE, pour 11,5 Md€, en plus d'une baisse de 10 Md€ déjà prévue.",
  how: NS, who: "Entreprises ; collectivités et organismes aujourd'hui financés par ces impôts.",
  requires: "Une loi de finances ; une compensation pour les bénéficiaires actuels de ces recettes.",
  cost: "11,5 Md€ par an de recettes en moins (chiffrage du mouvement).",
  unknown: ["Compensation des recettes perdues.", "Une « TVA compétitivité » est évoquée mais explicitement laissée en suspens."],
  markers: ["chiffrage_candidat", "loi_necessaire", "financement_non_precise"], analysis: {} });
p("lisnard", "immigration", "Reprendre la main sur la politique migratoire par référendum", "reforme_institutionnelle", "revision_constitutionnelle", {
  sources: ["te_lis", "lis_prog"],
  short: "Inscrire la primauté du droit national en matière migratoire dans la Constitution et négocier une dérogation européenne de type danois.",
  what: "« La primauté du droit national en matière migratoire » inscrite dans la Constitution ; révision de l'article 55 ; dérogation aux règles européennes d'asile et de migration ; traitement de l'asile dans les consulats ; rétention administrative portée à 24 mois ; retrait partiel de la CEDH « en dernier recours ».",
  how: "Par référendum, indépendamment des hautes juridictions, « notamment européennes ».",
  who: "Étrangers demandeurs de titres ou d'asile ; administrations et juridictions.",
  requires: "Une révision constitutionnelle ; une révision des traités européens pour la dérogation.",
  unknown: ["Modalités du référendum.", "Conséquences d'un retrait partiel de la CEDH."],
  markers: ["revision_constitutionnelle", "referendum_envisage", "dependance_ue", "accord_international"],
  analysis: { juridique: "Selon Toute l'Europe, le modèle danois exige une révision des traités ; la CEDH relève du Conseil de l'Europe, non de l'Union.", institutionnel: "Réviser la Constitution suppose l'accord des deux assemblées (article 89) avant référendum ou Congrès." } });
p("lisnard", "europe", "Un « Traité de démocratisation de l'Europe »", "europe", "union_europeenne", {
  sources: ["te_lis"],
  short: "Renforcer le Parlement européen et le Conseil européen face à la Commission, à la Cour de justice et à la BCE.",
  what: "Nouveau traité rééquilibrant les pouvoirs au profit des instances élues ; référendum quand des règles supranationales bloquent une politique ; « Europe des projets » entre États volontaires ; refus du fédéralisme.",
  how: NS, who: "Institutions européennes ; États membres.",
  requires: "L'unanimité des États membres et leur ratification.",
  unknown: ["Compétences qui seraient rendues aux États.", "Fonctionnement des référendums."],
  markers: ["dependance_ue", "accord_international", "calendrier_non_precise"],
  analysis: { juridique: "Toute l'Europe relève que plusieurs objectifs existent déjà en droit européen (coopérations renforcées, conditionnalité depuis 2021)." } });
p("lisnard", "finances-publiques", "Réduction des dépenses publiques et décentralisation", "reduction_depense", "loi_finances", {
  sources: ["lis_prog", "lis_amb"],
  short: "Une « réduction drastique des dépenses publiques », une « décentralisation radicale » et un « choc massif de dérégulation ».",
  what: "Baisse de la dépense publique recentrée sur les missions essentielles de l'État, transfert de compétences aux collectivités, dérégulation.",
  problem: "Selon le mouvement : des dépenses sociales à 34 % du PIB contre 29 % en moyenne dans l'Union.",
  how: NS, who: NS,
  requires: "Lois de finances ; lois de décentralisation.",
  cost: "Montant global non précisé sur les pages consultées.",
  unknown: ["Montant et calendrier des économies.", "Compétences transférées."],
  markers: ["financement_non_precise", "calendrier_non_precise", "donnees_insuffisantes"],
  analysis: { preuves: "Eurostat mesure la dépense publique totale à 57,3 % du PIB en France en 2025, contre 49,4 % dans l'Union ; la comparaison des seules dépenses sociales avancée par le mouvement n'a pas été recoupée." } });

// ───────── Jean-Luc Mélenchon
p("melenchon", "retraites", "Retraite à 60 ans à taux plein", "reforme_structurelle", "loi_ordinaire", {
  date: "2026-11-06", sources: ["lcp_mel", "cor", "sp_retraite"],
  short: "Rétablir progressivement un droit à la retraite à 60 ans avec 40 annuités.",
  what: "« Droit à la retraite à 60 ans à taux plein pour 40 annuités de cotisations », rétabli dans le temps.",
  how: "Suppression des avantages fiscaux de la capitalisation pour financer la répartition.",
  who: "Tous les assurés ; l'âge légal est aujourd'hui de 62 ans 9 mois à 64 ans selon l'année de naissance.",
  requires: "Une loi.",
  unknown: ["Calendrier du retour à 60 ans.", "Coût et financement complets : aucun chiffrage dans les sources consultées."],
  markers: ["loi_necessaire", "financement_non_precise", "calendrier_non_precise"],
  analysis: { financier: "À législation constante, le COR projette un déficit de 0,2 % du PIB en 2030 et de 2,4 % en 2070 ; il n'a pas chiffré cette proposition.", effets: "Le COR note que hausse des cotisations et baisse des pensions ont des effets récessifs, tandis que le recul de l'âge soutient l'emploi ; un abaissement de l'âge n'est pas évalué dans la synthèse consultée." } });
p("melenchon", "pouvoir-achat", "Smic à 1 700 € net", "revenu", "decret", {
  date: "2026-11-06", sources: ["lcp_mel", "sp_smic"],
  short: "Porter immédiatement le Smic à 1 700 € net par mois.",
  what: "Smic à 1 700 € net immédiatement ; hausse de 10 % du point d'indice des fonctionnaires et des APL ; « garantie d'autonomie » au niveau du seuil de pauvreté (1 337 €).",
  how: NS, who: "Salariés au Smic et proches du Smic ; employeurs ; fonctionnaires ; allocataires des APL.",
  requires: "Un décret pour le Smic (le gouvernement peut le relever au-delà de la revalorisation automatique) ; des lois de finances pour le point d'indice et les APL.",
  cost: "Non chiffré dans les sources consultées.",
  unknown: ["Effet sur l'emploi et sur les allègements de cotisations ciblés sur les bas salaires.", "Coût pour les finances publiques."],
  markers: ["financement_non_precise", "donnees_insuffisantes"],
  analysis: { financier: "Le Smic net est de 1 477,93 € depuis le 1er juin 2026 : la hausse serait de 222,07 € par mois, soit 15,0 %.", institutionnel: "Le Smic est fixé par décret en Conseil des ministres : la mesure relève du gouvernement, donc de la majorité issue des législatives." } });
p("melenchon", "fiscalite", "Imposer davantage les hauts revenus, patrimoines et successions", "hausse_prelevement", "loi_finances", {
  date: "2026-11-06", sources: ["lcp_mel"],
  short: "ISF avec un volet climatique, impôt sur le revenu à 14 tranches, héritage plafonné à 12 millions d'euros.",
  what: "Rétablissement d'un ISF « incluant un volet climatique » ; impôt sur le revenu à 14 tranches ; fin de la flat tax ; héritage plafonné à 12 M€ ; écart maximal de salaires de 1 à 20 ; taxe Zucman.",
  how: NS, who: "Hauts revenus et hauts patrimoines ; dirigeants et salariés des entreprises concernées par l'écart de 1 à 20.",
  requires: "Des lois de finances, sous le contrôle du Conseil constitutionnel.",
  unknown: ["Barèmes et seuils.", "Rendement attendu : aucun chiffrage dans les sources consultées."],
  markers: ["loi_necessaire", "donnees_insuffisantes"],
  analysis: { juridique: "Le Conseil constitutionnel contrôle les lois fiscales, notamment au regard de l'égalité devant les charges publiques ; faute de barèmes publiés dans les sources consultées, aucune analyse n'est possible ici." } });
p("melenchon", "institutions", "Fonder une 6e République", "reforme_institutionnelle", "referendum_art11", {
  date: "2026-11-06", sources: ["lcp_mel", "legi_const"],
  short: "Passer à une 6e République par référendum, avec proportionnelle et abolition du 49.3.",
  what: "Passage à la 6e République par un référendum au titre de l'article 11 ; Assemblée nationale élue à la proportionnelle ; abolition de l'article 49.3 ; débat obligatoire sur les pétitions de plus de 500 000 signatures.",
  how: "Référendum de l'article 11 pour engager le processus constituant.",
  who: "L'ensemble des institutions et des électeurs.",
  requires: "Un référendum ; l'article 11 vise « tout projet de loi portant sur l'organisation des pouvoirs publics ».",
  unknown: ["Calendrier et composition de l'assemblée constituante."],
  markers: ["referendum_envisage", "revision_constitutionnelle", "calendrier_non_precise"],
  analysis: { juridique: "La voie normale de révision est l'article 89. L'usage de l'article 11 pour changer la Constitution a un précédent (1962) et reste juridiquement discuté.", institutionnel: "Le président peut décider seul de soumettre un projet au référendum de l'article 11, sur proposition du gouvernement pendant la durée des sessions." } });
p("melenchon", "energie", "Sortie progressive du nucléaire et 100 % renouvelables", "reforme_structurelle", "loi_ordinaire", {
  date: "2026-11-06", sources: ["lcp_mel", "rte"],
  short: "Poursuivre la sortie progressive du nucléaire et atteindre 100 % d'énergies renouvelables au plus tard en 2060.",
  what: "« Sortie progressive » du nucléaire ; 100 % d'énergies renouvelables « au plus tard en 2060 » ; baisse de 65 % des émissions de gaz à effet de serre d'ici 2033 ; « règle verte ».",
  how: NS, who: "Filière nucléaire, producteurs d'énergies renouvelables, consommateurs d'électricité.",
  requires: "Une loi de programmation de l'énergie ; des investissements dans la production et les réseaux.",
  unknown: ["Rythme de fermeture des réacteurs.", "Coût et financement."],
  markers: ["loi_necessaire", "financement_non_precise", "calendrier_non_precise"],
  analysis: { operationnel: "En 2025, le nucléaire a fourni 373 TWh, soit 68,1 % de la production d'électricité de France métropolitaine ; l'éolien et le solaire 82,5 TWh au total.", preuves: "L'horizon a été repoussé de 2050 (programme 2022) à 2060 (programme 2027)." } });

// ───────── Édouard Philippe
p("philippe", "retraites", "Retraite à 65 ans, 45 ans de cotisation et capitalisation collective", "reforme_structurelle", "loi_ordinaire", {
  date: "2026-11-18", sources: ["phi_ret", "cor"],
  short: "Porter l'âge de départ à 65 ans et la durée de cotisation à 45 ans en moins de dix ans, avec une capitalisation collective en complément.",
  what: "Âge de départ porté à 65 ans « progressivement », « en moins de dix ans » ; durée de cotisation portée à 45 ans ; capitalisation collective généralisée en complément de la répartition ; « 500 € par l'État dès le premier emploi ».",
  how: "Départs anticipés maintenus pour carrières longues ; âges de 55, 60 et 62 ans conservés pour handicap, incapacité permanente et invalidité ; critères de pénibilité à négocier.",
  who: "Tous les actifs ; selon le candidat, « un Français sur trois pourra partir avant 65 ans ».",
  requires: "Une loi ; une négociation avec les partenaires sociaux pour la pénibilité.",
  cost: "Aucun chiffrage sur la page ; ni hausse de cotisations ni baisse des pensions, selon le candidat.",
  unknown: ["Calendrier année par année.", "Rendement financier de la réforme.", "Coût des 500 € versés au premier emploi."],
  markers: ["loi_necessaire", "calendrier_non_precise", "donnees_insuffisantes"],
  analysis: { preuves: "Le COR relève que le recul de l'âge est le seul levier qui soutient l'emploi et l'activité ; l'âge moyen de départ était de 63,1 ans en 2025.", effets: "Taux d'emploi des 55-64 ans : 62 % en France contre 66 % dans l'Union en 2025 ; l'effet d'un relèvement à 65 ans sur l'emploi des seniors n'est pas chiffré dans les sources consultées." } });
p("philippe", "finances-publiques", "Règle d'or et déficit sous 2,5 % du PIB", "reduction_depense", "revision_constitutionnelle", {
  date: "2026-11-18", sources: ["phi_cp", "cdc"],
  short: "Près de 150 Md€ d'économies, 250 000 postes de fonctionnaires en moins et une règle d'or adoptée par référendum.",
  what: "« Ramener le déficit sous 2,5 % de la richesse nationale à la fin du quinquennat, soit près de 150 milliards d'économies. » Règle d'or constitutionnelle adoptée par référendum en début de mandat ; 250 000 postes en moins ; fusion ou privatisation d'une trentaine d'agences.",
  how: "Effort réparti pour moitié sur la dépense sociale, un quart sur l'État et les collectivités, un quart par la croissance ; assurance chômage plafonnée à 12 mois pour les moins de 50 ans ; trois jours de carence pour tous ; 30 % d'allocataires du RSA en moins.",
  who: "Demandeurs d'emploi, allocataires du RSA, agents publics, salariés en arrêt maladie.",
  requires: "Une révision constitutionnelle pour la règle d'or ; des lois de finances et de financement de la sécurité sociale.",
  cost: "Économies annoncées : près de 150 Md€ (chiffrage du candidat).",
  unknown: ["Chiffrage mesure par mesure.", "Un quart de l'effort repose sur la croissance, par nature incertaine."],
  markers: ["chiffrage_candidat", "revision_constitutionnelle", "referendum_envisage"],
  analysis: { financier: "La Cour des comptes chiffre à 89,6 Md€ (3,0 points de PIB) l'écart entre le déficit 2025 et celui qui stabiliserait la dette.", institutionnel: "Réviser la Constitution suppose un vote identique des deux assemblées avant référendum (article 89)." } });
p("philippe", "fiscalite", "50 milliards d'euros d'impôts de production en moins, aucun nouvel impôt", "baisse_prelevement", "loi_finances", {
  date: "2026-11-30", sources: ["phi_prog", "phi_cp"],
  short: "Baisser de 50 Md€ les impôts de production et ne créer aucun impôt pendant cinq ans.",
  what: "50 Md€ d'impôts de production en moins ; « Ne créer aucun nouvel impôt pendant cinq ans » ; zéro nouvelle norme et zéro surtransposition.",
  how: NS, who: "Entreprises ; collectivités bénéficiaires des impôts de production.",
  requires: "Des lois de finances ; une compensation pour les collectivités.",
  cost: "50 Md€ de recettes en moins (chiffrage du candidat), à rapprocher des 150 Md€ d'économies annoncées par ailleurs.",
  unknown: ["Calendrier.", "Articulation avec l'objectif de déficit."],
  markers: ["chiffrage_candidat", "loi_necessaire", "calendrier_non_precise"], analysis: {} });
p("philippe", "immigration", "Diviser par deux l'immigration légale", "reforme_structurelle", "loi_ordinaire", {
  date: "2026-11-30", sources: ["phi_prog", "te_phi", "insee_d_imm"],
  short: "Moitié moins d'immigration légale, moratoire sur le regroupement familial et dénonciation de l'accord de 1968 avec l'Algérie.",
  what: "Division par deux de l'immigration légale ; moratoire sur le regroupement familial ; dénonciation de l'accord franco-algérien de 1968 ; « verrou Schengen » imposant l'accord des partenaires avant une régularisation massive.",
  how: NS, who: "Candidats à l'immigration, familles, étudiants, employeurs.",
  requires: "Une loi ; la dénonciation d'un accord international ; une modification du droit de l'Union pour le verrou Schengen.",
  unknown: ["Quels motifs d'admission seraient réduits (études : 117 000 titres en 2025 ; famille : 91 000).", "Compatibilité du moratoire avec le droit européen et la Convention européenne des droits de l'homme : non analysée dans les sources consultées."],
  markers: ["loi_necessaire", "dependance_ue", "accord_international", "donnees_insuffisantes"],
  analysis: { preuves: "377 000 premiers titres de séjour délivrés en 2025 ; la France est au 22e rang de l'Union pour les premiers titres rapportés à la population.", juridique: "Toute l'Europe note que le verrou Schengen supposerait de modifier le droit de l'Union." } });
p("philippe", "energie", "Relancer le nucléaire : huit EPR supplémentaires", "investissement", "loi_ordinaire", {
  sources: ["te_phi", "phi_prog", "rte"],
  short: "Construire huit EPR en plus des six déjà prévus et baisser le prix de l'électricité pour l'industrie.",
  what: "Huit réacteurs EPR au-delà des six prévus ; accès préférentiel à l'énergie bas carbone française ; baisse du prix de l'électricité pour l'industrie.",
  how: NS, who: "Filière nucléaire, industriels, consommateurs.",
  requires: "Une loi de programmation de l'énergie ; des décisions d'investissement et des autorisations de sûreté.",
  unknown: ["Coût et financement.", "Calendrier de mise en service."],
  markers: ["financement_non_precise", "calendrier_non_precise"],
  analysis: { operationnel: "Le nucléaire a produit 373 TWh en 2025 (68,1 % de l'électricité)." } });

// ───────── Bruno Retailleau
p("retailleau", "institutions", "Étendre le référendum à toute la matière législative", "reforme_institutionnelle", "revision_constitutionnelle", {
  sources: ["ret_proj", "legi_const"],
  short: "Permettre de soumettre au référendum tout sujet relevant de la loi, dont l'immigration et le principe de précaution.",
  what: "01.01 « Ouvrir le référendum à toute la matière législative. » 01.05 « Supprimer le droit du sol et revenir à l'assimilation. » 01.09 « Faire fixer par la loi des quotas migratoires. » 01.11 « Supprimer le principe de précaution par référendum. »",
  how: NS, who: "Électeurs ; étrangers et enfants nés en France de parents étrangers.",
  requires: "Une révision de l'article 11 de la Constitution, dont le champ est aujourd'hui limité.",
  unknown: ["Ordre et calendrier des référendums."],
  markers: ["revision_constitutionnelle", "referendum_envisage", "calendrier_non_precise"],
  analysis: { juridique: "L'article 11 limite aujourd'hui le référendum à l'organisation des pouvoirs publics, aux réformes économiques, sociales ou environnementales et à la ratification de traités.", institutionnel: "La révision suppose l'accord de l'Assemblée nationale et du Sénat (article 89)." } });
p("retailleau", "finances-publiques", "Trajectoire financière : 146 milliards d'euros pour réduire le déficit", "reduction_depense", "loi_finances", {
  sources: ["ret_cp", "cdc"],
  short: "Une trajectoire de 197 Md€, dont 146 Md€ consacrés à la réduction du déficit, et une règle d'or.",
  what: "09.02 « La trajectoire financière du projet : 197 Md€, dont 146 Md€ pour réduire le déficit. » Fonctionnement de l'État et agences : 56 Md€ ; périmètre et dispositifs supprimés : 32 Md€ ; fraude : 8 Md€ ; règle d'or.",
  how: NS, who: "Agents publics, opérateurs de l'État, bénéficiaires des dispositifs supprimés.",
  requires: "Des lois de finances ; une révision constitutionnelle pour la règle d'or.",
  cost: "197 Md€ dont 146 Md€ de réduction du déficit (chiffrage du candidat).",
  unknown: ["Les sous-totaux affichés (56 + 32 + 8 = 96 Md€) ne correspondent ni à 146 ni à 197 Md€ ; la page n'explique pas l'écart.", "Horizon de la trajectoire."],
  markers: ["chiffrage_candidat", "revision_constitutionnelle", "estimations_divergentes"],
  analysis: { financier: "Repère : le déficit public 2025 est de 152,5 Md€ selon la Cour des comptes." } });
p("retailleau", "retraites", "Partir dès 63 ans, taux plein garanti à 65 ans, capital retraite", "reforme_structurelle", "loi_ordinaire", {
  sources: ["ret_retr", "cor"],
  short: "Départ possible dès 63 ans, taux plein garanti à 65 ans au lieu de 67, et un capital retraite pour chaque salarié.",
  what: "14.01 « Pouvoir partir dès 63 ans, à 65 ans pour un taux plein garanti. » 14.02 « Supprimer le couperet des 67 ans, en particulier pour les femmes. » 14.06 « Donner à chaque salarié un capital pour sa retraite. »",
  problem: "Selon le candidat : 1,7 cotisant pour un retraité dans le privé et « au moins 40 milliards d'euros » manquants chaque année.",
  how: "Pénibilité traitée métier par métier ; épargne retraite volontaire préservée.",
  who: "Salariés ; assurés aux carrières incomplètes, notamment les femmes.",
  requires: "Une loi.", cost: "Aucun chiffrage sur la page.",
  unknown: ["Durée de cotisation associée.", "Financement de l'abaissement de 67 à 65 ans de l'âge du taux plein.", "Mode d'alimentation du capital retraite."],
  markers: ["loi_necessaire", "financement_non_precise", "estimations_divergentes"],
  analysis: { financier: "Le COR chiffre le déficit du système à 5,1 Md€ en 2025 ; le candidat avance « au moins 40 milliards d'euros ». Les deux chiffres ne reposent visiblement pas sur le même périmètre ; la page du candidat ne précise pas sa convention." } });
p("retailleau", "pouvoir-achat", "500 euros par an pour chaque salarié et heures supplémentaires sans cotisations", "baisse_prelevement", "loi_finances", {
  sources: ["ret_trav"],
  short: "Rendre 500 € par an à tous les salariés et exonérer totalement les heures supplémentaires de cotisations sociales.",
  what: "03.01 « Rendre 500 euros par an à tous les salariés. » 03.02 « Exonérer totalement les heures supplémentaires de cotisations sociales. » 03.05 « Plafonner les aides sociales à 70 % du SMIC. »",
  problem: "Selon le candidat : les Français travaillent « trois semaines de moins par an » qu'un Allemand.",
  how: NS, who: "Salariés ; allocataires d'aides sociales.",
  requires: "Une loi de financement de la sécurité sociale.",
  cost: "Non chiffré dans le texte de la page (l'adresse du lien de la mesure 03.01 contient « 30-milliards », sans confirmation dans le texte).",
  unknown: ["Mécanisme des 500 € (baisse de cotisation, prime ?).", "Financement."],
  markers: ["financement_non_precise", "loi_necessaire"], analysis: {} });
p("retailleau", "europe", "Faire primer la Constitution sur les règles européennes", "reforme_institutionnelle", "revision_constitutionnelle", {
  sources: ["te_ret"],
  short: "Interdire d'appliquer une règle européenne contraire à la Constitution ou excédant les compétences de l'Union.",
  what: "Interdiction faite aux juges, au Parlement et aux administrations d'appliquer des règles ou une jurisprudence européennes contraires à la Constitution ou excédant les compétences de l'Union, sous le contrôle du Conseil constitutionnel ; pas de sortie de l'Union ; loi organique contre la surtransposition.",
  how: NS, who: "Juridictions, administrations, justiciables.",
  requires: "Une révision constitutionnelle.",
  unknown: ["Réaction de la Commission et de la Cour de justice (procédure d'infraction possible)."],
  markers: ["revision_constitutionnelle", "dependance_ue"],
  analysis: { juridique: "Selon Toute l'Europe, la CJUE revendique la primauté du droit de l'Union sur toutes les normes nationales, y compris constitutionnelles : une révision de la Constitution ne réglerait pas le conflit." } });

// ───────── Dominique de Villepin
p("villepin", "fiscalite", "Rétablir l'impôt sur la fortune", "hausse_prelevement", "loi_finances", {
  date: "2026-11-20", sources: ["vil_prog"],
  short: "Un impôt sur la fortune « suivant un barème proche de celui de 2016 ».",
  what: "Prop. 010 : rétablir l'impôt sur la fortune « suivant un barème proche de celui de 2016 ».",
  how: NS, who: "Hauts patrimoines.", requires: "Une loi de finances.",
  unknown: ["Seuil et taux exacts.", "Rendement attendu."],
  markers: ["loi_necessaire", "donnees_insuffisantes"], analysis: {} });
p("villepin", "fiscalite", "De plus de 400 taxes à neuf impôts", "reforme_structurelle", "loi_finances", {
  date: "2026-11-20", sources: ["vil_prog"],
  short: "Simplifier la fiscalité en passant de « plus de 400 taxes à seulement neuf impôts ».",
  what: "Prop. 048 : refonte de la fiscalité autour de neuf impôts.",
  how: NS, requires: "Des lois de finances successives.",
  unknown: ["Liste des neuf impôts.", "Gagnants et perdants de la refonte.", "Effet sur les recettes."],
  markers: ["loi_necessaire", "financement_non_precise", "calendrier_non_precise", "donnees_insuffisantes"], analysis: {} });
p("villepin", "retraites", "Un système de retraite à trois étages obligatoires", "reforme_structurelle", "loi_ordinaire", {
  date: "2026-11-20", sources: ["vil_prog"],
  short: "Clarifier le système « autour d'un système à trois étages obligatoires ».",
  what: "Prop. 162 : « une clarification du système de retraite autour d'un système à trois étages obligatoires ».",
  how: NS, requires: "Une loi.",
  unknown: ["Âge de départ et durée de cotisation.", "Nature du troisième étage."],
  markers: ["loi_necessaire", "donnees_insuffisantes", "calendrier_non_precise"], analysis: {} });
p("villepin", "logement", "Banque publique du logement et garantie locative universelle", "depense", "loi_ordinaire", {
  date: "2026-11-20", sources: ["vil_prog"],
  short: "Créer une « Banque publique du logement », une « Garantie Locative Universelle » et 30 000 places d'hébergement.",
  what: "Prop. 110 : « Banque publique du logement » ; prop. 111 : « Garantie Locative Universelle » ; prop. 133 : « 30 000 places d'hébergement ».",
  how: NS, who: "Locataires, accédants, personnes sans domicile.", requires: "Une loi et des crédits budgétaires.",
  unknown: ["Coût et financement."],
  markers: ["loi_necessaire", "financement_non_precise"], analysis: {} });
p("villepin", "europe", "Pacte de souveraineté européen", "europe", "union_europeenne", {
  date: "2026-11-20", sources: ["vil_prog"],
  short: "« Conclure un Pacte de souveraineté européen », avec un « Buy European Act » et une agence d'innovation de défense.",
  what: "Prop. 087 : « Conclure un Pacte de souveraineté européen » ; prop. 091 : « Buy European Act » ; prop. 089 : agence européenne d'innovation de type DARPA.",
  how: NS, requires: "Un accord entre États membres.",
  unknown: ["Contenu du pacte.", "États partenaires."],
  markers: ["dependance_ue", "accord_international", "donnees_insuffisantes"], analysis: {} });

export const PROPOSALS_RAW = list;
