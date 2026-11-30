# REVISION-1 — pizzeria-de-boninne / awwwards (30/11/2026)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0 | corrigé | `src/components/SiteFooter.astro` : « Un four à bois traditionnel, des ingrédients frais. » (sourcé, repris du site actuel) | grep « Quatre cents » dans dist : 0 ; pied mesuré dans le DOM |
| F2-1 | corrigé | `histoire.astro` : méta sans nombre ; `index.astro` : « Depuis 12 ans à Boninne (selon le site actuel) » via la constante `ANNEES` ; h1 histoire inchangé (constante) | méta histoire relue dans dist ; reste « 12 ans » seulement dans le corps via `ANNEES` |
| F2-2 | corrigé | `index.astro` + `site.css` : le 2e cadrage (« Crée ta pizza ») remplacé par l'arche seule avec la flamme ; il reste 1 photo sur l'accueil (hero) | `main picture` = 1 sur l'accueil ; capture desktop de la section |
| F2-3 | corrigé | `site.css` : nom visible jusqu'à 24 rem (visually-hidden en dessous), `padding-inline` 0,5 rem sur le lien | 390 px : lien 179x44, texte 134 px, scrollWidth 390 ; 360 px : lien 34x44 (aria-label conservé), scrollWidth 360 |
| F2-4 | corrigé | `site.css` : padding-block de `.statement`, `.paire`, `.services` réduit d'un tiers | 1440 px : statement 115/115, paire 75/75, services 75/105 (avant 176/176, 112/112, 112/160) |

Refusés : 0. Impossibles : 0. Non traité (hors liste) : F3. Build : OK ; non vérifié : mobile des vides verticaux (m-05) par capture.
Hypothèse : le « 12 ans » du corps reste, daté par la mention « selon le site actuel » sur l'accueil.
