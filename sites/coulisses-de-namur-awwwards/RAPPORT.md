# Les Coulisses : variante awwwards
**Concept** : le site est une feuille de conduite de régie (lignes fines, voyant rouge, rideau de transition). **Stack** : Astro 5 + GSAP + Lenis, sans OGL (pas de GL : le concept est typographique). Base `/coulisses-de-namur/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/coulisses-de-namur-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Non réalisés : pas d'outil Agent en session, et le budget de réponses a été consommé par l'attente des captures (4 à 5 min par page). Self-score, non indépendant : aucun score donné. Une passe `/jury` avec critique neuf reste à faire.

## Mesures (carte, après corrections, captures ciblées)
LCP mobile 2332 ms, CLS 0,001, 60 FPS desktop, 0 erreur console, 0 requête échouée, pas de débordement, petites cibles desktop et mobile vides (étaient 3 : liens du pied à 19 px, corrigé par padding vertical). Avant corrections (agent captures) : accueil LCP mobile 2460 ms, 0 axe, audit 0 FAIL, 3 WARN.

## Corrections faites
- Petites cibles : liens `.pied__grille .lien` en inline-block avec padding vertical (site.css). Vérifié : `smallTargets` vide sur la carte.
- Phrase répétée « Détail sur la page Facebook du restaurant. » (carte) : seconde occurrence reformulée (site.ts).
- Build refait, `dist/` régénéré.

## Points non résolus
- [a11y] 404 : axe `color-contrast` 4,36:1 sur `.kyw-footer__note` : la couleur du paquet est #55646a (contraste suffisant) ; #6b787d est un état intermédiaire du fondu d'entrée. Faux positif probable, non revérifié.
- [a11y] carte : `reduced.hiddenText` = 1 en mouvement réduit, non identifié, à inspecter dans `.shots/carte/report.json`.
- [anim] `idleMotion` false sur la carte (halo du voyant discret) : à confirmer sur l'accueil ou à documenter dans DESIGN.md.
- [hover] carte : `a "081 83 43 83"` recouvert au survol, lien « La carte » sans changement (page courante, voulu) : non traité.
- Histoire, réservation et 404.html : shoot ciblé non terminé, pas de mesure après correction. OG et dernier shoot de l'accueil non refaits.
- WARN audit : `robots.txt` et `sitemap` absents de la racine de QA (justifié : meta noindex, fichiers du dépôt).

## Placeholders et hypothèses (à remplacer par le client)
Voir `src/data/site.ts` (entrées `placeholder: true`) ; menus Lunch et Artistes : détail renvoyé à Facebook, aucun prix inventé.

## Décisions de théâtre
Loader : non. GL : non. Repos : halo du voyant. Accessoire retiré : non fait (passe finale non réalisée).

## Leçons structurelles
Proposée dans data/usage/test-3/lecons-proposees/coulisses-de-namur.md.
