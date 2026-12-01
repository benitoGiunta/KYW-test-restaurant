# O'Poké : variante awwwards (QA phase 3)
**Concept** : un bol nappé de onze sauces, la page se nappe en défilant. **Stack** : Astro 5 + GSAP + Lenis, sans OGL (pas de GL : décision du concept). Base `/o-poke/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/o-poke-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Non réalisés : pas d'outil Agent en session, phase de test sans auto-notation. Score à obtenir par `/jury` avec un critique neuf.

## QA (preuves : QA-build.md, report.json de l'accueil après corrections)
Corrigé :
- axe `color-contrast` serious sur l'accueil (`.bande__gout small`, 4,32:1 à cause de `opacity: 0.85`) : opacité à 1, axe serious = 0 (report.json accueil).
- Cibles < 24 px dans le pied (« Voir sur le plan », e-mail) : `.pied .lien, .pied .util` en inline-block 24 px ; `smallTargets` vide à l'accueil.
Mesures (passe captures, avant corrections, inchangées par elles) : 0 erreur console, 0 requête en échec, CLS 0, LCP mobile 1836 ms (carte 1912), 0 débordement, réduit sans texte caché ni mouvement, focus visible partout, FPS 60, audit 0 FAIL / 1 WARN (robots/sitemap : racine de QA, justifié par noindex).
## Points non résolus
- [a11y] 404 : `.kyw-footer__note` gris #6b787d sur #fbfaf8, 4,36:1 : composant `packages/kyw-footer` (non modifiable ici).
- [qa] Les 6 `contrastNeedsReview` de l'accueil (textes sur bandes colorées) non relus à l'œil ; `smallTargets` des autres pages (carte 4-5) non revérifiés après correction (même règle de pied appliquée).
- [qa] Un `hover.noHoverChange` par page non examiné.
- [qa] Pas de jury, pas de passe « retirer un accessoire ».
## Placeholders et hypothèses (à remplacer par le client)
Données douteuses : Arizona 3,90/3,80, « moutarde sucrée », e-mail info@opoke.be (restaurants.json), avis Takeaway.com. Image du bandeau de commande : générique illustrative, pas une photo du restaurant. Aucune histoire ni équipe.
## Décisions de théâtre
Pas de loader, pas de GL, pas de follower ; repos : gouttes et anneau du hero.
## Leçons structurelles
Voir data/usage/test-3/lecons-proposees/o-poke.md.
