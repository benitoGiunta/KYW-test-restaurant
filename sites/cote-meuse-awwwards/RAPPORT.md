# Côté Meuse : variante awwwards
**Concept** : « Trois ponts », une jauge des ponts du bateau qui accompagne la lecture. **Stack** : Astro 5 + GSAP + Lenis (pas d'OGL : pas de GL). Base `/cote-meuse/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/cote-meuse-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Non réalisés : pas d'outil Agent ni passe critique neuf dans cette session QA (QA-build.md de l'agent captures absent ; captures et audit refaits ici, page par page). Aucun score donné.

## Mesures (captures `.shots/`, build final)
| Page | LCP mobile | CLS | settledMs | FPS desk/mob | axe sérieux | overflowX |
|---|---|---|---|---|---|---|
| accueil | 1304 | 0 | 2443 | 60/60 | 0 | non |
| carte | 856 | 0 | 2257 | 60/60 | 0 | non |
| histoire | 2240 | 0,003 | 2336 | 60/60 | 0 | non |
| réservation | 856 | 0,003 | 2273 | 60/60 | 0 | non |
loaderMs null (pas de loader). 0 erreur console, 0 requête échouée, reduced : hiddenText 0, moving false, clavier sans focus invisible, noHoverChange vide, idleMotion vrai (accueil). Audit : 0 FAIL, 1 WARN (no sitemap, racine de QA, justifié : sitemap-index présent dans dist). Poids : page ~681 Ko, JS 60 Ko gz, images 537 Ko au total, polices woff2.

## Corrigé en QA
- Phrases répétées (parking, horaires) : parking retiré du pied de page (déjà dans la page), horaires du pied masqués sur la page réservation.
- Espace insécable `NB` en réalité espace ordinaire : « 22 / h » coupé au téléphone ; corrigé (U+00A0), vérifié par capture mobile.

## Points non résolus
- [a11y] `contrastNeedsReview` (5 à 8 par page) non relus un à un ; `.jauge__nom` (muted) à vérifier sur chaque pont.
- [hover] `colorOnly` sur liens secondaires « Voir sur le plan », « Carte » (liens de texte, acceptable).
- [score] passe jury indépendante non faite.
- [ship] image OG non recomposée dans cette passe (og.png existante conservée).

## Placeholders et hypothèses (à remplacer par le client)
- Plages horaires 18 h à 22 h (jeudi à samedi) et 12 h à 15 h (dimanche) : illustratives, marquées *.
- Photos du client avec son logo ou URL incrustés. Menu du midi, notes, avis non repris.

## Décisions de théâtre
Pas de loader, pas de GL, repos = ligne de flottaison du hero. Accessoire retiré : non fait dans cette passe.

## Leçons structurelles
Voir data/usage/test-3/lecons-proposees/cote-meuse.md.
