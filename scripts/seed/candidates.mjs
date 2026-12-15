// Registre des candidatures au 2026-12-14. Aucune candidature n'est validée par le Conseil constitutionnel à cette date.
const V = "2026-12-14";
const list = [];
// k(id, name, sortKey, party, family, status, announced, roles, programme, website, extra)
const k = (id, name, sortKey, party, family, status, announced, roles, programme, website, extra = {}) =>
  list.push({ id, name, sortKey, party, family, familyNote: null, status, statusNote: null, announced, roles, programme, website, coverage: "essentielle", sources: ["te_list", "lcp_list"], verified: V,
    philosophy: null, priorities: [], record: [], evolutions: [], analyses: [], openQuestions: [], ...extra });
const P = (status, title = null, date = null, note = null, src = []) => ({ status, title, date, note, sources: src });
const NP = P("non_documente", null, null, "Aucun programme présidentiel analysé dans cette version.");

// ── Couverture détaillée (programme ou propositions consultés sur le site officiel)
k("attal", "Gabriel Attal", "Attal", "Renaissance", "Centre", "declaree", "2026-05-22", "Secrétaire général de Renaissance, ancien Premier ministre.",
  P("publie", "Prenons un temps d'avance – Ma vision pour la France", null, "PDF de 72 pages ; le site annonce 218 mesures.", ["att_pdf"]), "https://attalpresident.fr/",
  { coverage: "detaillee", sources: ["te_list", "ps_list", "att_pdf", "att_sal", "te_att", "ps_prim"],
    statusNote: "Candidature officialisée le 22 mai 2026. Son équipe participe aux discussions sur une primaire de la droite et du centre (17 novembre 2026), sans accord conclu à ce stade.",
    philosophy: "Le programme s'organise en quatre parties : « Les urgences », « Une France puissante », « Des vies meilleures », « Une autre présidence ». Il associe retour à l'équilibre budgétaire, hausse du salaire net et projet fédéral européen (« États-Unis d'Europe »).",
    priorities: ["Hausse du salaire net par la suppression de la CSG sur les revenus d'activité", "Retour à l'équilibre budgétaire en dix ans", "Réforme des institutions autour de trois axes : partager le pouvoir, simplifier, planifier", "Intégration européenne renforcée entre pays volontaires"],
    record: [{ text: "Ancien Premier ministre (fonction citée par les sources consultées ; dates et bilan non documentés dans cette version).", sources: ["te_list"] }],
    openQuestions: ["Le PDF du programme n'est pas daté : quelle version fait foi ?", "Le coût de la suppression de la CSG est annoncé à 40 Md€ dans le programme et à 40-50 Md€ sur le site : quelle base de calcul ?", "Participera-t-il à une primaire, et se retirerait-il en cas de défaite ?"] });
k("glucksmann", "Raphaël Glucksmann", "Glucksmann", "Place publique (candidat issu de la primaire « Choisir 2027 »)", "Gauche", "investie", "2026-10-11", "Député européen (Place publique).",
  P("partiel", "Révolution écologique (livret) et premières propositions", "2026-11-09", "Programme complet non publié au 10 décembre 2026 ; les volets social et immigration ne sont pas encore dévoilés.", ["glu_eco", "dg_prog", "te_glu"]), "https://glucks2027.fr/",
  { coverage: "detaillee", sources: ["te_list", "ps_list", "glu_eco", "glu_200", "te_glu", "dg_prog"],
    statusNote: "Vainqueur dès le premier tour de la primaire « Choisir 2027 » (PS, Place publique, Gauche républicaine et socialiste), tenue du 9 au 11 octobre 2026, avec 66,13 % (66,17 % selon une autre publication du même média).",
    philosophy: "Les documents publiés placent l'intégration européenne et la sortie des énergies fossiles au centre du projet, financées par une contribution accrue des plus hauts patrimoines.",
    priorities: ["Sortie des énergies fossiles : 200 Md€ d'investissement public sur cinq ans", "Europe « puissante » : majorité qualifiée, ressources propres, défense", "Contribution des plus hauts patrimoines"],
    record: [{ text: "A voté contre le Pacte européen sur la migration et l'asile en 2024, selon Toute l'Europe.", sources: ["te_glu"] }],
    openQuestions: ["Quelles mesures des documents de 2024-2025 seront reprises dans le programme de 2027 ?", "Quels paramètres (seuil, taux) pour la contribution exceptionnelle sur les patrimoines ?"] });
