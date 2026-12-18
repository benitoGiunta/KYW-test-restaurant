# Révision 1 · legacy · L'Eau Vive (Profondeville)
Rebuild via scripts/q.sh : OK, 6 pages. Vérifications ciblées (grep dist, mesure Playwright), pas de QA complète.

- F1-1 corrigé : `.sched__today` en bloc (`page.css`). Mesuré à 320, 360, 390 px : libellé à x<=140, `dd` à x=156, plus de chevauchement ; scrollWidth = largeur de fenêtre.
- F2-1 corrigé : bouton « Réserver » du Comptoir retiré, remplacé par « Réservation : nous contacter. » (le bouton d'en-tête global reste, il concerne L'Eau Vive).
- F2-2 corrigé : pastille « à confirmer avec le client » retirée du rendu (commentaire Astro, absent de dist ; grep = 0).
- F2-3 corrigé : formulaire relié par `mailto:` pré-rempli (adresse `resto.email`, via `data-mailto`) ; message de statut adapté ; chapeau et description inchangés (désormais vrais).
- F2-4 corrigé : JSON-LD `Restaurant` dans `Base.astro` (adresse, tél., e-mail, GPS, 9 plages d'horaires issues de `horaires`, servesCuisine, sameAs) ; JSON valide sur 6 pages.
- F2-5 corrigé : pied du site en `div.foot` ; un seul `<footer>` (kyw-footer) par page (6/6).
- F2-6 corrigé : « Par téléphone ou par e-mail. » ; « la maison vous répond » absent de dist.

Hypothèses : servesCuisine « Gastronomique » (dossier : deux étoiles). Non traités (F3) : hero, Black Angus, ordre des titres, alt galerie, OG/favicon, poids, filler, signature visuelle.
