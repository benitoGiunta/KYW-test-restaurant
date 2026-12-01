# Yang Guo Fu : variante awwwards
**Concept** : Quatre gestes (piocher, choisir, peser, verser le bouillon), un bol qui rythme la page. **Stack** : Astro 5 + GSAP + Lenis (OGL non : pas de WebGL, la vapeur est légère). Base `/yang-guo-fu/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/yang-guo-fu-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Non réalisés : pas d'outil Agent dans cette session, donc pas de critique neuf, et aucune auto-notation inventée. Self-score, non indépendant : aucun score chiffré. Un critique neuf reste à lancer par le superviseur sur `.shots/home2` et `.shots/audit.txt`.

## Mesures (passe finale, accueil, shoot bridé)
LCP mobile 1404 ms (img), CLS 0, loaderMs 2453 (≤ 2600), settledMs ~2460, FPS 60 desktop et mobile, axe : 0 violation, overflow : non, noHoverChange : vide, idleMotion : oui, reduced hiddenText 0 / moving false, console 0, requêtes échouées 0, smallTargets vide. Audit : 0 FAIL, 1 WARN (sitemap absent de la racine de QA : justifié, `sitemap-index.xml` présent dans dist/).

## Corrections de la passe
- axe `label-content-name-mismatch` : aria-label du logo retiré (le nom accessible est le texte visible).
- Cibles < 24 px : liens `.lien`, `.lien-nav` et logo agrandis par padding (soulignement conservé).
- Crédit « Photos : Yangguofu Namur (visuels de l'enseigne) » ajouté au pied.
- og.png recomposée depuis le hero réel (nom, bol, adresse lisibles).

## Points non résolus
- [colorOnly] logo « Yang Guo Fu » : seul le sinogramme change de couleur au survol ; accepté.
- [jury] score extérieur non fait (voir plus haut).
- [404] contraste 4,36:1 de `.kyw-footer__note` : composant `packages/kyw-footer`, hors périmètre.
- Pages carte, a-propos, reservation non recapturées en phase 3 (captures de build seulement) ; corrections CSS et pied communes.

## Placeholders et hypothèses (à remplacer par le client)
Aucun `placeholder: true`. Hypothèses : dimanche « à confirmer » ; prix minimum du bol 13,96 € = 400 g × 3,49 € (calcul) ; pas d'e-mail ; page « Le malatang » à la place d'une histoire ; photos de marque créditées.

## Décisions de théâtre
Pas de loader dédié, pas de GL (voir DESIGN.md). Repos : vapeur du bol. Accessoire retiré : non fait (pas de passe critique).

## Leçons structurelles
Voir data/usage/test-3/lecons-proposees/yang-guo-fu.md.