k("le-pen", "Marine Le Pen", "Le Pen", "Rassemblement national", "Extrême droite", "declaree", "2026-07-07", "Candidate du Rassemblement national.",
  P("non_publie", null, null, "Pas de programme complet publié ; orientations européennes (14 octobre 2026), réforme des retraites (17 novembre 2026), contre-budget du RN.", ["te_lep", "lep_brux", "ps_lep_retr"]), "https://marinelepen.com/",
  { coverage: "detaillee", sources: ["te_list", "ps_list", "ps_lepen1", "ps_lepen2", "te_lep", "lep_brux", "ps_lep_retr"],
    familyNote: "Public Sénat la range à l'extrême droite ; Toute l'Europe la présente sous l'intitulé « Rassemblement national ».",
    statusNote: "Candidature annoncée le 7 juillet 2026, jour de sa condamnation en appel (inéligibilité de 45 mois dont 30 avec sursis, sans exécution provisoire). Pourvoi en cassation : audience prévue le 4 mars 2027. Des juristes divergent sur son éligibilité ; c'est le Conseil constitutionnel qui arrêtera la liste des candidats.",
    philosophy: "Les textes consultés défendent une « Europe des nations » où « seuls les gouvernements ont l'autorité et la légitimité démocratique », sans sortie de l'Union.",
    priorities: ["Réforme des retraites avec départ entre 60 et 62 ans", "Baisse de la contribution française au budget européen", "Baisse de la TVA sur l'énergie"],
    openQuestions: ["Sa candidature sera-t-elle retenue par le Conseil constitutionnel ?", "Quand un programme complet et chiffré sera-t-il publié ?", "Qui porterait la candidature du RN en cas d'empêchement ? (non documenté dans les sources consultées)"] });
k("lisnard", "David Lisnard", "Lisnard", "Nouvelle Énergie", "Droite", "declaree", "2026-03-31", "Maire de Cannes, président de Nouvelle Énergie ; a quitté Les Républicains le 31 mars 2026.",
  P("publie", "Le programme de Nouvelle Énergie pour 2027", null, "Publié sur le site du mouvement ; le site de campagne n'était pas en ligne début décembre 2026.", ["lis_prog", "dg_prog", "te_lis"]), "https://www.unenouvelleenergie.fr/notre-programme/",
  { coverage: "detaillee", sources: ["te_list", "ps_list", "lis_prog", "lis_amb", "te_lis", "ps_prim", "lcp_prim"],
    statusNote: "Demande une primaire ouverte de la droite et du centre ; son mouvement précise qu'« aucun accord n'a été conclu à ce stade » (17 novembre 2026).",
    philosophy: "Toute l'Europe le décrit comme libéral sur le plan économique. Le programme met en avant la liberté (dont la capitalisation), une « réduction drastique des dépenses publiques », un « choc massif de dérégulation » et une « décentralisation radicale ».",
    priorities: ["Âge légal de la retraite à 65 ans et capitalisation", "Baisse des impôts de production", "Maîtrise de la politique migratoire par référendum", "Décentralisation"],
    openQuestions: ["Quel montant global d'économies, et sur quelles dépenses ?", "Quel calendrier pour le relèvement de l'âge légal ?"] });
