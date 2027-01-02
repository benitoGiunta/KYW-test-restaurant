# Revue raw-skills · La Cittadella Pizzeria · passe 3

Verdict : PUBLIABLE (0 F0 · 0 F1 · 2 F2 · 7 F3)

Lecture en une ligne de l'idée du site : la boîte à pizza (coins coupés, pli en pointillés, étiquettes collées, tranche qui défile), pour commander vite à emporter ou en livraison.

## Scores /10
- Design : 7. Étiquettes de la carte désormais posées sur leur support (`P1.png`) ; les photos restent le point faible (F2-1, F2-2).
- Usabilité : 8,5. En-tête sur une ligne (72 px) de 721 à 860 px, commande et téléphone au premier écran, adresse dite une fois en tête d'Infos.
- Créativité : 6. La boîte reste surtout un habillage de coins et de pointillés.
- Contenu : 7,5. Horaires, zones, code et citation conformes au dossier ; la même pizza ouvre encore l'accueil et La maison.
- Technique : 9. Build exit 0 (`QA-revue3.md`), 0 erreur console à 12 largeurs (320 à 1440), 20 liens et ancres internes sans échec, 0 débordement, axe sans violation grave, CLS 0, LCP mobile 1008 ms.

## Vérification des corrections de REVISION-2

| id passe 2 | état | preuve |
|---|---|---|
| F1-1 | corrigé | `selection-1440.png`, `selection-390.png` (`P1.png`) : trois tickets kraft à bord franc, lisibles |
| F2-1 | corrigé | 5 pages à 721, 750, 768, 800, 860 px : chaque lien sur une ligne, en-tête 72 px, aucun débordement (`hdr-721/768/860.png`) |
| F2-2 | **partiel** | netteté corrigée (image servie à DPR 2, 1440 : agrandissement 0,98 carte, 0,96 maison ; `04-detail-garniture.jpg` supprimé) ; le nouveau cadrage de la maison et celui de la carte posent F2-1 et F2-2 ci-dessous |
| F2-3 | corrigé | h1 « Venir, commander, se faire livrer », chapeau sans code postal, adresse dans la seule carte à 390 et 1440 (`P2.png`) ; OG infos alignée |

## Findings

### F2 mineur

**F2-1 · La maison : le « détail » est la photo de l'accueil presque entière.** `src/pages/maison.astro:9,23`, `og-composer.mjs:15`. `01-detail-garniture.jpg` (1440 × 660) reprend 90 % de la largeur de `01-pizza-hero.jpg` (1600 × 700), à la même échelle : même assiette, même pizza, même angle (`P3.png`, `maison-1440-1er.png` contre `home-1440-1er.png`). `og/maison.jpg` et `og/accueil.jpg` montrent la même vignette. L'alt « Gros plan sur une pizza » est inexact. Régression de cadrage : l'ancien recadrage était un vrai détail. Correction : recadrage serré sur la garniture, environ 800 × 500 px pris dans le héros, affiché à 400 px CSS au plus ; sinon ouverture typographique sans photo, ou photo libre marquée `placeholder: true`. Puis régénérer `og/maison.jpg`. Ne pas prendre `07-boite-pizza-large.jpg` entier : « -10 % » et un faux bouton « Commander » sont incrustés.

**F2-2 · Carte : le nom sur la boîte est coupé, la garniture est floue.** `src/pages/carte.astro:34`. Le bas du cadre tranche « PIZZERIA » (et le bas de « La Cittadella » à 1440), en plein premier écran ; le recadrage vise la zone hors mise au point (`carte-1440-1er.png`, `carte-390-1er.png`). Correction : reprendre `02-boite-pizza-ouverte.jpg` avec un cadre descendu et élargi à gauche, logo entier, arrêté avant « -10 % » (x < 700 px environ sur 1160).

### F3 finition

- **F3-1** `og/carte.jpg` et `og/infos.jpg` (`og-composer.mjs:14,16`) : agrandissement d'une zone floue de la même boîte, illisible en vignette de partage (`P3.png`).
- **F3-2** Mobile : à 390, h1 de l'accueil en 5 lignes avec « livrées » seul ; à 320, « 081 51 27 04 » coupé avant « 04 » et « Commander en ligne » sur 2 lignes dans la barre (`home-320.png`). Téléphone en `nowrap`, corps du h1 un peu réduit.
- **F3-3** Accueil 1440 × 900 : tiers bas du couvercle vide sous les horaires, halo autour de l'assiette (`home-1440-1er.png`).
- **F3-4** Logo : voile resté dans `src/assets/logo-cittadella.png` (51 729 pixels d'alpha 1 à 29), cartouche visible dans l'en-tête et le pied.
- **F3-5** Orthographe héritée de la source : « Arabiata » (carte, maison), « Quattro fromaggi », « Tricoloré », « boscaiola gratiné ». À signaler au client dans `RAPPORT.md` ou à corriger.
- **F3-6** axe : `landmark-no-duplicate-contentinfo` (modéré) sur les 5 pages, `footer.pied` et pied KYW.
- **F3-7** `RAPPORT.md:21-22` périmé : « plan d'accès … dessin stylisé » (retiré) et citation « reprise telle quelle » avec « d'origines italienne » (corrigée en ligne).

## Autres vérifications
- `noindex`, mention KYW, logo et un seul h1 sur les 5 pages ; `404.html` réelle dessinée à 390 et 1440.
- Aucun contenu masqué en mouvement réduit ; textes d'accueil, maison et infos relus contre le dossier : aucun écart de fait.
- Non reproduit : le `pageerror` « ViewTransition opt-in disabled » du QA (0 erreur sur clics de navigation, retours et double clic, avec et sans mouvement réduit). Il vient probablement de la 404 brute de `serve.mjs` visitée par la capture.
- Faux positifs du QA : contraste sur la « 404 » brute, focus du radio de filtre, `robots.txt` et sitemap.
- Non refait : liens externes (inchangés, en 200 à la passe 2), filtres et ancres de la carte (code non touché par REVISION-2, d'après ses fichiers annoncés).

## Ce qui est bien
1. Étiquettes kraft cohérentes sur l'accueil et la carte.
2. En-tête tenu de 721 px au bureau, barre mobile « Commander » et « Appeler ».
3. Infos : titre utile, adresse en grand une seule fois, horaires en tableau lisible.

Captures du relecteur : planches `P1.png` à `P5.png` et vues nommées dans `/tmp/claude-0/s/364272043325/scratchpad/r3/` (temporaire) ; captures du QA dans `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue3/`.
