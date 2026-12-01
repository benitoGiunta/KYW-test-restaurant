# Révision 1 · 6Boulettes · legacy
Ciblée sur les F2 (aucun F0/F1). F3 non traités (hors périmètre de la consigne).

| id | décision | changement | preuve |
|---|---|---|---|
| F2-1 LCP mobile | corrigé | polices .ttf -> .woff2 (public/fonts, 18 à 28 Ko au lieu de 51 à 79 Ko ; `Base.astro` @font-face + preload) ; hero en `srcset` 480/720/1024 px (`index.astro`, fichiers `01-bols-vue-dessus-480/720.jpg` : 57 et 108 Ko) | CDP CPU x4, 1,6 Mbit/s, 150 ms, 2 passes : LCP 1000 et 1044 ms (avant 2928/2944) |
| F2-2 note interne | corrigé | `Pied.astro` : « Photographies : 6Boulettes.be » (le doute reste dans RAPPORT.md) | grep « probablement » dans dist : 0 sur index et carte |
| F2-3 axe | corrigé | `footer#venir` -> `<section aria-label="Adresse et contact">` (`Pied.astro`) ; barre d'appel dans `<aside aria-label="Appeler le comptoir">` (`Base.astro`) ; kyw-footer intact | axe-core 390 px : 0 violation sur accueil, carte, 404 ; 1440 px accueil et carte : 0 (avant : contentinfo dupliqué + region) |

Contrôles : build OK ; sloplint (atmospheric/URL) 0 FAIL, WARN du label corrigé ensuite ; polices rendues (aucune requête échouée). Hypothèses : sizes du hero « 100vw sous 60rem, sinon 50vw ». DESIGN.md inchangé.