k("melenchon", "Jean-Luc Mélenchon", "Mélenchon", "La France insoumise", "Gauche", "declaree", "2026-05-03", "Candidat de La France insoumise ; quatrième candidature à l'élection présidentielle.",
  P("publie", "L'Avenir en commun, le programme de la Nouvelle France", "2026-11-06", "212 pages, 1 069 mesures dont 238 nouvelles selon LFI.", ["mel_livre", "lcp_mel"]), "https://melenchon2027.fr/",
  { coverage: "detaillee", sources: ["te_list", "ps_list", "mel_livre", "lcp_mel", "te_mel"],
    familyNote: "Classé à gauche par Toute l'Europe ; les promoteurs de la primaire de la droite et du centre parlent d'« extrêmes » sans que les sources consultées détaillent ce classement.",
    statusNote: "Soutenu par Les Écologistes après un vote des adhérents (67 % pour, du 10 au 13 décembre 2026) ; Marine Tondelier s'est retirée le 13 décembre.",
    philosophy: "Le programme est structuré en six parties, de la « bifurcation écologique et sociale » à la fondation d'une 6e République et à « un monde ordonné ».",
    priorities: ["Retraite à 60 ans", "Smic à 1 700 € net", "6e République", "Planification écologique et sortie progressive du nucléaire"],
    evolutions: [
      { topic: "Objectif climatique", before: "Réduction de 65 % des émissions de gaz à effet de serre d'ici 2030 (programme 2022).", after: "Même objectif d'ici 2033 (programme 2027).", beforeDate: "2022", afterDate: "2026-11-06", explanation: "Aucune explication relevée dans la source consultée.", sources: ["lcp_mel"] },
      { topic: "100 % d'énergies renouvelables", before: "Horizon 2050 (programme 2022).", after: "« au plus tard en 2060 » (programme 2027).", beforeDate: "2022", afterDate: "2026-11-06", explanation: "Aucune explication relevée dans la source consultée.", sources: ["lcp_mel"] },
      { topic: "Rapport aux règles européennes", before: "Le programme publié le 6 novembre 2026 assume « la confrontation avec les institutions européennes ».", after: "L'accord avec Les Écologistes du 13 décembre 2026 abandonne le mot « désobéissance » et privilégie clauses de sauvegarde et dérogations au cas par cas.", beforeDate: "2026-11-06", afterDate: "2026-12-13", explanation: "Évolution liée à l'accord de coalition, selon Toute l'Europe.", sources: ["te_mel"] }],
    openQuestions: ["Aucun chiffrage global du programme n'a été trouvé dans les sources consultées.", "Sur l'OTAN, la portée de l'accord avec Les Écologistes reste disputée entre les deux partis."] });
k("philippe", "Édouard Philippe", "Philippe", "Horizons", "Centre", "declaree", "2024-09-03", "Président d'Horizons, maire du Havre, ancien Premier ministre.",
  P("publie", "Le programme (18 thèmes, 264 questions-réponses)", "2026-11-30", "Publié par thèmes sur le site ; livre « Le Pari de la vérité » paru le 9 décembre 2026.", ["phi_prog"]), "https://www.edouardphilippe.fr/",
  { coverage: "detaillee", sources: ["te_list", "ps_list", "phi_prog", "phi_ret", "phi_cp", "te_phi", "lcp_prim"],
    familyNote: "Classé au centre par Toute l'Europe et Public Sénat, qui notent qu'il cherche à rassembler une partie du centre et de la droite.",
    statusNote: "Candidat depuis septembre 2024 (le 3 ou le 4 selon les sources). Refuse de participer à une primaire : « Je n'y participerai pas, point ».",
    philosophy: "Le programme est organisé autour de quatre blocs : l'ordre et la protection, une économie forte et des comptes en ordre, l'avenir des enfants et la qualité de vie, les grands défis de demain.",
    priorities: ["Retraite à 65 ans et capitalisation collective", "Règle d'or budgétaire et déficit sous 2,5 % du PIB", "Baisse de 50 Md€ des impôts de production", "Division par deux de l'immigration légale"],
    record: [{ text: "Ancien Premier ministre et maire du Havre (fonctions citées par les sources consultées ; bilan non documenté dans cette version).", sources: ["te_list"] }],
    openQuestions: ["Quel calendrier précis pour passer à 65 ans ?", "Comment se répartissent les « près de 150 milliards d'économies » mesure par mesure ?"] });
k("retailleau", "Bruno Retailleau", "Retailleau", "Les Républicains", "Droite", "investie", "2026-02-12", "Candidat désigné par les adhérents des Républicains.",
  P("en_cours", "Le projet (3 ambitions, 19 thèmes, 144 mesures)", null, "Six thèmes sont encore marqués « À venir » : Justice, Sécurité, Culture, Santé, Tourisme, Écologie.", ["ret_proj", "te_ret"]), "https://www.avecretailleau.fr/projet",
  { coverage: "detaillee", sources: ["te_list", "ps_list", "ret_proj", "ret_retr", "ret_cp", "ret_trav", "te_ret", "ps_prim"],
    statusNote: "Campagne lancée le 12 février 2026 ; désigné par les adhérents de LR le 19 avril 2026 (73,8 %). Son équipe participe aux discussions sur une primaire de la droite et du centre.",
    philosophy: "Le site présente un projet « radical parce que l'heure l'exige, sérieux parce que je serai prêt le premier jour », articulé autour de la souveraineté populaire (référendum), de la réduction du déficit et du travail.",
    priorities: ["Référendum étendu à toute la matière législative", "Réduction du déficit : 146 Md€", "Départ à la retraite dès 63 ans, taux plein garanti à 65 ans", "Maîtrise de l'immigration par quotas"],
    openQuestions: ["Les montants de la page « Comptes publics » ne se recoupent pas : quel est le détail de la trajectoire de 197 Md€ ?", "Six thèmes du projet ne sont pas encore publiés."] });
