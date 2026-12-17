# Révision 1 · Bord’O Wépion · legacy

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F0 | aucun | - | - |
| F1-1 | corrigé | `src/styles/page.css` : prix de `.rows--carte` en `--text-lg`, `white-space: normal`, 16ch max ; sous 40 rem le prix passe sous le nom (colonne 1, aligné à gauche) | Playwright : Sorbet/Glaces h3 = 342 px (390) et 272 px (320), prix sous le nom ; 1280 px : h3 511 px, prix 214 px à côté ; `scrollWidth` = largeur de fenêtre aux 3 tailles |
| F2-1 | corrigé | `src/layouts/Base.astro` : `openingHoursSpecification` (depuis `horaires`, une entrée par plage), `url`, `image` | grep `dist/…/index.html` |
| F2-2 | corrigé | `Base.astro` : canonical, `og:title/description/url/image/type/locale(fr_BE)/site_name` | grep sur index et carte |
| F2-3 | corrigé | `carte.json`, `boissons.json` : `bœuf`, `’`, `« … »` (espaces fines insécables) | grep dist carte : 0 « boeuf », 0 apostrophe droite entre lettres, 0 guillemet droit |
| F2-4 | corrigé | `page.css` : `.jump a` min 24 px de large ; `.venir__contact a, .small a` inline-block, min 24 px de haut | mesuré : ancres ≥ 24 px, e-mail 189×31, affiche 140×24 |

Hypothèses : image OG = `p01-full.webp` (façade). Aucun changement de DESIGN.md. Sloplint lancé (voir sortie en fin de réponse). Compte : 5 corrigés, 0 refusé, 0 impossible. Publiable : oui.
