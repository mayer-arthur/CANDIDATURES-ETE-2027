// Contenu bilingue commun aux candidatures. Les paramètres par employeur viennent d’entreprise.js.
const liensProjets = {
  collecte: "https://github.com/mayer-arthur/site-quarto-personnel/blob/main/pages/realisations/github-actions.qmd",
  jointure: "https://github.com/mayer-arthur/site-quarto-personnel/blob/main/pages/realisations/defi-2.qmd"
};

window.CANDIDATURE = {
  entreprise: "",
  poste: "Stage en biostatistique ou en analyse de données",
  lieu: "Kirkland et l’ouest de Montréal",
  periode: "Été 2027",
  theme: {
    primaire: "#3734a7",
    accent: "#dcdfff"
  },
  accroche: "Je cherche un stage en biostatistique, en programmation statistique ou en analyse de données de santé. Mes projets couvrent l’analyse de survie, la validation des données et l’actualisation automatique d’un tableau de bord Shiny.",
  engagements: [
    {
      titre: "Vérifier les données avant l’analyse",
      description: "Je contrôle les jointures, les effectifs et les données manquantes avant de calculer les résultats. Dans mes projets, ces vérifications m’ont permis de repérer des doublons et d’éviter des comparaisons trompeuses."
    },
    {
      titre: "Documenter les choix d’analyse",
      description: "Dans mes rapports Quarto, je rassemble le code, les résultats et les diagnostics pour que mes collègues puissent reprendre l’analyse et comprendre la portée des conclusions."
    }
  ],
  projets: [
    {
      id: "survie",
      vedette: true,
      categorie: "Biostatistique · Essai clinique",
      titre: "Analyse de survie en oncologie",
      description: "J’ai analysé le temps jusqu’au décès de 137 patients d’un essai historique de la Veterans Administration sur le cancer du poumon. Je voulais savoir ce que les données permettaient de conclure sur la survie avec le traitement expérimental.",
      outils: ["R", "survival", "Quarto"],
      parcours: [
        { titre: "Préparer les données", description: "Vérifier le codage des traitements, du suivi et de la censure." },
        { titre: "Comparer les groupes", description: "Estimer les courbes de Kaplan–Meier et comparer les modèles de Cox bruts et ajustés." },
        { titre: "Vérifier le modèle", description: "Examiner l’hypothèse de risques proportionnels et documenter les résultats dans Quarto." }
      ],
      details: [
        { titre: "Données et analyse", description: "J’ai vérifié les groupes, les temps de suivi et le codage des 128 décès et des 9 observations censurées. J’ai estimé les courbes de Kaplan–Meier, appliqué un test du log-rank et comparé les modèles de Cox brut et ajusté." },
        { titre: "Résultat", description: "Pour le traitement expérimental par rapport au traitement standard, le rapport des risques instantanés brut est de 1,02 (IC à 95 % de 0,71 à 1,45). Cet intervalle reste compatible avec une diminution ou une augmentation du risque." },
        { titre: "Diagnostic et limite", description: "Le test global fondé sur les résidus de Schoenfeld met en défaut l’hypothèse des risques proportionnels dans le modèle ajusté. Ce diagnostic limite l’interprétation d’un rapport constant. Le petit échantillon historique limite aussi la généralisation." }
      ]
    },
    {
      id: "shiny",
      categorie: "Santé publique · Projet d’équipe",
      titre: "Suivre les délais aux urgences avec Shiny",
      description: "Dans un projet d’équipe sur les urgences du Québec, j’ai écrit le collecteur R et configuré GitHub Actions pour 16 régions. L’actualisation que j’ai prototypée a été intégrée à l’application Shiny pour mettre à jour les tableaux et graphiques sans redéploiement.",
      outils: ["R", "Shiny", "GitHub Actions", "API GitHub"],
      parcours: [
        { titre: "Collecte programmée", description: "GitHub Actions lance le script R aux heures prévues." },
        { titre: "Historique privé", description: "Les relevés valides alimentent le CSV versionné." },
        { titre: "Tableau de bord Shiny", description: "Le prototype vérifie la source à l’ouverture, puis toutes les 15 minutes pendant l’utilisation." }
      ],
      details: [
        { titre: "Collecte et actualisation", description: "Le workflow est programmé trois fois par jour et enregistre le CSV versionné lorsqu’il change. Shiny lit ce fichier privé avec une authentification côté serveur à l’ouverture, toutes les 15 minutes pendant la session et à la demande." },
        { titre: "Reprise après erreur", description: "J’ai prévu un contrôle du CSV, le maintien des dernières données valides en cas d’échec et une copie locale de secours au démarrage. Les tests hors ligne simulent des pannes et la reprise, vérifient les calculs pour les 16 régions et rejettent un historique tronqué." },
        { titre: "Portée des indicateurs", description: "Le tableau de bord repose sur des relevés à des heures précises. Des valeurs régionales peuvent manquer et l’actualisation de l’écran ne rend pas la collecte continue." }
      ],
      lien: { url: liensProjets.collecte, libelle: "Voir la partie collecte" }
    },
    {
      id: "jointure",
      categorie: "Qualité des données · Défi technique",
      titre: "Choisir une clé de jointure qui préserve les lots",
      description: "Au Défi 2 du cours STT-6230, j’ai comparé deux scénarios de surtaxe sur 10 lots fictifs. Le même code pouvait apparaître dans plusieurs tables tarifaires. Une jointure sur le code seul produisait 25 lignes dans le deuxième scénario.",
      outils: ["R", "Jointures", "Quarto"],
      details: [
        { titre: "Clé et contrôles", description: "J’ai gardé les codes sous forme de texte, vérifié l’unicité de la paire source–code et contrôlé le nombre de lignes après la jointure. La clé composite conserve exactement un enregistrement par lot dans chaque scénario." },
        { titre: "Résultat simulé", description: "Pour les neuf lots calculables, la surtaxe passe de 32 500 à 61 750 CAD. Un calcul manuel retrouve les 20 000 CAD de surtaxe du lot de 40 000 CAD au taux de 50 %." },
        { titre: "Valeurs manquantes", description: "La valeur inconnue du dixième lot empêche de calculer sa surtaxe et le total des dix lots. Un taux de 0 % a un sens distinct et correspond ici à un code absent de la table tarifaire du scénario." }
      ],
      lien: { url: liensProjets.jointure, libelle: "Voir l’étude de cas" }
    },
    {
      id: "prevision",
      categorie: "Prévision · Séries chronologiques",
      titre: "Prévoir des ventes et valider les écarts",
      description: "J’ai construit une série de ventes nettes à partir de 32 mois de facturation. Pour évaluer les modèles dans l’ordre du temps, j’ai comparé neuf approches à huit dates de départ et produit des prévisions jusqu’à sept mois d’avance.",
      outils: ["R", "Quarto", "Séries chronologiques"],
      details: [
        { titre: "Sélection du modèle", description: "Le modèle ETS segmenté arrive en tête des tests sur l’historique. Son erreur absolue pondérée (WAPE) est de 4,02 %." },
        { titre: "Comparaison d’avril à septembre 2026", description: "J’ai évalué les prévisions sauvegardées sans réajuster les modèles. La référence saisonnière naïve obtient une WAPE de 6,67 %, contre 14,84 % pour l’ETS segmenté. Le modèle retenu sur l’historique s’est donc moins bien comporté sur ces mois." },
        { titre: "Limite du bilan", description: "Octobre est exclu parce que les données sont partielles. Le bilan demeure rétrospectif et provisoire. La date d’émission des prévisions et la clôture comptable n’ont pas été confirmées." }
      ]
    },
    {
      id: "laliga",
      categorie: "Simulation statistique · Concordia",
      titre: "Prédire le classement final de LaLiga 2025–2026",
      description: "Pour mon cours Topics in Statistics, j’ai modélisé la fin de saison des 20 clubs à partir des résultats des 12 premières journées. L’objectif était d’estimer les probabilités de finir champion, dans les quatre premiers ou dans la zone de relégation.",
      outils: ["Python", "Monte-Carlo", "Lois de Poisson", "Bootstrap exploratoire"],
      details: [
        { titre: "Des résultats observés aux scores simulés", description: "J’ai estimé les forces offensives et défensives des clubs à partir des matchs joués. Le modèle tire séparément les buts à domicile et à l’extérieur selon des lois de Poisson. J’ai aussi exploré le bootstrap au cours du projet." },
        { titre: "10 000 scénarios de fin de saison", description: "Chaque scénario rejoue les 260 matchs restants. Les 10 000 scénarios représentent 2,6 millions de matchs simulés. Après chaque scénario, je recalcule les points et le classement." },
        { titre: "Probabilités par club", description: "Je compte la proportion de scénarios où chaque club termine premier, parmi les quatre premiers ou parmi les trois derniers. Dans le tableau exporté, le Real Madrid finit premier dans 43,37 % des scénarios et le FC Barcelone dans 42,00 %." },
        { titre: "Deux façons de lire la projection", description: "Le classement par points moyens résume les 10 000 scénarios. Les probabilités de rang indiquent à quelle fréquence chaque club atteint une position. Le tableau ci-dessous compare le classement par points moyens au résultat officiel." }
      ],
      comparaison: {
        "titre": "Comparaison au classement final",
        "resume": "Le FC Barcelone a remporté le titre avec 94 points. Le classement par points moyens simulés a retrouvé les quatre clubs du top 4 et deux des trois relégués.",
        "ouverture": "Voir le tableau et les limites",
        "legende": "Rang et points des quatre premiers",
        "colonnes": [
          "Club",
          "Projection",
          "Réel"
        ],
        "lignes": [
          [
            "FC Barcelone",
            "2e · 83,47",
            "1er · 94"
          ],
          [
            "Real Madrid",
            "1er · 84,01",
            "2e · 86"
          ],
          [
            "Villarreal",
            "4e · 75,85",
            "3e · 72"
          ],
          [
            "Atlético de Madrid",
            "3e · 76,78",
            "4e · 69"
          ]
        ],
        "bilan": "Sur les 20 clubs, les écarts absolus moyens sont de 2,9 places et de 5,27 points. La corrélation des rangs de Spearman est de 0,759. Les points projetés sont les moyennes de l’export à 10 000 scénarios.",
        "limiteTitre": "Limites du modèle et du bilan",
        "limites": [
          "Les buts à domicile et à l’extérieur sont tirés séparément. Le modèle suppose donc que les deux scores sont indépendants pour un match donné.",
          "Le départage simulé utilise la différence de buts générale puis les buts marqués. Le règlement officiel donne d’abord la priorité aux confrontations directes.",
          "Le bilan porte sur une seule saison. Évaluer la calibration des probabilités demanderait des prévisions comparables sur plusieurs saisons.",
          "Le notebook conserve une exécution distincte de 200 scénarios. Pour reproduire l’export à 10 000 scénarios, il faudrait retrouver la fonction d’estimation des buts utilisée pour cet export."
        ],
        "sources": [
          {
            "libelle": "Classement final · RFEF",
            "url": "https://rfef.es/sites/default/files/2026-11/MEMORIA_RFEF_2025-2026_05.11.2026_baja.pdf?cb=8c3e3921#page=115"
          },
          {
            "libelle": "Règles de départage · RFEF",
            "url": "https://rfef.es/sites/default/files/2025-06/1._CNL_Primera_y_Segunda_Division.pdf#page=7"
          }
        ]
      }
    },
    {
      id: "jury",
      categorie: "Programmation R · Université Laval",
      titre: "Tester une règle de classement avec des notes à égalité",
      description: "Au Défi 3 du cours STT-6230, j’ai comparé deux règles de notation pour trois courts métrages. La première utilise les cinq notes du jury. La deuxième moyenne les trois notes centrales.",
      outils: ["R", "S3", "ggplot2", "Quarto"],
      details: [
        { titre: "Le cas qui révèle l’erreur", description: "Avec les notes 2, 2, 6, 8 et 10, un filtre qui enlève toutes les valeurs extrêmes donne 7 au lieu de 5,33. Je trie les notes et retiens les positions 2 à 4 pour enlever exactement une occurrence à chaque extrémité." },
        { titre: "Tests de validation", description: "J’ai comparé l’objet S3 et les sorties des méthodes print et plot à un objet de référence. J’ai aussi testé le cas où les cinq notes sont identiques. Le rapport de cours documente l’aide de Codex." },
        { titre: "Résultat et portée", description: "Le gagnant passe de Hors champ à Reflets selon la règle. Les agrégats sont compatibles avec un à quatre jurés ayant préféré Reflets à Hors champ. Ils ne permettent pas de déduire un nombre unique." }
      ]
    }
  ],
  lettre: {
    ouverture: "Je poursuis une maîtrise en biostatistique à l’Université Laval après un baccalauréat en statistique à l’Université Concordia. Je cherche un stage à l’été 2027 en biostatistique, en programmation statistique ou en analyse de données de santé.",
    motivation: "Je souhaite contribuer à des analyses qui répondent à une question de santé, de la préparation des données jusqu’à la validation des résultats et à la rédaction de rapports.",
    preuves: [
      "Dans un projet sur le cancer du poumon, j’ai analysé les données de survie d’un essai clinique dans R. J’ai comparé les groupes avec les courbes de Kaplan–Meier et des modèles de Cox bruts et ajustés. J’ai ensuite examiné l’hypothèse de risques proportionnels et consigné les diagnostics dans Quarto pour faciliter la relecture des résultats.",
      "Dans un projet d’équipe sur les délais aux urgences du Québec, j’ai automatisé la collecte des indicateurs avec GitHub Actions et relié le tableau de bord Shiny aux données collectées. J’ai testé les mises à jour et le comportement de l’application en cas d’échec de lecture. Le tableau de bord pouvait ainsi afficher les nouvelles données sans redéploiement après chaque collecte."
    ],
    conclusion: "J’aimerais échanger avec vous au sujet des besoins de vos équipes pour l’été 2027 et de la façon dont je pourrais contribuer à leurs projets. Je vous remercie de votre attention."
  }
};

