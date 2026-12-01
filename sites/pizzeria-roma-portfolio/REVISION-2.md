# Révision 2 · Pizzeria Roma portfolio
Corrigé (rebuild via q.sh OK, 6 pages) :
- F1-2 : h1 de /reservation/ avec `h1--long` (retour à la ligne autorisé) ; mesure Range/héros à 1280, 1440, 1536, 1920, 390 : h1 dans le cadre, scrollWidth = largeur de fenêtre.
- F2-7 : lead « Pour commander, appelez le +32 81 73 49 38. La réservation d’une table est à confirmer avec la maison. »
- F2-5 : teaser d'accueil réécrit ; « Plus de 20 ans d'expérience » retiré. Horaires : bandeau global conservé (non touché).
- F2-6 : 3 pictogrammes au hero (ceux marqués mobile) ; bouton « Commander » du header vers tel:.
- F3-3 : `.footer` en `<section aria-label>`, marquee `role="region"` (axe non rejoué, vérifié au grep dans dist).
- F3-5 : apostrophes droites remplacées par U+2019 dans le texte affiché.
- F3-6 : « Livré » masqué en mobile (≤ 767 px).
Hypothèse : téléphone seul pour commander ; réservation de table signalée à confirmer.
