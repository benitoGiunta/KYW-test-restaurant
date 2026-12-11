# L'Atelier Terroirs : variante awwwards
**Concept** : un moulin à poivre et à sel dont la manivelle fait tomber les grains ; il pilote le hero, l'en-tête des pages et la transition en cercle. **Stack** : Astro 5 + GSAP + Lenis, sans OGL (pas de GL : la manivelle est l'objet du concept). Base `/atelier-terroirs/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/atelier-terroirs-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.
## Scores du critique jury
Non réalisés : pas d'outil Agent ni de QA-build.md en session de test ; **aucun score de critique indépendant**. Auto-évaluation (Self-score, non indépendant) : Design 8, Usability 8, Creativity 8, Content 7,5 (placeholders), techniques 8 à 9 d'après les mesures. À re-noter par `/jury` avec un critique neuf.
## Mesures (passe finale, serveur de production, 4 pages)
- audit.mjs : 0 FAIL, 13 WARN (12 « sentence repeated » : horaires affichés à la fois dans la frise/liste et dans le pied, voulu et utile ; « no sitemap » : racine de QA, sitemap-index.xml présent dans dist).
- LCP mobile 0,97 à 1,28 s (img), CLS 0, loaderMs null (pas de loader), settledMs 2,3 à 2,5 s, FPS 60 desktop et mobile bridé, 0 erreur console, 0 requête échouée, aucun overflowX.
- Réduit : hiddenText 0, moving false. Axe : 0 violation sérieuse ; contrastNeedsReview 19 sur l'accueil (texte sur fonds vert et noir, lu à l'œil sur la planche : lisible).
- Clavier : lien d'évitement premier, aucun focus invisible, pas de stuck ; smallTargets vide. JS 61 Ko gz, page la plus lourde 687 Ko, aucune image > 500 Ko, polices woff2.
- Hover : noHoverChange vide sauf une correction (voir ci-dessous) ; colorOnly (« Appeler le », « Le menu du moment », « Le bar ») : ce sont des boutons à remplissage conique, le relevé a lu la transition à mi-course.
## Corrections de cette passe
- Bouton « Réserver » de l'en-tête sur la page Réservation : déjà plein (page courante), sans réaction au survol. Correction : le survol l'inverse (`site.css`, `.nav__cta[aria-current]:hover`). Vérifié par mesure Playwright (fond et couleur changent) et capture `.shots/reservation/tt-hover.png`.
## Points non résolus
- [Motion] `desktop.idleMotion` = false sur carte, à-propos et réservation : seul l'accueil a le moulin en mouvement continu ; les pages intérieures sont immobiles au repos (le moulin d'en-tête ne bouge qu'à la manivelle). Choix assumé ; ferait monter Creativity : un balancement très lent des grains en en-tête.
- [Score] pas de critique indépendant (voir plus haut).
## Placeholders et hypothèses (à remplacer par le client)
- Aucune entrée `placeholder: true` dans `site.ts`. Hypothèse : menu du moment « Du 7 au 20 décembre 2026 » repris des données ; « À vérifier avec le client » pour les horaires affichés (lundi à mercredi 10 h à 16 h, samedi 18 h à 23 h, dimanche fermé).
- Photos : celles du dossier restaurant, créditées « Photos : L'Atelier Terroirs ». og.png composée depuis le hero réel (lisible).
## Décisions de théâtre
Pas de loader, pas de GL, pas de curseur suiveur. Accessoire retiré : aucun supplémentaire coupé en phase 3 (la chute de grains mobile reste à surveiller, dense à 390 px).
## Leçons structurelles
Voir data/usage/test-4/lecons-proposees/atelier-terroirs.md.
