# REVISION-2 · Toque & Chez Vous · portfolio

Liste traitée : F0 aucun, F1 DEVIS-1, F2 aucun. Les 6 F3 ne sont pas traités (hors liste de la passe).

| id | décision | changement | preuve |
|---|---|---|---|
| DEVIS-1 | corrige | `src/pages/devis.astro` : classe `damier__photo--texte` sur le cadre ; `src/styles/base.css` : cadre en flex colonne, `img { height:auto; flex:1 1 0; min-height:12rem }` (seul /devis/ concerné, `.damier__photo` inchangé ailleurs) | Playwright (après scroll sur le bloc) à 1440, 1024, 390, 360 : 0 descendant de `main` sous son bas, `elementFromPoint` sur « La Salle sur Demande » ne rend plus le footer, scrollWidth = largeur de fenêtre ; image 345 / 420 / 192 / 192 px ; capture 1440 : « Où », adresse et mention d'horaires entièrement visibles |

Build : `pnpm build:site` OK (8 pages). Hypothèse : le critère de sortie (bas des descendants <= bas de `main`) est mesuré hors éléments `aria-hidden`. DESIGN.md inchangé.
Bilan : 1 corrigé, 0 refusé, 0 impossible ; publiable (restent des F3).
