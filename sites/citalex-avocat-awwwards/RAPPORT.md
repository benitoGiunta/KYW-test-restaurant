# CITALEX : variante awwwards

**Concept** : le fil de la Meuse. **Stack** : Astro 5 + GSAP + Lenis, sans OGL. Base `/citalex-avocat/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/citalex-avocat-awwwards`, puis `serve.mjs` sur une racine de QA.

## Scores (auto-notation, non indépendante)
Self-score, non indépendant (pas d'outil Agent, une seule passe, aucun critique neuf).

| Critère | Score | Preuve |
|---|---|---|
| Design (40 %) | 7 | `.shots/home/` : hiérarchie nette, aplat clair et pied sombre, pages intérieures sages |
| Usability (30 %) | 8 | téléphone et rendez-vous au premier écran, axe sans violation sur l'accueil |
| Creativity (20 %) | 6,5 | un seul geste (le fil), discret hors accueil |
| Content (10 %) | 8 | contenu réel du cabinet, honoraires publiés repris |

Pondéré 7,3 ; estimation jury environ 8,4 (calibration +1,1), à prendre avec réserve.

## QA et corrections (phase 3)
- Contraste du « CITALEX » décoratif du pied (1,59:1) passé à #6E929A (au moins 3:1) ; axe sans violation sur l'accueil.
- Marque « CITALEX » sans état de survol : trait ajouté.
- Lien téléphone des honoraires sous 44 px : corrigé.
- Titre « Fonctions » collé à la liste (cabinet) : espacé.
- Deux-points rejeté en début de ligne dans la mise en garde : espace insécable.
- 404 : deux fils superposés, celui de la page retiré (accessoire retiré).
- `og.png` : le « à » s'affichait en glyphe manquant ; recomposée avec les polices du site.

## Mesures (accueil, passe finale)
LCP mobile 1324 ms (img), CLS 0, loader aucun, settledMs 2379, FPS 60/60, aucune erreur console ni requête échouée, aucun débordement, cibles trop petites 0, noHoverChange vide, idleMotion vrai, réduit : 0 texte caché. Audit : 0 FAIL, 16 WARN.
Autres pages (cabinet, honoraires, rendez-vous, mentions, 404 à 1440 et 390) : un h1, aucun débordement.

## Points non résolus
- WARN « sentence repeated » : horaires répétés dans le pied et le tableau (données réelles).
- WARN robots.txt et sitemap : artefacts du `base` (`sitemap-index.xml` est présent dans `dist/`).
- Les captures « 404 » de l'agent captures montrent la 404 racine du portfolio, pas celle du site (violations non imputables ici).
- `matieres` et 404 : pas de mouvement au repos (immobilité voulue hors du fil).
- Pas de critique jury indépendant ; seconde passe non faite.

## Placeholders et hypothèses
- Aucun placeholder ni contenu illustratif hors la mention du pied KYW.
- Formulaire : lien vers celui du site actuel du cabinet, avec mise en garde.
- Écartés faute de preuve ou par déontologie : pourcentage au résultat, e-mail, « 25 ans d'expérience », proximité du Parlement, aide juridique.
- Grep déontologie : « Garanties » et « Expertise » viennent des listes du cabinet, « sans pouvoir garantir » est une réserve ; les « % » sont des encodages d'URL.

## Décisions de théâtre
Pas de loader ni de GL ; au repos seul le courant du fil bouge ; accessoire retiré : le fil de la page 404.