k("villepin", "Dominique de Villepin", "Villepin", "La France humaniste", "Positionnement transversal revendiqué", "declaree", "2026-11-20", "Ancien Premier ministre (2005-2007), fondateur de La France humaniste (juin 2025).",
  P("publie", "Réussir à nouveau", "2026-11-20", "258 propositions en 25 chapitres ; pas de chiffrage global sur la page consultée.", ["vil_prog", "dg_prog"]), "https://lafrancehumaniste.fr/programme/reussir-a-nouveau/",
  { coverage: "detaillee", sources: ["te_list", "lcp_list", "vil_prog", "dg_prog"],
    familyNote: "Toute l'Europe rapporte qu'il présente un « positionnement transversal » ; les sources consultées ne le rattachent pas à une famille.",
    philosophy: "Le programme est découpé en quatre parties : « Dire la vérité », « Redresser l'État », « Vivre ensemble », « Continuer la France ».",
    priorities: ["Rétablissement de l'impôt sur la fortune", "Simplification fiscale : de plus de 400 taxes à neuf impôts", "Pacte de souveraineté européen"],
    openQuestions: ["Aucun chiffrage global ni source de financement sur la page consultée.", "Quels âges et montants pour le système de retraite « à trois étages » ?"] });

// ── Couverture essentielle : candidature recensée, programme non analysé
k("arthaud", "Nathalie Arthaud", "Arthaud", "Lutte ouvrière", "Non classé dans les sources consultées", "declaree", "2025-12-08", "Quatrième candidature.", NP, null, { sources: ["te_list", "lcp_list", "wiki_en"] });
k("asselineau", "François Asselineau", "Asselineau", "Union populaire républicaine", "Non classé dans les sources consultées", "declaree", null, null, NP, null);
k("batho", "Delphine Batho", "Batho", "Génération écologie", "Écologistes", "declaree", null, "Ancienne ministre de l'Écologie.", NP, null, { statusNote: "Présentée par Toute l'Europe comme la principale candidate écologiste après le retrait de Marine Tondelier ; LCP la rangeait encore début décembre parmi les indécis.", sources: ["te_list", "lcp_list", "ps_list"] });
k("becht", "Olivier Becht", "Becht", "Sans parti indiqué (député apparenté Ensemble pour la République)", "Centre", "declaree", "2026-09-24", "Député du Haut-Rhin, ancien ministre délégué au Commerce extérieur (2022-2024).", NP, null, { familyNote: "Il revendique l'étiquette d'« extrême centre », selon Toute l'Europe." });
k("bertrand", "Xavier Bertrand", "Bertrand", "Sans parti indiqué (issu des Républicains)", "Droite", "potentielle", null, "Président de la région Hauts-de-France.", NP, null, { statusNote: "A confirmé le 27 août 2026 son intention d'être candidat et d'officialiser d'ici la fin de l'année ; refuse une primaire. Pas d'officialisation relevée au 14 décembre 2026.", sources: ["te_list", "lcp_list", "ps_list"] });
k("branco", "Juan Branco", "Branco", "Les Ruches", "Non classé dans les sources consultées", "declaree", null, null, P("publie", "La Voie – Pour sauver le peuple Français", null, "Programme recensé par le jeu de données data.gouv.fr ; non consulté dans cette version.", ["dg_prog"]), null, { sources: ["te_list", "lcp_list", "dg_prog"] });
k("cazeneuve", "Bernard Cazeneuve", "Cazeneuve", "La Convention", "Gauche", "declaree", null, "Ancien Premier ministre.", NP, null, { statusNote: "Sources contradictoires : Toute l'Europe (14 décembre 2026) le compte parmi les candidats annoncés ; Wikipedia indique qu'il a soutenu Raphaël Glucksmann le 22 octobre 2026. À vérifier.", sources: ["te_list", "wiki_en"] });
k("dupont-aignan", "Nicolas Dupont-Aignan", "Dupont-Aignan", "Debout la France", "Non classé dans les sources consultées", "declaree", "2026-09-19", "Quatrième candidature.", NP, null, { sources: ["te_list", "lcp_list", "wiki_en"] });
k("egger", "Clara Egger", "Egger", "Solution démocratique", "Non classé dans les sources consultées", "declaree", null, null, P("publie", "Programme de Solution démocratique à l'élection présidentielle 2027", "2026-11-05", "Recensé par le jeu de données data.gouv.fr ; non consulté dans cette version.", ["dg_prog"]), null, { sources: ["te_list", "lcp_list", "dg_prog"] });
k("kazib", "Anasse Kazib", "Kazib", "Révolution permanente", "Non classé dans les sources consultées", "declaree", "2026-06-01", null, NP, null, { sources: ["te_list", "lcp_list", "wiki_en"] });
k("labib", "Selma Labib", "Labib", "NPA-Révolutionnaires", "Non classé dans les sources consultées", "declaree", "2026-06-17", null, NP, null, { sources: ["te_list", "lcp_list", "wiki_en"] });
k("lalanne", "Francis Lalanne", "Lalanne", "France Libre", "Non classé dans les sources consultées", "declaree", "2026-08-19", "Chanteur.", NP, null, { sources: ["te_list", "lcp_list", "wiki_en"] });
k("markovic", "Mira Markovic", "Markovic", "Parti animaliste", "Non classé dans les sources consultées", "declaree", null, null, NP, null);
k("mathieu", "Benoît Mathieu", "Mathieu", "Sans parti indiqué", "Non classé dans les sources consultées", "declaree", null, "Ingénieur.", NP, null);
k("mikolajczak", "Antoine Mikolajczak", "Mikolajczak", "Équinoxe", "Non classé dans les sources consultées", "declaree", null, null, NP, null);
k("philippot", "Florian Philippot", "Philippot", "Les Patriotes", "Non classé dans les sources consultées", "declaree", "2026-05-09", null, NP, null, { sources: ["te_list", "lcp_list", "wiki_en"] });
k("polony", "Natacha Polony", "Polony", "Sans parti (société civile)", "Non classé dans les sources consultées", "declaree", "2026-10-14", "Journaliste et essayiste ; candidature annoncée sur France Inter.", NP, null);
k("riner", "Teddy Riner", "Riner", "Sans parti (société civile)", "Non classé dans les sources consultées", "declaree", "2026-11-09", "Judoka, triple champion olympique en individuel ; candidature annoncée au Parisien (« ni de droite, ni de gauche »).", NP, null);
k("roussel", "Fabien Roussel", "Roussel", "Parti communiste français", "Gauche", "investie", "2026-09-06", "Secrétaire national du PCF, maire de Saint-Amand-les-Eaux ; deuxième candidature consécutive.", NP, null, { statusNote: "Candidature validée par les adhérents du PCF le 6 septembre 2026 (72 %).", sources: ["te_list", "ps_list"] });
k("zemmour", "Éric Zemmour", "Zemmour", "Reconquête", "Droite / extrême droite selon les sources", "declaree", "2026-11-10", "Président de Reconquête ; deuxième candidature.", NP, null, { familyNote: "Toute l'Europe le présente dans le bloc « droite » ; Public Sénat le range à l'extrême droite ; un participant aux discussions sur la primaire le dit exclu car d'extrême droite.", statusNote: "Officialisation sur TF1 le 10 novembre 2026 selon Toute l'Europe ; Wikipedia indique le 17 septembre 2026. Date à recouper.", sources: ["te_list", "ps_list", "ps_prim", "wiki_en"] });
// Candidatures peu médiatisées recensées par LCP (3 décembre 2026)
for (const [id, name, sk, party] of [["billetdoux", "Augustin Billetdoux", "Billetdoux", "Sans parti indiqué"], ["cheve", "Joël Chevé", "Chevé", "La France adulte"], ["collovati", "Christian Collovati", "Collovati", "Sans parti indiqué"], ["durif", "Sylvain Durif", "Durif", "Sans parti indiqué"], ["legendre", "Jean-François Legendre", "Legendre", "À nous maintenant"], ["mlekuz", "Manolo Mlekuz", "Mlekuz", "Trajectoire"], ["rohou", "Erwan Rohou", "Rohou", "Mouvement écologiste indépendant"]])
  k(id, name, sk, party, "Non classé dans les sources consultées", "declaree", null, null, NP, null, { sources: ["lcp_list"] });
