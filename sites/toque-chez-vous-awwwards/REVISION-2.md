# REVISION-2 · Toque & Chez Vous · awwwards

| id | décision | changement | preuve |
|---|---|---|---|
| F0 | aucun | - | - |
| F1-1 | corrigé | `src/pages/index.astro` : `tabindex/role=region/aria-label` déplacés du `<ul>` vers un `<div class="wall__scroll">` enveloppant ; `src/styles/base.css` : overflow, snap, marges et `container-type` sur `.wall__scroll`, `li` en `74cqi`, focus-visible sur `.wall__scroll` | axe sur l'accueil à 1440/768/390/360 : 0 violation (plus de `listitem`, `aria-allowed-role`, `scrollable-region-focusable`) ; `ul` sans rôle ; scrollWidth = largeur de fenêtre aux 4 largeurs ; à 390 px, deux flèches : scrollLeft 0 à 289 |
| F2 | aucun dans la revue | - | - |
| F3-1/2/3 | non traités (hors liste F0-F2) | - | restent ouverts |

Build `pnpm build:site` OK via q.sh. Serveur port 4913 arrêté. Hypothèse : F3 laissés à la revue suivante, conformément à la consigne.
