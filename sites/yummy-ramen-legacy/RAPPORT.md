# Yummy Ramen · variante legacy · 2026-12-01

Passe construction-3 (QA, phase test). Sweep sloplint, revue finish, log theme.mjs et checklist DESIGN.md 72 cases : non faits (budget de la passe QA).

## QA (depuis QA-build.md)
| Constat | Action | Preuve |
|---|---|---|
| Console : 1 erreur 404 sur l'accueil (favicon par défaut) | `<link rel="icon" href="data:,">` dans Base.astro | capture ciblée Chromium 1440 : 0 erreur console |
| 5 cibles tactiles < 24 px au pointeur fin | `min-height: 24px` sur liens address, carte pied, pied (page.css) | mesure : 0 lien < 24 px |
| 404 : contraste `.kyw-footer__note` 4,36:1 | Non corrigé : composant partagé `packages/kyw-footer`, hors périmètre | à traiter dans le paquet |
| robots.txt, sitemap, polices ttf/otf, 723 Ko d'images | Non traités : maquette noindex, WARN sans gravité | audit : 0 FAIL |
| Survol sans changement (h-01, h-03), skip-link `skipLinkFirst` faux | Non traités (liens d'évitement présents, premier arrêt clavier) | QA-build |
Build : passe, noindex et pied KYW présents sur les 2 routes ; `pnpm index` passé.

## Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Photos gyoza, tempura, yakitori | Photos.astro (`data-placeholder`) | banque d'images | photos du restaurant |
| Horaires | Horaires | 12:00-15:30, 18:00-22:30 | confirmer (carte imprimée : 12-15 h, 18-22 h) |
| Avis | Avis | 3 extraits Takeaway | à vérifier |
| Histoire, équipe, e-mail, photos de salle | absents | | à fournir |
Photo qui manque le plus : un bol de ramen en situation (salle).

## Leçon
Le favicon par défaut du navigateur provoque une erreur console 404 sur les sites sans favicon : data URI.
