"use strict";

(() => {
  const config = window.CANDIDATURE ?? {};
  const anglais = document.documentElement.lang === "en-CA";
  const texte = valeur => typeof valeur === "string" ? valeur.trim() : "";
  const textes = valeur => Array.isArray(valeur) ? valeur.map(texte).filter(Boolean) : [];
  const fiches = valeur => Array.isArray(valeur)
    ? valeur.filter(item => texte(item?.titre) && texte(item?.description))
    : [];

  function element(balise, contenu, classe) {
    const node = document.createElement(balise);
    if (contenu) node.textContent = contenu;
    if (classe) node.className = classe;
    return node;
  }

  function renseigner(selecteur, valeur) {
    if (valeur) document.querySelectorAll(selecteur).forEach(node => { node.textContent = valeur; });
  }

  function lienPublic(valeur) {
    try {
      const url = new URL(texte(valeur));
      return url.protocol === "https:" ? url.href : "";
    } catch {
      return "";
    }
  }

  function couleur(valeur, defaut) {
    const hex = texte(valeur);
    return /^#[0-9a-f]{6}$/i.test(hex) ? hex : defaut;
  }

  function rgb(hex) {
    return [1, 3, 5].map(index => Number.parseInt(hex.slice(index, index + 2), 16));
  }

  function melanger(depart, arrivee, proportion) {
    const cible = rgb(arrivee);
    return "#" + rgb(depart).map((canal, index) => (
      Math.round(canal + (cible[index] - canal) * proportion).toString(16).padStart(2, "0")
    )).join("");
  }

  function luminance(hex) {
    const [r, g, b] = rgb(hex).map(canal => {
      const valeur = canal / 255;
      return valeur <= 0.04045 ? valeur / 12.92 : ((valeur + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function contraste(couleurA, couleurB) {
    const valeurs = [luminance(couleurA), luminance(couleurB)];
    return (Math.max(...valeurs) + .05) / (Math.min(...valeurs) + .05);
  }

  function foncer(depart, fond) {
    for (let etape = 0; etape <= 10; etape++) {
      const candidat = melanger(depart, "#000000", etape / 10);
      if (contraste(candidat, fond) >= 4.6) return candidat;
    }
    return "#000000";
  }

  const primaire = couleur(config.theme?.primaire, "#3734a7");
  const accent = couleur(config.theme?.accent, "#dcdfff");
  const marque = foncer(primaire, "#f7f7fb");
  const panneau = foncer(melanger(primaire, "#14172b", .55), "#dedff2");
  const variables = {
    "--brand": marque,
    "--brand-hover": melanger(marque, "#000000", .22),
    "--brand-wash": melanger(primaire, "#ffffff", .92),
    "--accent": accent,
    "--accent-ink": contraste(accent, "#14172b") >= 4.6 ? "#14172b" : "#ffffff",
    "--poster": panneau,
    "--poster-deep": melanger(panneau, "#0e1020", .66)
  };
  for (const [nom, valeur] of Object.entries(variables)) {
    document.documentElement.style.setProperty(nom, valeur);
  }

  const entreprise = texte(config.entreprise);
  const poste = texte(config.poste);
  if (entreprise) {
    const cible = document.querySelector("#cible-candidature");
    if (cible) {
      cible.textContent = [poste, entreprise].filter(Boolean).join(" · ");
      cible.hidden = false;
    }
    document.title = [document.title, entreprise].join(" · ");
  }
  renseigner("#accroche-candidature", texte(config.accroche));
  renseigner('#lieu-candidature, [data-candidature="lieu"]', texte(config.lieu));
  renseigner('#periode-candidature, [data-candidature="periode"]', texte(config.periode));
  renseigner('[data-candidature="poste"]', poste);


  function rendreComparaison(comparaison) {
    const bloc = element("section", "", "project-comparison");
    bloc.append(element("h4", comparaison.titre), element("p", comparaison.resume));
    const panneau = element("details");
    panneau.append(element("summary", comparaison.ouverture));

    const tableau = element("table");
    tableau.append(element("caption", comparaison.legende));
    const entete = tableau.createTHead().insertRow();
    for (const nom of comparaison.colonnes) {
      const cellule = element("th", nom);
      cellule.scope = "col";
      entete.append(cellule);
    }

    const corps = tableau.createTBody();
    for (const [club, projection, resultat] of comparaison.lignes) {
      const ligne = corps.insertRow();
      const nom = element("th", club);
      nom.scope = "row";
      ligne.append(nom, element("td", projection), element("td", resultat));
    }

    const limites = element("ul");
    limites.append(...textes(comparaison.limites).map(limite => element("li", limite)));

    const sources = element("div", "", "project-comparison-sources");
    for (const source of comparaison.sources) {
      const adresse = lienPublic(source.url);
      if (!adresse) continue;
      const lien = element("a", texte(source.libelle), "text-link");
      lien.href = adresse;
      lien.target = "_blank";
      lien.rel = "noopener noreferrer";
      sources.append(lien);
    }

    panneau.append(tableau, element("p", comparaison.bilan), element("h5", comparaison.limiteTitre), limites, sources);
    bloc.append(panneau);
    return bloc;
  }

  function rendreProjet(projet, vedette) {
    const article = element("article", "", vedette ? "project-card project-lead" : "project-card");
    if (vedette) article.id = "projet-vedette";
    const contenu = element("div", "", "project-main");
    if (texte(projet.categorie)) contenu.append(element("p", texte(projet.categorie), "eyebrow"));
    contenu.append(element("h3", texte(projet.titre)), element("p", texte(projet.description), "project-description"));
    const outils = textes(projet.outils);
    if (outils.length) {
      const liste = element("ul", "", "tags");
      liste.setAttribute("aria-label", anglais ? "Tools and methods" : "Outils et méthodes");
      liste.append(...outils.map(outil => element("li", outil)));
      contenu.append(liste);
    }

    const adresse = lienPublic(projet.lien?.url);
    const libelle = texte(projet.lien?.libelle);
    if (adresse && libelle) {
      const lien = element("a", libelle, "text-link");
      lien.href = adresse;
      lien.target = "_blank";
      lien.rel = "noopener noreferrer";
      contenu.append(lien);
    }
    article.append(contenu);

    const details = fiches(projet.details);
    if (details.length) {
      const liste = element("dl", "", "project-details");
      for (const detail of details) {
        const bloc = element("div");
        bloc.append(element("dt", texte(detail.titre)), element("dd", texte(detail.description)));
        liste.append(bloc);
      }
      article.append(liste);
    }
    if (projet.comparaison) article.append(rendreComparaison(projet.comparaison));
    return article;
  }

  const projets = fiches(config.projets);
  const listeProjets = document.querySelector("#liste-projets");
  if (listeProjets) {
    document.querySelectorAll("[data-projects-link]").forEach(lien => { lien.hidden = !projets.length; });
    if (projets.length) {
      const vedette = projets.find(projet => projet.vedette);
      const ordre = vedette ? [vedette, ...projets.filter(projet => projet !== vedette)] : projets;
      listeProjets.replaceChildren(...ordre.map(projet => rendreProjet(projet, projet === vedette)));
      document.querySelector("#projets").hidden = false;
      const parcours = fiches(vedette?.parcours);
      if (vedette) {
        renseigner("#vedette-categorie", texte(vedette.categorie));
        renseigner("#vedette-titre", texte(vedette.titre));
        const liste = document.querySelector("#vedette-parcours");
        liste.hidden = !parcours.length;
        const resume = document.querySelector("#vedette-resume");
        if (!parcours.length) {
          resume.textContent = texte(vedette.description);
          resume.hidden = false;
        }
        for (const etape of parcours) {
          const item = element("li");
          item.append(element("strong", texte(etape.titre)), element("span", texte(etape.description)));
          liste.append(item);
        }
        document.querySelector("#vedette").hidden = false;
      }
    }
  }

  const engagements = fiches(config.engagements);
  const listeEngagements = document.querySelector("#liste-engagements");
  if (listeEngagements && engagements.length) {
    for (const engagement of engagements) {
      const item = element("li");
      item.append(element("h3", texte(engagement.titre)), element("p", texte(engagement.description)));
      listeEngagements.append(item);
    }
    document.querySelector("#engagements").hidden = false;
  }
})();
