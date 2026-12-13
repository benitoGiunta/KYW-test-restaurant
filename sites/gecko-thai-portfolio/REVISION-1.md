# REVISION-1 — gecko-thai (portfolio), 13/12/2026

Révision ciblée (F0, F1, F2). Build `pnpm build:site` passé ; mesures Playwright (1920, 1440, 1280, 1024, 768, 390 px, accueil, `/a-emporter/`, `/commander/`) : 0 débordement (`getBoundingClientRect`/`scrollWidth` des `.formule`, `.formule__prix`, `.horaires__jour`, `dd`, `h1`), `scrollWidth` page = fenêtre.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `base.css` : `.formules` en `minmax(0, 1fr)` (3 col., 1 col. < 1024 px), `.formule` conteneur, `.formule__prix` borné `min(var(--t-prix), 22cqi)` + `overflow-wrap: anywhere` | 6 largeurs OK ; capture 1440 : « dès 14,50 € » entier sur les 3 cartes |
| F1-2 | corrigé | `base.css` : `.horaires` en `minmax(0, 1fr)`, carte jour conteneur, `dd` `clamp(1.1rem, 8.5cqi, 3.4rem)` sur une ligne (`11h30 → 14h30`), 2 colonnes < 1024 | 0 débordement à 1024-1920 ; capture `/commander/` 1440 : 4 colonnes entières, JEU lisible |
| F1-3 | corrigé | `base.css` : `h1`/titres `display--mega` bornés `min(var(--t-mega), 10.5vw)` dès 768 px (mobile : règle 9.5vw existante conservée) | h1 `/commander/` 1 ligne (hauteur 133 px à 1440, 118 à 1280, 33 à 390) |
| F2-1 | corrigé | `.galerie__num` et `.formule__prix` en `--orange-texte` ; le défaut 404 mesuré dans la revue vient du serveur de test (`/nope/` sert un repli sans le CSS du pied) : sur `404.html` axe ne remonte plus rien | axe : `/a-emporter/`, `/carte/`, `/commander/`, `/maison/`, `/404.html` sans violation ; accueil : seuls des contrastes transitoires des `empile` (opacité animée au défilement, hors liste) |
| F2-2 | corrigé | `engine/reveal.ts` : `aria: 'none'` sauf pour les `h1`-`h6` ; `motion/drivers.ts` idem pour `[data-empile-prix]` | axe : plus de `aria-prohibited-attr` (accueil compris) |
| F2-3 | corrigé | `components/Footer.astro` : `<footer>` du site devenu `<section aria-label>` | 1 seul `contentinfo` (axe `landmark-no-duplicate-contentinfo` absent) |
| F2-4 | corrigé | `pages/carte.astro` : bloc unique « Prix selon l'accompagnement » (détails répétés > 3 fois) ; `Bento.astro` ne répète plus ces détails ; tirets des boissons remplacés par « non proposé » | « Cornet / boîte : » 15 occurrences -> 1 ; axe `/carte/` OK |
| F2-5 | corrigé | `data/carte.ts` : badge `piquant` sur Yam Pak/Neua/Kung/Plameuk ; `Bento.astro` : « Prix : voir sur place » au lieu de « n° 68 / 70 » géant | grep dist : 2 « voir sur place » |
| F2-6 | corrigé | `layouts/Base.astro` : « Gecko Thai Kitchen \| Thaï à emporter, Namur et Grez-Doiceau » | 59 caractères (grep `<title>`) |

Hypothèses : la donnée source n'a pas de prix pour les n° 68 et 70, on n'en invente pas (mention « voir sur place », non marquée `placeholder` car aucun prix n'est affiché). Les F3 ne sont pas traités. DESIGN.md inchangé (pas de décision de design modifiée).

Décompte : 9 corrigés, 0 refusé, 0 impossible. Publiable : oui, sous réserve de la revue 2 (QA complète non refaite ici).
