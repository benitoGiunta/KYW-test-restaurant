# Lunch Garden Jambes : variante awwwards
**Concept** : « La journée continue », une règle horaire 8 h 30 à 21 h 30 qui sert de navigation, de curseur « maintenant » et d'état ouvert ou fermé. **Stack** : Astro 5 + GSAP (SplitText) + Lenis, sans OGL (aucun besoin de WebGL). Base `/lunch-garden/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/lunch-garden-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.
## Scores du critique jury
Self-score, non indépendant : aucun outil Agent en session, pas de critique neuf lancé ; les mesures ci-dessous sont des preuves, pas un score. Estimation prudente (auto-notation) : Design 8, Usability 8, Creativity 8, Content 7,5 (placeholders absents mais données de marque partielles), développeur 8 à 9. Une seconde passe avec critique neuf reste à faire : `/jury` sur le site.
## Mesures (passe finale, captures ciblées après corrections)
- LCP mobile accueil 1244 ms (img), carte 2228, histoire 848, réservation 2040 ; CLS mobile accueil 0,001 (0,073 avant correction), autres pages 0,001 ; loaderMs null (pas de loader) ; settledMs desktop 4081.
- FPS scroll 60 desktop et mobile ; axe sérieux 0 sur 5 pages ; overflowX non ; noHoverChange vide ; idleMotion true ; reduced : hiddenText 0, moving false ; 0 erreur console, 0 requête échouée ; clavier sans focus invisible ni bloqué.
- Audit : 0 FAIL, 5 WARN. Poids page la plus lourde ~390 Ko, JS 61 Ko gz, aucune police ttf/otf.
## Corrections de la passe
1. CLS mobile 0,073 : la ligne d'état « Il est … à Jambes » (cachée puis révélée par JS) poussait le hero de 63 px ; place réservée (`min-height: 2lh`, plus de `hidden`).
2. Accent coupé : « FERMÉE » s'affichait « FERMEE » (masque SplitText sans marge haute) ; `.split-line-mask` reçoit un padding haut compensé.
3. Mobile : la graduation « 19 » chevauchait la borne « 21 h 30 » ; masquée sous 48 em.
4. Préchargement de Figtree 600 ajouté.
## Points non résolus
- [WARN audit] « sentence repeated 2x : 8 h 30 21 h 30 » sur 4 pages : bornes de la règle en en-tête de page et en pied, `aria-hidden`, décor voulu par le concept. Justifié.
- [WARN audit] pas de robots.txt ni sitemap à la racine de QA : faux positif sous base (meta noindex posé, `sitemap-index.xml` généré dans le site).
- [axe] 404 du serveur de QA : violation contraste de la note du pied KYW (#6b787d, 4,36:1) sur la réponse brute de serve.mjs ; la vraie `404.html` est à 0 violation. Composant `kyw-footer` non modifié.
- [contrastNeedsReview] 35 à 39 nœuds par page non relus à l'œil un par un (texte sur bandes colorées, dégradé de la règle) ; planches vues sans défaut de lisibilité.
- [Usability] à 1280×720 les boutons du hero passent sous la ligne de flottaison (signalé en phase 2), « Appeler » reste dans l'en-tête.
## Placeholders et hypothèses (à remplacer par le client)
Aucun champ `placeholder: true`. Hypothèse : établissement de Jambes (avenue Prince de Liège). Aucun prix inventé (« prix en restaurant »), aucun avis ni note. Photos de la marque créditées.
## Décisions de théâtre
Pas de loader, pas de GL (la règle vivante porte le concept). Repos : trotteuse et curseur à l'heure réelle. Accessoire retiré : non fait (pas de passe critique indépendante) ; candidat : le dégradé de la bande « Ontbijt ».
## Leçons structurelles
Proposées dans `data/usage/test-4/lecons-proposees/lunch-garden.md` (mode figé).
