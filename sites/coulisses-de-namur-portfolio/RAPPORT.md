# RAPPORT — coulisses-de-namur / portfolio (phase 3, QA)

Gabarit Ardoise. Build final OK (`scripts/q.sh`, 7 pages), noindex, mention « Maquette KYW » et pied KYW sur chaque page.

## QA
- Lu : planches home/404 de l'agent captures + captures ciblées 1440 et 375 de 404.html, formules, histoire, salle, réservation (pages sans dossier de captures) : 0 erreur console, 0 débordement horizontal, 1 h1 par page.
- Corrigé : mots géants « SALLE / BAR / TERRASSE » coupés à 375 px (accueil et salle) ; `base.css` ligne 181, `clamp(2.8rem, 0.5rem + 12vw, 13rem)`. Vérifié par capture mobile salle et accueil : mots entiers.
- Non corrigé, faux positifs : violation axe 404, cible 128x20 et hover de la « 404 » = réponse brute de serve.mjs ; la vraie `404.html` est correcte en capture. WARN audit (phrases répétées, robots/sitemap sous base) : récurrents connus ; `robots.txt` et `sitemap-index.xml` existent dans dist.
- Point ouvert : hero 1440x900, ardoise visible seulement à partir de y ~740 ; galerie salle en grille 4 colonnes OK ; date `mm/dd/yyyy` selon le navigateur.

## Placeholders
- Suggestions du jour (5 lignes, planning illustratif, marque visible).
- Notes publiques (Resto.be 9,1 etc.), « à confirmer ».
- Menu de Noël : année et dates à confirmer ; Lunch / Artistes sans prix.
- Photos d'avant le déménagement (aucune photo de plat ni du nouveau local) : « à confirmer / à remplacer ».
- Histoire de la maison : « à compléter ».
