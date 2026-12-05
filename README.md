# Gabarit de candidature en biostatistique

Stage visé à l’été 2027 en biostatistique, en programmation statistique ou en analyse de données de santé dans le secteur pharmaceutique privé. Le gabarit couvre Kirkland et l’ouest de Montréal.

- [Ouvrir le portfolio bilingue](dist/index.html)
- [Lire et imprimer la lettre](dist/lettre.html)
- [CV français](dist/assets/Arthur-Mayer-CV-FR.pdf) · [CV anglais](dist/assets/Arthur-Mayer-CV.pdf)
- [Consulter les employeurs, la paie et les offres suivies](Employeurs%20-%20Ete%202027.md)
- [Ouvrir la candidature IQVIA](COMPANY%20WEBSITES/IQVIA/dist/index.html)
- [Ouvrir la candidature Merck Canada](COMPANY%20WEBSITES/Merck%20Canada/dist/index.html)
- [Ouvrir la candidature Pfizer Canada](COMPANY%20WEBSITES/Pfizer%20Canada/dist/index.html)
- [Ouvrir la candidature Jubilant Radiopharma](COMPANY%20WEBSITES/Jubilant%20Radiopharma/dist/index.html)
- [Ouvrir la candidature Zoetis Canada](COMPANY%20WEBSITES/Zoetis/dist/index.html)
- [Ouvrir la candidature Organon](COMPANY%20WEBSITES/Organon/dist/index.html)
- [Ouvrir la candidature Jubilant HollisterStier](COMPANY%20WEBSITES/Jubilant%20HollisterStier/dist/index.html)
- [Ouvrir la candidature Accord Healthcare](COMPANY%20WEBSITES/Accord%20Healthcare/dist/index.html)
- [Ouvrir la candidature Moderna · Assurance qualité (R19944)](COMPANY%20WEBSITES/Moderna/dist/index.html)
- [Ouvrir la candidature Charles River Laboratories](COMPANY%20WEBSITES/Charles%20River%20Laboratories/dist/index.html)
- [Ouvrir la candidature ITR Laboratories](COMPANY%20WEBSITES/ITR%20Laboratories/dist/index.html)
- [Ouvrir la candidature Galderma](COMPANY%20WEBSITES/Galderma/dist/index.html)
- [Ouvrir la candidature Delpharm Montréal](COMPANY%20WEBSITES/Delpharm%20Montreal/dist/index.html)
- [Ouvrir la candidature Odan Laboratories](COMPANY%20WEBSITES/Odan%20Laboratories/dist/index.html)
- [Ouvrir la candidature Pharmascience](COMPANY%20WEBSITES/Pharmascience/dist/index.html)
- [Ouvrir la candidature McKesson Canada](COMPANY%20WEBSITES/McKesson%20Canada/dist/index.html)
- [Ouvrir la candidature CSL Seqirus](COMPANY%20WEBSITES/CSL%20Seqirus/dist/index.html)
- [Ouvrir la candidature Altasciences](COMPANY%20WEBSITES/Altasciences/dist/index.html)
- [Ouvrir la candidature Famililab](COMPANY%20WEBSITES/Famililab/dist/index.html)
- [Ouvrir la candidature bioMérieux Canada](COMPANY%20WEBSITES/bioMerieux%20Canada/dist/index.html)
- [Ouvrir la candidature JSS Medical Research](COMPANY%20WEBSITES/JSS%20Medical%20Research/dist/index.html)
- [Ouvrir la candidature Biotrial](COMPANY%20WEBSITES/Biotrial/dist/index.html)
- [Ouvrir la candidature Roche Diagnostics Canada](COMPANY%20WEBSITES/Roche%20Diagnostics%20Canada/dist/index.html)
- [Ouvrir la candidature Indero (Innovaderm)](COMPANY%20WEBSITES/Indero/dist/index.html)
- [Ouvrir la candidature Syneos Health](COMPANY%20WEBSITES/Syneos%20Health/dist/index.html)
- [Ouvrir la candidature Novartis Canada](COMPANY%20WEBSITES/Novartis%20Canada/dist/index.html)
- [Ouvrir la candidature 5 Prime Sciences](COMPANY%20WEBSITES/5%20Prime%20Sciences/dist/index.html)
- [Ouvrir la candidature Toboggan Labs](COMPANY%20WEBSITES/Toboggan%20Labs/dist/index.html)
- [Ouvrir la candidature ICON plc](COMPANY%20WEBSITES/ICON%20plc/dist/index.html)
- [Ouvrir la candidature Fortrea](COMPANY%20WEBSITES/Fortrea/dist/index.html)
- [Ouvrir la candidature MEDFAR](COMPANY%20WEBSITES/MEDFAR/dist/index.html)
- [Ouvrir la candidature AbbVie](COMPANY%20WEBSITES/AbbVie/dist/index.html)
- [Ouvrir la candidature Bristol Myers Squibb](COMPANY%20WEBSITES/Bristol%20Myers%20Squibb/dist/index.html)