const anglais = document.documentElement.lang === "en-CA";
if (anglais) {
  window.CANDIDATURE = {
    ...window.CANDIDATURE,
    poste: "Internship in biostatistics or data analysis",
    lieu: "Kirkland and Montréal’s West Island",
    periode: "Summer 2027",
    accroche: "I am seeking an internship in biostatistics, statistical programming, or health data analysis. My projects include survival analysis, data validation, and a Shiny dashboard that refreshes automatically.",
    engagements: [
      {
        titre: "Check the data before analysis",
        description: "I check joins, counts, and missing values before calculating results. In my projects, these checks have helped me catch duplicates and avoid misleading comparisons."
      },
      {
        titre: "Document analytical decisions",
        description: "I bring code, results, and diagnostics together in Quarto so others can reproduce the analysis and understand what the results support."
      }
    ],
    projets: [
      {
        id: "survie",
        vedette: true,
        categorie: "Biostatistics · Clinical trial",
        titre: "Survival analysis in oncology",
        description: "I analysed time to death for 137 patients in a historical Veterans Administration lung cancer trial. I wanted to understand what the data could establish about survival under the experimental treatment.",
        outils: ["R", "survival", "Quarto"],
        parcours: [
          { titre: "Prepare the data", description: "Check the coding of treatments, follow-up times, and censoring." },
          { titre: "Compare the groups", description: "Estimate Kaplan–Meier curves and compare unadjusted and adjusted Cox models." },
          { titre: "Check the model", description: "Assess the proportional hazards assumption and document the results in Quarto." }
        ],
        details: [
          { titre: "Data and analysis", description: "I checked treatment groups, follow-up times, and the coding of 128 deaths and nine censored observations. I estimated Kaplan–Meier curves, ran a log-rank test, and compared unadjusted and adjusted Cox models." },
          { titre: "Result", description: "The unadjusted hazard ratio for experimental versus standard treatment was 1.02 (95% CI 0.71–1.45). The interval is compatible with either a decrease or an increase in hazard." },
          { titre: "Diagnostic and limitation", description: "The global Schoenfeld residual test indicated a proportional hazards violation in the adjusted model. This limits the interpretation of a constant hazard ratio. The small historical sample also limits generalizability." }
        ]
      },
      {
        id: "shiny",
        categorie: "Public health · Team project",
        titre: "Tracking emergency department wait times with Shiny",
        description: "For a team project on Quebec emergency departments, I wrote the R collector and configured GitHub Actions for 16 regions. The team integrated my refresh prototype into the Shiny application so that charts and tables can update without redeployment.",
        outils: ["R", "Shiny", "GitHub Actions", "GitHub API"],
        parcours: [
          { titre: "Scheduled collection", description: "GitHub Actions runs the R script on a schedule." },
          { titre: "Private data history", description: "Valid observations are added to a version-controlled CSV file." },
          { titre: "Shiny dashboard", description: "The prototype checks for updates when it opens and every 15 minutes during an active session." }
        ],
        details: [
          { titre: "Collection and refresh", description: "The workflow runs on a three-times-daily schedule and records a new version of the CSV when it changes. Shiny reads the private file using server-side authentication at startup, every 15 minutes during the session, and on demand." },
          { titre: "Failure recovery", description: "I added CSV validation, a way to retain the last valid data after a failed read, and a local startup fallback. Offline tests simulate outages and recovery, check all 16 regional calculations, and reject truncated histories." },
          { titre: "Scope of the indicators", description: "The dashboard relies on snapshots taken at specific times. Some regional values may be missing, and refreshing the display does not make collection continuous." }
        ],
        lien: { url: liensProjets.collecte, libelle: "See the data collection case study (French)" }
      },
      {
        id: "jointure",
        categorie: "Data quality · Technical exercise",
        titre: "Choosing a join key that preserves batch counts",
        description: "In Challenge 2 of STT-6230, I compared two surcharge scenarios for 10 fictional import batches. A code could appear in several rate tables. Joining on the code alone produced 25 rows in the second scenario.",
        outils: ["R", "Data joins", "Quarto"],
        details: [
          { titre: "Join key and checks", description: "I kept codes as text, checked that each source–code pair was unique, and verified the row counts after the join. The composite key keeps exactly one record per batch in each scenario." },
          { titre: "Simulated result", description: "For the nine batches with calculable amounts, surcharges rose from CAD 32,500 to CAD 61,750. A manual check reproduced the CAD 20,000 surcharge on a CAD 40,000 batch at a 50% rate." },
          { titre: "Missing values", description: "The unknown value of the tenth batch leaves its surcharge and the all-batch total unknown. A 0% rate has a separate meaning here and applies when the code is absent from the scenario’s rate table." }
        ],
        lien: { url: liensProjets.jointure, libelle: "Read the case study (French)" }
      },
      {
        id: "prevision",
        categorie: "Forecasting · Time series",
        titre: "Forecasting sales and measuring forecast error",
        description: "I built a monthly net sales series from 32 months of billing records. To evaluate the models in chronological order, I compared nine approaches at eight starting dates and forecast up to seven months ahead.",
        outils: ["R", "Quarto", "Time series"],
        details: [
          { titre: "Model selection", description: "Segmented ETS performed best in the historical tests, with weighted absolute percentage error (WAPE) of 4.02%." },
          { titre: "April–September 2026 comparison", description: "I evaluated the saved forecasts without refitting. The seasonal naïve benchmark achieved 6.67% WAPE versus 14.84% for segmented ETS. The model selected on historical data performed worse on these months." },
          { titre: "Evaluation limits", description: "I excluded October because its data were incomplete. The evaluation remains retrospective and provisional. The forecast issue date and accounting close were unverified." }
        ]
      },
      {
        id: "laliga",
        categorie: "Statistical simulation · Concordia",
        titre: "Predicting the final 2025–26 LaLiga standings",
        description: "For my Topics in Statistics course, I modelled the rest of the season for all 20 clubs using results from the first 12 matchdays. The goal was to estimate each club’s chances of winning the title, finishing in the top four, or being relegated.",
        outils: ["Python", "Monte Carlo", "Poisson models", "Exploratory bootstrapping"],
        details: [
          { titre: "From observed results to simulated scores", description: "I estimated club attack and defence strengths from completed matches. The model draws home and away goal counts separately from Poisson distributions. I also explored bootstrapping during the project." },
          { titre: "10,000 end-of-season scenarios", description: "Each scenario replays the 260 remaining fixtures. Across 10,000 scenarios, that is 2.6 million simulated matches. After each scenario, I recalculate the point totals and standings." },
          { titre: "Probabilities by club", description: "I count the share of scenarios in which each club finishes first, in the top four, or in the bottom three. In the exported results, Real Madrid finishes first in 43.37% of scenarios and FC Barcelona in 42.00%." },
          { titre: "Two ways to read the forecast", description: "The ranking by average points summarizes all 10,000 scenarios. Rank probabilities show how often each club reaches a position. The table below compares the average-points ranking with the official standings." }
        ],
        comparaison: {
          "titre": "Comparison with the final standings",
          "resume": "FC Barcelona won the title with 94 points. The ranking by average simulated points identified all four top-four clubs and two of the three relegated clubs.",
          "ouverture": "View the table and limitations",
          "legende": "Ranks and points for the top four",
          "colonnes": [
            "Club",
            "Projected",
            "Actual"
          ],
          "lignes": [
            [
              "FC Barcelona",
              "2nd · 83.47",
              "1st · 94"
            ],
            [
              "Real Madrid",
              "1st · 84.01",
              "2nd · 86"
            ],
            [
              "Villarreal",
              "4th · 75.85",
              "3rd · 72"
            ],
            [
              "Atlético de Madrid",
              "3rd · 76.78",
              "4th · 69"
            ]
          ],
          "bilan": "Across all 20 clubs, the mean absolute errors were 2.9 places and 5.27 points. Spearman’s rank correlation was 0.759. Projected points are averages from the 10,000-scenario export.",
          "limiteTitre": "Limits of the model and evaluation",
          "limites": [
            "Home and away goal counts are drawn separately. The model therefore assumes the two scores are independent for a given match.",
            "The simulation breaks ties by overall goal difference and then goals scored. The official rules give priority to head-to-head results.",
            "The evaluation covers one season. Assessing probability calibration would require comparable forecasts across multiple seasons.",
            "The notebook retains a separate 200-scenario run. Reproducing the 10,000-scenario export would require recovering the expected-goals function used for that export."
          ],
          "sources": [
            {
              "libelle": "Final standings · RFEF",
              "url": "https://rfef.es/sites/default/files/2026-11/MEMORIA_RFEF_2025-2026_05.11.2026_baja.pdf?cb=8c3e3921#page=115"
            },
            {
              "libelle": "Tie-breaking rules · RFEF",
              "url": "https://rfef.es/sites/default/files/2025-06/1._CNL_Primera_y_Segunda_Division.pdf#page=7"
            }
          ]
        }
      },
      {
        id: "jury",
        categorie: "R programming · Université Laval",
        titre: "Testing a ranking rule when scores tie",
        description: "In Challenge 3 of STT-6230, I compared two rating rules for three short films. The first uses all five juror scores. The second averages the middle three.",
        outils: ["R", "S3", "ggplot2", "Quarto"],
        details: [
          { titre: "The case that exposed the error", description: "For scores of 2, 2, 6, 8, and 10, filtering out all values equal to either extreme gives 7 instead of 5.33. I sort the scores and keep positions 2–4 to remove exactly one occurrence at each end." },
          { titre: "Validation checks", description: "I checked the S3 object and the outputs of its print and plot methods against a reference object. I also tested the case where all five scores are identical. The course report documents the use of Codex assistance." },
          { titre: "Result and scope", description: "The winner changes from Hors champ to Reflets under the second rule. The summary scores are compatible with one to four jurors favouring Reflets over Hors champ. They cannot identify a single count." }
        ]
      }
    ],
    lettre: {
      ouverture: "I am pursuing a master’s degree in biostatistics at Université Laval after completing a bachelor’s degree in statistics at Concordia University. I am seeking a Summer 2027 internship in biostatistics, statistical programming, or health data analysis.",
      motivation: "I would like to contribute to analyses that answer a health question, from preparing datasets and validating results to reporting findings.",
      preuves: [
        "In a lung cancer project, I analysed survival data from a clinical trial in R. I compared treatment groups using Kaplan–Meier curves and unadjusted and adjusted Cox models. I assessed the proportional hazards assumption and recorded the diagnostics in Quarto so others could review the results.",
        "For a team project on emergency department wait times in Quebec, I automated data collection with GitHub Actions and connected a Shiny dashboard to the collected data. I tested how the dashboard handled updates and read failures. It could then display new data without a redeployment after each collection."
      ],
      conclusion: "I’d welcome the opportunity to discuss your teams’ plans for Summer 2027 and how I could contribute. Thank you for considering my application."
    }
  };
}

