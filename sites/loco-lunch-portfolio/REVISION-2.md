# REVISION-2 · loco-lunch portfolio (réviseur-site, révision ciblée)

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-3 étapes B2B rognées (1024/1280, 768) | corrigé | `business.astro` : style en ligne retiré, classe `etapes__trois` ; `base.css` : `repeat(3, minmax(0,1fr))`, `container-type: inline-size`, titres `clamp(0.8rem, 2cqw, var(--t-l))` (sélecteur `ol.etapes__trois li strong`, plus spécifique que `.etapes li strong`), `min-width: 0` sur les `div` | script Playwright : texte et cartes dans leur `li`, 0 débordement (tolérance 2 px), `scrollWidth` = fenêtre à 390/768/1024/1280/1440 ; capture `et-1024` : COMMANDEZ / PAR E-MAIL / LIVRAISON entiers |
| F2-6 accueil 768, « Business lunch » +48 px | corrigé | `base.css` : `.etapes` en `repeat(2, minmax(0,1fr))`, `overflow-wrap: anywhere` en filet | 0 débordement et `scrollWidth` 768 sur `/` |
| F2-7 axe `aria-prohibited-attr` + `landmark-no-duplicate-contentinfo` | corrigé | `reveal.ts` et `drivers.ts` : SplitText `aria: 'none'` (texte lisible tel quel) ; `Footer.astro` : `<footer>` remplacé par `<section aria-label="Pied de page Loco">` (reste un seul `<footer>`, celui de `kyw-footer`) | axe (règles ciblées) avec motion, 390 et 1440, 5 pages : 0 `aria-prohibited-attr`, 0 `landmark-no-duplicate-contentinfo`, 0 `region` ; grep dist : 1 `<footer>` |
| F2-5 loader | partiel (plancher mesuré) | `loader.ts` MIN 0,7 à 0,35 s, MAX 1,8 à 0,9 s, lissage 0,22 à 0,35 ; `setup.ts` sortie 0,35+0,6 à 0,25+0,45 s | sous CPU x4 + 4G lente : `is-loaded` ~3,7 à 3,8 s (4,35 s avant). DCL vaut déjà 2,6 à 2,7 s (script module 2,27 s) : le seuil 2,6 s est sous le plancher réseau/CPU, la part du loader (DCL + ~1,0 s) est réduite de 1,4 à 1,0 s. Descendre davantage demande d'alléger le JS (hors périmètre) |

Refusés : 0. Impossibles : 0 (F2-5 partiel). F3 hors liste : non traités.

Note : sur l'accueil, axe signale `color-contrast` (10 nœuds à 390, 15 à 1440) sur les items `data-empile-item` non encore activés (état atténué avant le défilement de la scène « ça s'empile »), pas un état final ; non traité, à confirmer par la revue suivante.

Rebuild final : `scripts/q.sh revision-build pnpm build:site sites/loco-lunch-portfolio` OK (6 pages). Serveur 4893 arrêté.
