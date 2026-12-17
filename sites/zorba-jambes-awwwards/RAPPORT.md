# Le Zorba : variante awwwards
**Concept** : l'enseigne néon bleue de la façade devient le fil du site (tube qui se trace au scroll, s'allume selon l'heure réelle de Bruxelles, courant qui remonte au repos). **Stack** : Astro 5 + GSAP + Lenis, sans OGL (le néon est du CSS, pas de WebGL). Base `/zorba-jambes/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/zorba-jambes-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Non produits : aucun outil Agent en session d'agent, aucune note extérieure ni auto-notation n'a été rédigée. `/jury <url>` re-notera le site avec un critique neuf.

## Mesures (passe finale, accueil sauf mention ; shoot ciblé 17/12, `--hovers 0`)
- LCP mobile 1356 ms (img), CLS mobile 0 (0,014 avant correction, passe build), loaderMs null (pas de loader), FPS desktop 60, mobile 60 (pire image 17 ms).
- Axe : 0 violation (accueil et 404.html) ; 26 contrastes à revoir (accueil), 245 sur la carte (texte sur fond sombre, non relus un à un).
- Débordement horizontal : non. Erreurs console 0, requêtes échouées 0. Mouvement réduit : texte caché 0, mouvement non.
- Petites cibles : aucune. noHoverChange vide (accueil). colorOnly : 1 (téléphone « 081 30 31 98 », lien secondaire), non traité.
- idleMotion : vrai (courant + halo, écart de pixels 4,9 %). settledMs : 8462 ms, car le halo bouge en permanence (2441 avant halo, mais idleMotion était faux).
- Audit : 0 FAIL, 1 WARN (pas de sitemap : faux positif de la racine QA ; `sitemap-index.xml` présent dans `dist/zorba-jambes/awwwards/`). Page la plus lourde 1427 Ko, JS 61 Ko gz, images 1300 Ko.
- Meta robots présent sur toutes les pages (grep vide).

## Corrections de cette passe
- Axe `color-contrast` : année des dates en contour transparent (1,32:1) devenue pleine, couleur accent.
- Petite cible : lien « Lire l'histoire de la maison » (209x23) étendu à 44 px de zone cliquable (`.lien-texte`).
- idleMotion faux : ajout d'un halo large qui suit l'éclat du courant (`.wrap.tube::after`).
- WARN phrase répétée 2x : pied de page raccourci en « Plats à emporter. ».
- Faux positifs de la capture : la « 404 » de `--crawl` est la réponse brute de `serve.mjs` (contraste du pied, hover, cible) ; `/404.html` mesuré directement : 0 violation axe, aucune petite cible.

## Points non résolus
- [Anim] `settledMs` 8,5 s : mouvement continu volontaire ; le résoudre demanderait un halo plus discret (sous le seuil de détection).
- [A11y] `contrastNeedsReview` 26 (accueil) et 245 (carte) non relus à l'œil ; `colorOnly` du téléphone.
- [Jury] aucune note de critique neuf.
- [Contenu] pas de passe « retirer un accessoire » menée.

## Placeholders et hypothèses (à remplacer par le client)
- Aucun placeholder `placeholder: true`. Horaires douteux non corrigés (site 11 h 30 à 14 h et 18 h à 22 h ; flyer 2023 : 15 h et 23 h ; Trouve Ton Resto : 22 h 30), limite de 6 personnes le soir (flyer 2023), terrasse (parasols visibles, non affirmée). Vitrophanie d'une agence voisine visible sur la façade. Photos toutes du client.

## Décisions de théâtre
Pas de loader, pas de GL, repos = courant de l'enseigne (raisons : concept néon en CSS, budget). Accessoire retiré : aucun.

## Leçons structurelles
Voir `data/usage/test-4/lecons-proposees/zorba-jambes.md`.