## Créer une copie pour une entreprise

Le [catalogue des 17 employeurs](entreprises.json) indique le lieu, les domaines à cibler et les projets à mettre en avant. Les pistes du catalogue servent à préparer la candidature. Les dates et les postes ouverts se vérifient dans le tableau de veille.

Mobiliser les agents à chaque nouvelle candidature. Confier la vérification de l’offre à `internship_research` et répartir la recherche sur l’entreprise, la sélection des projets et la relecture bilingue entre les agents disponibles.

Depuis ce dossier, afficher le catalogue, puis générer la copie voulue.

```powershell
powershell.exe -NoProfile -ExecutionPolicy RemoteSigned -File .\outils\Nouveau-SiteCandidature.ps1 -Liste
powershell.exe -NoProfile -ExecutionPolicy RemoteSigned -File .\outils\Nouveau-SiteCandidature.ps1 -Entreprise organon
```

Le script crée `COMPANY WEBSITES/<entreprise>/dist/` avec les deux pages, les deux CV et le profil `dist/entreprise.js`. Ouvrir les candidatures déjà créées à partir des liens ci-dessus. Le script protège les dossiers existants.

## Adapter la copie à l’offre

| Réglage | Personnalisation |
| --- | --- |
| `fr` et `en` | Dans les deux versions, préciser `poste`, `lieu` et `periode` selon l’offre. Utiliser `accroche` pour relier le profil à une mission du poste. |
| `theme.primaire`, `theme.accent` | Renseigner des couleurs hexadécimales inspirées de l’entreprise. La palette du gabarit sert de valeur par défaut. |
| `projets` | Ordonner les identifiants `survie`, `shiny`, `jointure`, `prevision`, `laliga` et `jury`. Le premier projet devient la vedette. |
| `fr.engagements`, `en.engagements` | Adapter au besoin les habitudes de travail présentées. Chaque entrée contient un `titre` et une `description` appuyés par un exemple réel. |
| `fr.lettre`, `en.lettre` | Renseigner `ouverture`, `motivation`, `preuves` et `conclusion` selon le poste. Dans une candidature à une offre, citer une mission concrète et l’appuyer par une ou deux réalisations vérifiables. |

Le [contenu partagé bilingue](dist/candidature.js) sert de base aux futures copies. Le profil IQVIA existant conserve ses textes et ses couleurs dans son propre `candidature.js`.

## Vérifier les deux langues et les coordonnées

Le sélecteur **Français / English** règle la langue du site et de la lettre. Le menu **CV PDF** laisse choisir la langue du document à partir de n’importe quelle page.

Vérifier que le profil LinkedIn d’Arthur figure dans les coordonnées au pied du portfolio et dans celles de la lettre. Reprendre le lien du gabarit et conserver son libellé accessible dans les deux langues. [Profil LinkedIn vérifié](https://ca.linkedin.com/in/arthur-mayer-649a742bb)

Conserver les mêmes faits, dates, coordonnées et diplômes dans les deux CV PDF. Lors d’une mise à jour, utiliser les fichiers modifiables dans chaque langue quand ils sont disponibles et actualiser les PDF du gabarit. Sinon, mettre à jour directement les deux PDF du gabarit. Reporter les versions à jour dans les copies encore utilisées et les réutiliser pour les futures candidatures.

Ouvrir les deux PDF téléchargés, confirmer que chacun est dans la langue indiquée et que les CV actuels tiennent sur une page chacun. Cliquer sur le lien LinkedIn dans les deux PDF et vérifier qu’il mène au même profil que les liens du portfolio et de la lettre.

Avant tout partage, vérifier le portfolio et la lettre sur ordinateur et sur mobile, le passage de langue entre les pages, les liens publics, le téléchargement des deux CV depuis chaque page et l’impression de chaque lettre.

Dans Codex, la compétence [`$preparer-candidature-stage`](.agents/skills/preparer-candidature-stage/SKILL.md) reprend cette procédure.
