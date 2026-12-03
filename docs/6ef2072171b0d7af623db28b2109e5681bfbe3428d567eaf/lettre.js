"use strict";

(() => {
  const config = window.CANDIDATURE ?? {};
  const anglais = document.documentElement.lang === "en-CA";
  const lettre = config.lettre ?? {};
  const texte = value => typeof value === "string" ? value.trim() : "";
  const entreprise = texte(config.entreprise);
  const poste = texte(config.poste) || (anglais ? "Biostatistics internship" : "Stage en biostatistique");
  const periode = texte(config.periode) || (anglais ? "Summer 2027" : "Été 2027");
  const ouverture = document.querySelector("#letter-opening");
  const objet = document.querySelector("#letter-subject");
  const cible = document.querySelector("#letter-target");

  objet.textContent = `${anglais ? "Re:" : "Objet :"} ${poste} · ${periode}`;
  if (entreprise) {
    cible.textContent = entreprise;
    cible.hidden = false;
  }

  const saison = periode.match(/^(été|automne|hiver|printemps)(?=\s|$)/iu)?.[1].toLocaleLowerCase("fr-CA");
  const debut = { été: "à l’", automne: "à l’", hiver: "à l’", printemps: "au " };
  const dates = saison ? debut[saison] + periode.toLocaleLowerCase("fr-CA") : "pour la période " + periode;
  const equipe = entreprise ? ` chez ${entreprise}` : "";
  ouverture.textContent = texte(lettre.ouverture) || (anglais
    ? `I am pursuing a master’s degree in biostatistics at Université Laval after completing a bachelor’s degree in statistics at Concordia University. I am writing to apply for a ${poste.toLocaleLowerCase("en-CA")}${entreprise ? ` at ${entreprise}` : ""} for ${periode}.`
    : `À l’Université Laval, je poursuis une maîtrise en biostatistique après un baccalauréat avec spécialisation en statistique à l’Université Concordia. Je vous soumets ma candidature au poste « ${poste} »${equipe}, ${dates}. Je souhaite contribuer à la préparation, à l’analyse et à la validation de données cliniques.`);

  const motivation = texte(lettre.motivation);
  if (motivation) {
    const paragraphe = document.querySelector("#letter-motivation");
    paragraphe.textContent = motivation;
    paragraphe.hidden = false;
  }

  const preuves = Array.isArray(lettre.preuves) ? lettre.preuves.map(texte).filter(Boolean) : [];
  if (preuves.length === 0 && texte(lettre.preuve)) preuves.push(texte(lettre.preuve));
  if (preuves.length) {
    const contenu = preuves.map(preuve => {
      const paragraphe = document.createElement("p");
      paragraphe.textContent = preuve;
      return paragraphe;
    });
    document.querySelector("#letter-evidence").replaceChildren(...contenu);
  }
  if (texte(lettre.conclusion)) document.querySelector("#letter-closing").textContent = texte(lettre.conclusion);

  async function copier(contenu, statut, messageCopie, messageSelection) {
    try {
      await navigator.clipboard.writeText(contenu.innerText.trim());
      statut.textContent = messageCopie;
    } catch {
      const selection = window.getSelection();
      if (!selection) return;
      const range = document.createRange();
      range.selectNodeContents(contenu);
      selection.removeAllRanges();
      selection.addRange(range);
      statut.textContent = messageSelection;
    }
  }

  document.querySelector("#print-button").addEventListener("click", () => window.print());
  document.querySelector("#copy-button").addEventListener("click", () => copier(
    document.querySelector("#letter-preview"),
    document.querySelector("#feedback"),
    anglais ? "Letter copied." : "Lettre copiée.",
    anglais ? "Letter selected. Use your device’s copy command." : "Lettre sélectionnée. Utilisez la commande Copier."
  ));
  document.querySelector("#copy-email").addEventListener("click", () => copier(
    document.querySelector("#contact-email"),
    document.querySelector("#contact-feedback"),
    anglais ? "Email address copied." : "Adresse copiée.",
    anglais ? "Email address selected. Use your device’s copy command." : "Adresse sélectionnée. Utilisez la commande Copier."
  ));
})();
