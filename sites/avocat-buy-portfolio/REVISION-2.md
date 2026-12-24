# Révision portfolio · passe 2 (avocat v1)

Périmètre : F0, F1, F2 de REVUE-2.md (0 F0, 1 F1, 1 F2). Les 7 F3 ne sont pas traités.

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 traits coupés | corrigé | `stroke-dasharray` supprimé ; tracé découvert par `clip-path` sur le SVG (`styles/base.css`, `motion/annot.ts`) ; même correction pour le trait du rideau (`motion/feuille.ts`) | `stroke-dasharray: none` au repos ; captures à 1440 et 390, mouvement actif et réduit : soulignement de « avocat fiscaliste » (462 / 234 px) et ovale de la 404 entiers ; trait du rideau entier ; aucune erreur JS |
| F2-1 guillemet seul | corrigé | U+00A0 dans « » (`pages/index.astro`, `pages/avocat.astro` en expression JS, sinon Astro remet une espace ordinaire ; `data/site.ts`) | `dist/` : 0 guillemet à espace ordinaire dans le texte (seuls restent ceux d'un commentaire HTML du gabarit de page) |

Build : `pnpm build:site sites/avocat-buy-portfolio` passé (19 pages). Pas de QA complète.
