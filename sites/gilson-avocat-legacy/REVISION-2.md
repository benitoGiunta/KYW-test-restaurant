# Révision legacy · Van de Laer, Gilson & Associés · passe 2

Liste traitée : F0 (0), F1 (1), F2 (0). **1 corrigé, 0 refusé, 0 impossible.** Les 7 F3 sont hors de la révision ciblée.

| Finding | Décision | Changement | Preuve |
|---|---|---|---|
| F1-1 police de repli à 11,9 px | corrigé | `tokens.css` : repli à `size-adjust` (71 %) réservé aux titres (24 px minimum, donc 17 px rendus) ; pile `--font-ui` sans `size-adjust` pour boutons, nav, sommaire, cartel (`page.css`). Bricolage variable (131 Ko) remplacé par deux instances statiques sous-ensemblées, titre 17 Ko et interface 18 Ko, préchargées (`Base.astro`, `public/fonts/`). Nom du cabinet à 24 px minimum en mobile. `DESIGN.md` mis à jour. | 18 pages à 320, 390 et 1440, avec et sans woff2 : 0 texte sous 17 px (chasse du repli comptée), 0 débordement, CLS 0,000. 390 px à 150 ms / 1,6 Mbit/s et 70 ms / 9 Mbit/s, CPU x1 et x4 : `h1`, « Menu » et boutons du hero rendus avec la police du site au premier chargement (`CSS.getPlatformFontsForNode`). Captures 390 (avec et sans polices) et 1440. |

## Contrôles

- Build : 18 pages. Contrôle métier : aucune ALERTE ; liens avocats.be en 200 ; les lignes « §9 » sont des titres de publications et un diplôme, comme à la revue 2.
- Sloplint (accueil et sources) : 0 FAIL, 3 WARN (libellé « Appeler le », chiffres tabulaires du numéro), 2 WAIVED.
- Texte du premier écran inchangé : `og.jpg` conservé.
- Les fichiers d'origine des polices ne couvraient pas U+202F ni U+0301 : le navigateur prend le glyphe de repli, les instances n'y changent rien.
