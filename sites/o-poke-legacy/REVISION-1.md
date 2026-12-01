# REVISION-1 · O-Poké legacy · 01/12/2026 (révision ciblée des F2, pas de QA complète)

| id | décision | changement | preuve |
|---|---|---|---|
| F2-1 | corrigé | `index.astro` : U+00A0 avant « € » (x3) ; `page.css` : `.figure { white-space: nowrap }`, clamp réduits, `.bowls__prix li` en `container-type: inline-size` avec `cqi` ; `.avis__stat .figure` en `white-space: normal` (texte long) | Playwright à 1440/1280/1024/768/390/360 : prix des bowls sur une ligne, bord droit du texte à 26 px minimum à l'intérieur de la carte (mesuré, avant : +7 px à 1024 avec un nowrap seul) ; scrollWidth = largeur de fenêtre partout |
| F2-2 | corrigé | `SiteFooter.astro` : `<footer class="close">` devient `<section class="close" aria-label="Coordonnées">` | axe-core complet, 5 pages x 4 largeurs (1440, 768, 390, 360) : 0 violation (ni `landmark-no-duplicate-contentinfo` ni `region`) ; `grep -c '<footer' dist` = 1 (kyw-footer) |
| F2-3 | corrigé | `Base.astro` : JSON-LD `Restaurant` (adresse, téléphone, horaires mer-dim 11:30-14:15 et 17:30-21:15, cuisine, url de commande ; pas de GPS), `canonical`, `og:title/description/type/locale` ; `noindex` conservé | `grep -c ld+json` = 1 sur les 5 pages ; canonical lu dans `dist/o-poke/legacy/index.html` |
| F3-1 | corrigé (bonus) | `review.astro` : U+00A0 dans les guillemets | hauteur de la citation mesurée : 2 lignes à 390 px, « » » jamais seul |
| F3-2 | corrigé (bonus) | `Horaires.astro` + `page.css` : chaque plage en `nowrap` | à 390/360 : lignes de 25 ou 50 px (2 plages sur 2 lignes), 0 débordement |
| F3-3 | corrigé (bonus) | `site.ts` : « 7 août 2026 », « 8 juin 2026 (à confirmer) » | grep dans `dist/review` |
| F3-4 | corrigé (bonus) | `site.ts` : détail « nouveau » de l'Aïoli retiré | `grep nouveau dist` = 0 |
| F3-5, F3-6, F3-7 | non traités | hors périmètre (F2 seulement) ; F3-7 d, e, c dépendent du client | |

Build : 5 pages OK. Sloplint (accueil, `--genre playful` lu dans DESIGN.md puis rejoué en atmospheric) : 0 FAIL, 0 REFLEX, WARN F19 inchangé. Serveur de mesure arrêté. DESIGN.md inchangé (aucune décision de design modifiée).
Hypothèse : genre sloplint lu dans DESIGN.md = playful, une passe en atmospheric (leçon) donne le même résultat.
