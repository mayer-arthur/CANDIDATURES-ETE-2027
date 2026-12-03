"use strict";

(() => {
  const langue = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "fr";
  document.documentElement.lang = langue === "en" ? "en-CA" : "fr-CA";

  if (langue === "en") {
    for (const element of document.querySelectorAll("[data-en]")) {
      element.textContent = element.dataset.en;
    }
    for (const element of document.querySelectorAll("[data-en-label]")) {
      element.setAttribute("aria-label", element.dataset.enLabel);
    }
    const description = document.querySelector('meta[name="description"]');
    description.content = description.dataset.enContent;
  }

  function urlDansLangue(adresse, choix) {
    const url = new URL(adresse, location.href);
    if (choix === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    return url.href;
  }

  for (const lien of document.querySelectorAll("[data-page-link]")) {
    lien.href = urlDansLangue(lien.getAttribute("href"), langue);
  }

  const choixLangue = document.querySelectorAll("[data-lang]");
  function synchroniserLiens() {
    for (const lien of choixLangue) {
      lien.href = urlDansLangue(location.href, lien.dataset.lang);
    }
  }
  for (const lien of choixLangue) {
    if (lien.dataset.lang === langue) lien.setAttribute("aria-current", "true");
  }
  synchroniserLiens();
  window.addEventListener("hashchange", synchroniserLiens);
})();
