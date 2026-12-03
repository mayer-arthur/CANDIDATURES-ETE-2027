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
      description: "J’ai comparé la survie de deux groupes de traitement à partir des données de 137 patients d’un essai de la Veterans Administration sur le cancer du poumon.",
      outils: ["R", "survival", "Quarto"],
      parcours: [
        { titre: "Préparer les données", description: "Vérifier le codage des traitements, du suivi et de la censure." },
        { titre: "Comparer les groupes", description: "Estimer les courbes de Kaplan–Meier et comparer les modèles de Cox bruts et ajustés." },
        { titre: "Vérifier le modèle", description: "Examiner l’hypothèse de risques proportionnels et documenter les résultats dans Quarto." }
      ],
      details: [
        { titre: "Méthodes", description: "Estimation de Kaplan–Meier, test du log-rank et régression de Cox." },
        { titre: "Interprétation", description: "Comparaison des modèles bruts et ajustés, estimation des rapports de risques et examen de l’hypothèse de risques proportionnels." }
      ]
    },
    {
      id: "shiny",
      categorie: "Santé publique · Projet d’équipe",
      titre: "Prototype Shiny à actualisation automatique",
      description: "Pour un projet sur les délais d’attente au Québec, j’ai automatisé la collecte des indicateurs d’urgence et ajouté au prototype Shiny une lecture authentifiée du CSV dans le dépôt privé. Les graphiques et tableaux peuvent suivre les nouvelles données sans redéployer l’application après chaque collecte.",
      outils: ["R", "Shiny", "GitHub Actions", "API GitHub"],
      parcours: [
        { titre: "Collecte programmée", description: "GitHub Actions lance le script R aux heures prévues." },
        { titre: "Historique privé", description: "Les relevés valides alimentent le CSV versionné." },
        { titre: "Tableau de bord Shiny", description: "Le prototype vérifie la source à l’ouverture, puis toutes les 15 minutes pendant l’utilisation." }
      ],
      details: [
        { titre: "Ma contribution", description: "J’ai relié la collecte au prototype avec un jeton GitHub en lecture seule côté serveur. Les visualisations se recalculent sur les données reçues." },
        { titre: "En cas de problème", description: "Le prototype valide le CSV et conserve les dernières données valides si une lecture échoue. Une copie locale sert de secours au démarrage." },
        { titre: "Vérification", description: "Les tests hors ligne simulent la lecture GitHub et ses erreurs. Ils vérifient les 16 régions et la mise à jour des sorties réactives." }
      ],
      lien: { url: liensProjets.collecte, libelle: "Voir la partie collecte" }
    },
    {
      id: "jointure",
      categorie: "Qualité des données · Défi technique",
      titre: "Choisir une clé de jointure qui préserve les lots",
      description: "Dans un exercice sur des scénarios tarifaires, joindre sur le code seul multipliait les lignes et faussait le nombre de lots à analyser.",
      outils: ["R", "Jointures", "Quarto"],
      details: [
        { titre: "Correction", description: "J’ai utilisé la paire source–code et conservé le code comme texte pour préserver les zéros initiaux." },
        { titre: "Résultat", description: "Dans le scénario après, la clé composite a ramené l’effectif de 25 lignes à 10 lots. Les montants non calculables sont restés manquants." }
      ],
      lien: { url: liensProjets.jointure, libelle: "Voir l’étude de cas" }
    },
    {
      id: "prevision",
      categorie: "Prévision · Séries chronologiques",
      titre: "Prévoir des ventes et valider les écarts",
      description: "J’ai construit une chaîne R et Quarto pour passer des données de facturation à une prévision mensuelle, puis comparer les prévisions enregistrées aux résultats observés.",
      outils: ["R", "Quarto", "Séries chronologiques"],
      details: [
        { titre: "Travail réalisé", description: "Préparation de l’historique, comparaison de neuf modèles et documentation du modèle retenu." },
        { titre: "Validation", description: "Les prévisions originales ont été figées avant leur évaluation rétrospective, afin de mesurer les écarts sur les valeurs observées sans réajuster le modèle." }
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
        { titre: "Interprétation", description: "Ces proportions dépendent des résultats disponibles après la 12e journée et de la façon dont les forces des équipes et les scores sont modélisés." }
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
        description: "I compared survival between two treatment groups using data from 137 patients in a Veterans Administration lung cancer trial.",
        outils: ["R", "survival", "Quarto"],
        parcours: [
          { titre: "Prepare the data", description: "Check the coding of treatments, follow-up times, and censoring." },
          { titre: "Compare the groups", description: "Estimate Kaplan–Meier curves and compare unadjusted and adjusted Cox models." },
          { titre: "Check the model", description: "Assess the proportional hazards assumption and document the results in Quarto." }
        ],
        details: [
          { titre: "Methods", description: "Kaplan–Meier estimation, log-rank test, and Cox regression." },
          { titre: "Interpretation", description: "Compared unadjusted and adjusted models, estimated hazard ratios, and assessed the proportional hazards assumption." }
        ]
      },
      {
        id: "shiny",
        categorie: "Public health · Team project",
        titre: "A Shiny prototype that refreshes automatically",
        description: "For a project on emergency department wait times in Quebec, I automated data collection and connected the Shiny prototype to a CSV file in the private repository. The charts and tables can display new data without redeploying the app after each update.",
        outils: ["R", "Shiny", "GitHub Actions", "GitHub API"],
        parcours: [
          { titre: "Scheduled collection", description: "GitHub Actions runs the R script on a schedule." },
          { titre: "Private data history", description: "Valid observations are added to a version-controlled CSV file." },
          { titre: "Shiny dashboard", description: "The prototype checks for updates when it opens and every 15 minutes during an active session." }
        ],
        details: [
          { titre: "My contribution", description: "I connected the data pipeline to the prototype with a read-only GitHub token on the server. The charts and tables update when new data arrives." },
          { titre: "Handling failures", description: "The prototype validates the CSV and keeps the last valid data if a read fails. A local copy provides a fallback on startup." },
          { titre: "Testing", description: "Offline tests simulate successful and failed GitHub reads. They check coverage of all 16 regions and confirm that reactive outputs update." }
        ],
        lien: { url: liensProjets.collecte, libelle: "See the data collection case study (French)" }
      },
      {
        id: "jointure",
        categorie: "Data quality · Technical exercise",
        titre: "Choosing a join key that preserves batch counts",
        description: "In an exercise on tariff scenarios, joining on the code alone multiplied rows and distorted the number of batches to analyse.",
        outils: ["R", "Data joins", "Quarto"],
        details: [
          { titre: "Fix", description: "I used the source and code together as the join key and kept the code as text to preserve leading zeros." },
          { titre: "Result", description: "In the post-change scenario, the composite key reduced 25 rows to 10 batches. Amounts that could not be calculated stayed missing." }
        ],
        lien: { url: liensProjets.jointure, libelle: "Read the case study (French)" }
      },
      {
        id: "prevision",
        categorie: "Forecasting · Time series",
        titre: "Forecasting sales and measuring forecast error",
        description: "I built a workflow in R and Quarto to generate monthly sales forecasts from billing data and compare the recorded forecasts with observed results.",
        outils: ["R", "Quarto", "Time series"],
        details: [
          { titre: "My work", description: "Prepared the historical data, compared nine models, and documented the selected model." },
          { titre: "Validation", description: "I saved the original forecasts before evaluating them against actual sales, so I could measure forecast error without refitting the model." }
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
          { titre: "Interpretation", description: "These proportions depend on the results available after matchday 12 and on how the model represents team strengths and scores." }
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
