# Révision 1 · Yummy Ramen portfolio (F2 seulement)
| id | décision | changement | preuve |
|---|---|---|---|
| F2-1 | corrige | `site.ts` : « bol classique » remplacé par « ramen tonkotsu » (libellé du dossier, donnees.json l.658) | grep « classique » dans dist/index.html : 0 |
| F2-2 | corrige | `Footer.astro` : `<footer>` du site en `<section aria-label>` ; le pied KYW reste le seul `<footer>` | Playwright : `footer` = 1 sur 5 pages x 2 largeurs |
| F2-3 | corrige | `base.css` : `capitalize` retiré, `::first-letter` en majuscule | dt rendus « mardi au dimanche » (texte), initiale majuscule par CSS |
| F2-4 | corrige | `.chapeau` retirés des pages (accueil, carte, maison, emporter, réservation) ; gardé sur le rouleau (02) et la 404 | grep dist : 2 occurrences (index 02, 404) |
| F2-5 | corrige | `emporter.astro` : phrase « répond au téléphone » ôtée ; `reservation.astro` : titre « Par téléphone » | grep dist : 0 occurrence ; nav et lien de pied « Réserver » conservés (réserve « à confirmer » déjà affichée) |
| F2-6 | corrige | `maison.astro` : titre et liste de la section 04 retirés, boutons CTA gardés | grep `valeurs-titre` : 0 |
| F2-7 | corrige | `base.css` / `Plan.astro` : texte du plan 15 px viewBox (>= 12 px rendus à 390 px), nom du restaurant sur deux lignes ; bouton Itinéraire ajouté sur Réserver | mesure Playwright du texte de rue rendu à 390 et 1440 px ; scrollWidth = fenêtre |
F3 non traités (hors périmètre de la consigne). DESIGN.md inchangé. Build OK (6 pages).
