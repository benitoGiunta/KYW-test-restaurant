# RAPPORT, bord-o-wepion portfolio (QA, phase 3/3, 17/12/2026)

## QA
- Build : `scripts/build-site.mjs` exit 0, 7 pages, aucune source modifiée en phase 3 (le build de QA-build.md fait foi).
- Captures (agent captures) : accueil, carte : 0 erreur console, 0 requête en échec, 0 violation axe, CLS <= 0,031, pas de débordement, 60 fps.
- 404 : les 3 écarts signalés (axe contraste, cible 128x20, titre « Page introuvable · KYW ») viennent de la réponse brute de `serve.mjs`, pas du site. Contrôle ciblé de `/bord-o-wepion/portfolio/404.html` : 0 erreur, 0 violation axe, h1 « Cette page est partie avec la marée ».
- Audit : 0 FAIL, 10 WARN, tous des faux positifs (horaires répétés par conception, pas de robots/sitemap sous `base`).
- Clics réels en 1440 sur l'en-tête (5 pages sur 6, l'accueil ne compte que des liens vers lui-même ou le même chemin) : elementFromPoint renvoie le bon `<a>`, l'URL change. Bas de page en 1440 (6 pages) : mention « Maquette KYW, certaines données sont illustratives » et logo KYW visibles, rien ne passe devant le footer.
- Rien de cassé : aucune correction nécessaire.

## Placeholders
- Plan schématique de la page La maison : non retracé sur OpenStreetMap.
- Parking public, ponton privé, château de Dave : marqués « point illustratif ».
- Deux photos d'ambiance d'origine à confirmer (mention affichée).
- Un membre d'équipe sans photo (initiale S).
- Aucun avis affiché (colonne supprimée).

## Points ouverts
- Photos en `<img>` sans srcset mobile (LCP mobile 1056 ms accueil, acceptable).
- Jauge `#niveau` à 1024 px non remesurée.

## Leçons structurelles
- Aucune nouvelle (la 404 brute de serve.mjs est déjà dans commun.md).