const profil = window.ENTREPRISE;
if (profil?.entreprise) {
  const config = window.CANDIDATURE;
  const adaptation = profil[anglais ? "en" : "fr"] ?? {};
  const sujets = new Intl.ListFormat(document.documentElement.lang).format(adaptation.domaines ?? []);
  const periode = adaptation.periode ?? config.periode;
  const dateLettreFr = periode === "Été 2027" ? "à l’été 2027" : `pour la période ${periode}`;
  const lieu = adaptation.lieu ?? config.lieu;
  const projets = new Map(config.projets.map(projet => [projet.id, projet]));
  const ordre = [...new Set([...(adaptation.projets ?? profil.projets ?? []), ...projets.keys()])]
    .filter(id => projets.has(id));

  Object.assign(config, {
    entreprise: profil.entreprise,
    poste: adaptation.poste ?? config.poste,
    lieu,
    periode,
    theme: { ...config.theme, ...profil.theme },
    accroche: adaptation.accroche ?? (sujets
      ? (anglais
        ? `At ${profil.entreprise}, I am interested in contributing to projects in ${sujets}. My work includes survival analysis and reproducible data processing in R.`
        : `Chez ${profil.entreprise}, j’aimerais contribuer à des projets en ${sujets}. Mes réalisations couvrent l’analyse de survie et le traitement reproductible de données dans R.`)
      : config.accroche),
    engagements: adaptation.engagements ?? config.engagements,
    projets: ordre.map((id, index) => ({ ...projets.get(id), vedette: index === 0 })),
    lettre: {
      ...config.lettre,
      ouverture: anglais
        ? `I am pursuing a master’s degree in biostatistics at Université Laval and would like to be considered for an internship at ${profil.entreprise} in ${lieu} for ${periode}.`
        : `Je poursuis une maîtrise en biostatistique à l’Université Laval et je vous propose ma candidature pour un stage chez ${profil.entreprise} à ${lieu} ${dateLettreFr}.`,
      motivation: sujets
        ? (anglais
          ? `I am particularly interested in ${sujets}. I would like to apply my experience preparing datasets, validating results, and documenting analyses in R.`
          : `Les projets en ${sujets} m’intéressent particulièrement. J’aimerais y appliquer mon expérience en préparation des données, validation des résultats et documentation d’analyses dans R.`)
        : config.lettre.motivation,
      ...adaptation.lettre
    }
  });
}
