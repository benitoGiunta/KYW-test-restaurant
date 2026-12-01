# Révision 1 · O'Poké awwwards
Aucun F0. Hypothèse : le F3 n'est pas traité (hors périmètre F0/F1/F2).

| id | décision | changement | preuve |
|---|---|---|---|
| T-1 (F1) | corrigé | `site.ts` email null ; retiré du pied (`Footer.astro`), du JSON-LD (`Base.astro`), de `reservation.astro` (section « Nous joindre » : téléphone + Takeaway.com) | grep `opoke.be`/`mailto` dans `dist/o-poke/awwwards` : 0 |
| A-1 (F2) | corrigé | `engine/reveal.ts` : SplitText `aria: 'none'` | axe aria-prohibited-attr : 0 sur 4 pages x 1440/390 |
| A-2 (F2) | corrigé | `index.astro` : `.plein__piste` tabindex=0, role=region, aria-label | axe scrollable-region-focusable : 0 à 390 |
| A-3 (F2) | corrigé | `Footer.astro` : `<footer class="pied">` devenu `<section aria-label>` | axe landmark-no-duplicate-contentinfo et region : 0 |
| C-1 (F2) | corrigé | `a-propos.astro` : gros « 5 sur 5 » remplacé par une ligne de texte sourcée ; bloc placeholder conservé, discret | capture 1440 a-propos lue |

Build OK (`q.sh revision-build`). Axe vérifié sur accueil, carte, a-propos, reservation (la 404 non remesurée). DESIGN.md inchangé.