k("fauvergue", "Jean-Michel Fauvergue", "Fauvergue", "Sans parti indiqué", "Non classé dans les sources consultées", "declaree", null, null, NP, null, { statusNote: "Mentionné par une seule source secondaire (Wikipedia) ; à confirmer par une source de presse ou officielle.", sources: ["wiki_en"] });

// ── Candidatures potentielles
const pot = (id, name, sk, party, family, roles, note, src = ["lcp_list"]) => k(id, name, sk, party, family, "potentielle", null, roles, NP, null, { statusNote: note, sources: src });
pot("hollande", "François Hollande", "Hollande", "Parti socialiste", "Gauche", "Ancien président de la République.", "Non déclaré ; une trentaine de soutiens l'ont appelé à se présenter (tribune révélée le 30 novembre 2026) ; il prévoit d'attendre janvier.", ["lcp_list", "te_list"]);
pot("lassalle", "Jean Lassalle", "Lassalle", "Résistons", "Non classé dans les sources consultées", null, "« Pourrait » être candidat selon Toute l'Europe (campagne de financement participatif) ; LCP le compte parmi les candidatures annoncées.", ["te_list", "lcp_list"]);
pot("le-maire", "Bruno Le Maire", "Le Maire", "Sans parti indiqué", "Non classé dans les sources consultées", "Ancien ministre.", "A présenté 50 propositions le 12 novembre 2026 ; pas de candidature déclarée.");
pot("breton", "Thierry Breton", "Breton", "Sans parti indiqué", "Non classé dans les sources consultées", "Ancien commissaire européen.", "N'a pas exclu d'être candidat.");
pot("borne", "Élisabeth Borne", "Borne", "Renaissance", "Centre", "Députée, ancienne Première ministre.", "N'a pas exclu d'être candidate.");
pot("lagarde", "Christine Lagarde", "Lagarde", "Sans parti indiqué", "Non classé dans les sources consultées", null, "Spéculations après l'annonce de son départ anticipé de la BCE ; aucune déclaration de candidature.");
pot("pigasse", "Matthieu Pigasse", "Pigasse", "Sans parti indiqué", "Gauche", null, "N'a pas exclu d'être candidat ; favorable à une alliance de la gauche.");
pot("platret", "Gilles Platret", "Platret", "Ex-Les Républicains", "Non classé dans les sources consultées", "Maire de Chalon-sur-Saône.", "Cité par LCP parmi les personnalités qui n'ont pas tranché.");

