# Révision 1 · Toque & Chez Vous · portfolio

Hypothèse : la vérité est `donnees.json`/`dossier.md` ; F3 non traités (hors liste). 7 findings corrigés, 0 refusé, 0 impossible.

| id | décision | changement | preuve |
|---|---|---|---|
| A11Y-1 aria-prohibited-attr | corrige | `src/engine/reveal.ts` : `aria: 'none'` dans SplitText | axe 390 px : 0 `aria-prohibited-attr` sur 7 pages |
| T-invente-1 province de Namur | corrige | `site.ts` (description, donc meta/og/JSON-LD), `devis.astro` : « Le chef vient chez vous. » | grep `dist/` : 0 « province de Namur » |
| A11Y-2 contentinfo dupliqué | corrige | `Footer.astro` : `<section class="footer" aria-label="Contact">` | axe : 0 `landmark-no-duplicate-contentinfo` ; 1 seul `<footer` par page (celui du paquet KYW) |
| PERF-1 LCP /menus/ | corrige | `menus.astro` : `fetchpriority="high"` sur la 1re image (déjà eager) | LCP mobile CPU x4 + 4G : 2436 et 2432 ms (avant 2528/2560) |
| T-faux-1 dix jours | corrige | `site.ts` : « du 7 au 17 décembre, avant Noël » | grep : 0 « dix jours » |
| T-invente-2 récit du chef | corrige | `site.ts` : rôle « Chef », retrait de « sous son propre nom » et « quand la maison ne suffit plus », salle : « Le chef y cuisine à la demande. » | grep : 0 « fondateur », 0 « propre nom » |
| T-ref-1 suite dans le PDF | corrige | `carte.json` : parenthèses retirées ; BBQ : « …miel/soja, menu complet sur devis » | grep : 0 « suite dans le PDF » |

Notes : axe signale `color-contrast` (3 nœuds accueil, 2 chef) lors de cette mesure ciblée, 1,5 s après `is-loaded` : probablement texte encore en révélation, hors liste de la revue, à recontrôler par la revue suivante. DESIGN.md inchangé.
