# La Piste Mettet (Diabolo Events) : variante awwwards
**Concept** : un tour de circuit en lecture : le défilement fait avancer un point sur un mini-circuit, le chrono d'en-tête passe Secteur 1, 2, 3 puis Tour bouclé. **Stack** : Astro 5 + GSAP + Lenis (OGL non : aucun WebGL, le tracé SVG suffit). Base `/diabolo-events/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/diabolo-events-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.
## Scores du critique jury
Non réalisés : pas d'outil Agent en session, donc pas de critique neuf. Self-score, non indépendant : aucune note chiffrée donnée. Une seule passe de corrections, vérifiée par capture ciblée ; la seconde passe avec critique reste à faire.
## Mesures (accueil, passe finale, `.shots/home/report.json`)
LCP mobile 1012 ms (avant 2568), CLS 0, loader aucun, settledMs null (voir DESIGN.md), FPS desktop 60, axe sérieux 0, overflow aucun, noHoverChange vide, colorOnly vide, idleMotion true. Carte : LCP 2000, axe 0, noHoverChange « La carte » (lien de la page courante, justifié). Audit : 0 FAIL, 1 WARN (sitemap, faux positif sous base).
## Corrections faites
En-tête : chrono sorti du lien (label-content-name-mismatch), survol du nom souligné ; bordure vibreur animée (repos) ; accroche visible dès le rendu ; méta histoire et réservation sous 160 caractères ; descriptions des trois raclettes différenciées (phrase répétée).
## Points non résolus
- [a11y] 404 : `color-contrast` sur `.kyw-footer__note` (4,36:1) : composant `packages/kyw-footer`, intouchable ici ; à traiter dans le paquet.
- [process] pas de critique jury indépendant ni de seconde passe (outil Agent absent).
- [mesure] settledMs null sur l'accueil à cause du repos animé ; justifié dans DESIGN.md.
## Placeholders et hypothèses (à remplacer par le client)
Enseigne « La Piste Mettet » (Mettet) ; liaison Diabolo Events / La Piste à confirmer ; pas d'avis ni de chef ; tracé du circuit stylisé, pas le plan réel de Mettet ; réservation par lien externe, téléphone et e-mail. Aucun plat fictif ajouté dans cette passe.
## Décisions de théâtre
Pas de loader, pas de GL ; repos = bordure vibreur de l'accueil ; accessoire retiré : délai de l'accroche du hero.
## Leçons structurelles
Proposée dans data/usage/test-4/lecons-proposees/diabolo-events.md.