// ── Candidatures retirées
const ret = (id, name, sk, party, family, date, note, src = ["te_list"]) => k(id, name, sk, party, family, "retiree", null, null, NP, null, { statusNote: note, withdrawn: date, sources: src });
ret("tondelier", "Marine Tondelier", "Tondelier", "Les Écologistes", "Écologistes", "2026-12-13", "Désignée par les adhérents le 8 décembre 2025 (86 %) ; retirée le 13 décembre 2026 après le vote des adhérents (67 %) en faveur d'une candidature commune avec Jean-Luc Mélenchon. Programme « Pour une prospérité écologique » publié le 13 juillet 2026.", ["te_list", "wiki_en", "dg_prog"]);
ret("ruffin", "François Ruffin", "Ruffin", "Debout !", "Gauche", "2026-11-21", "Candidat depuis mai 2026 ; retiré le 21 novembre 2026 en invoquant « l'impasse » ; ne soutient personne.");
ret("bouamrane", "Karim Bouamrane", "Bouamrane", "Parti socialiste", "Gauche", "2026-12-03", "Maire de Saint-Ouen-sur-Seine ; retiré le 3 décembre 2026, soutient Raphaël Glucksmann.");
ret("massard", "Lydie Massard", "Massard", "Union démocratique bretonne", "Non classé dans les sources consultées", "2026-09-09", "Retirée le 9 septembre 2026.");
ret("wauquiez", "Laurent Wauquiez", "Wauquiez", "Les Républicains", "Droite", "2026-07-01", "S'est retiré après le vote des adhérents LR et a soutenu Édouard Philippe (1er juillet 2026), selon Wikipedia.", ["wiki_en"]);
ret("autain", "Clémentine Autain", "Autain", "L'Après", "Gauche", "2026-07-11", "A renoncé le 11 juillet 2026, selon Wikipedia.", ["wiki_en"]);
ret("lucas-landy", "Benjamin Lucas-Landy", "Lucas-Landy", "Sans parti indiqué", "Gauche", "2026-07-07", "S'est retiré de la primaire de la gauche unitaire le 7 juillet 2026, selon Wikipedia.", ["wiki_en"]);

export const CANDIDATES_RAW = list;
