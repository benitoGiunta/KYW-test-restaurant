# Revue raw-skills · La Brasserie du Quai · passe 2

Verdict : **PUBLIABLE** (F0 0, F1 0, F2 2, F3 7). Les 2 F2 viennent de la révision 1 et se corrigent en quelques lignes : à traiter si une correction suit.

Lecture en une ligne de l'idée du site : un casier de chêne sur fond bleu nuit, où chaque information et chaque famille de plats a sa niche.

## Scores /10

- **design** 7,5 : matière chêne et bleu nuit tenue ; une case vide dans la grille de la carte sur ordinateur (F2-1).
- **usabilité** 7,5 : recherche et index de la carte réparés (11 ancres sur 11 visibles à 1440, 768 et 390) ; un casier de droite saute à l'ouverture (F2-1).
- **créativité** 7 : idée du casier portée jusqu'à la 404.
- **contenu** 7,5 : saisons, bon cadeau et date des suggestions présents ; « de » manquant dans la phrase d'horaires (F2-2).
- **technique** 8 : 0 erreur console, 0 requête en échec, 20 liens internes et 0 mort, 0 débordement (5 pages à 1440/768/390/360/320), CLS 0, LCP mobile 1,48 s (QA).

## Corrections annoncées par REVISION-1.md : 12 sur 12 constatées

| id | constat | preuve (Playwright sur dist, ou QA-revue2) |
|---|---|---|
| F1-1 | tenu | huîtres 3, huitre 3, écailler 16, plateau 6, les deux apostrophes ; casiers ouverts restaurés après effacement |
| F1-2 | tenu, avec régression F2-1 | titre à y = 186 sous un rail 72-136, `elementFromPoint` touche le titre, puce courante juste |
| F1-3 | tenu | JSON-LD 12:00-14:30 et 18:00-21:30 |
| F1-4 | tenu, avec régression F2-2 | « En ce moment » sur nov.-avril au 15/01, sur mai-oct. au 15/06 (bureau et 390, mouvement réduit compris) |
| F2-1 | tenu | rail opaque (`rail-390-*.png`) |
| F2-2 | tenu | 0 espace sécable dans les guillemets des 5 pages |
| F2-3 | tenu | « plats » / « variétés » |
| F2-4 | tenu | plateaux ouverts, rail d'une rangée |
| F2-5 | tenu | lien Bon cadeau dans le pied et sur Infos (URL externe non appelée) |
| F2-6 | tenu | « Relevé du 1er janvier 2027 », casse de phrase, noms propres gardés |
| F2-7 | tenu | plus de `scrollable-region-focusable` à 390 et 320 ; focus visible (3 px) |
| F2-8 | tenu | nom 120x31 à 390 et 360 ; masqué visuellement à 320, comme annoncé |

## Findings

### F2 mineur

**F2-1. Carte sur ordinateur : un casier de la colonne de droite saute à l'ouverture et laisse des cases vides.** `src/pages/carte.astro:130-135` (`.famille[open] { grid-column: 1 / -1 }`).
- Preuve (1440 x 900) : clic sur « Plats : viandes », son titre passe de x = 756, y = 499 à x = 58, y = 592, loin du curseur ; la case à droite de « Plats : poissons » reste vide. Dès l'arrivée, la case à droite de « Banc d'écailler : produits de la mer » est vide (`brasserie-du-quai-item/d-05-scroll.png`).
- Correction : une seule colonne de casiers à toutes les largeurs (`.familles__grille { grid-template-columns: 1fr }`), les lignes de plats restant sur 2 colonnes au-dessus de 860 px. Éviter `grid-auto-flow: dense`, qui désordonne le focus.

**F2-2. Faute dans la phrase d'horaires, sur toutes les pages.** `src/data.ts:29`.
- Preuve : « De novembre à avril : 12 h à 14 h 30 et de 18 h à 21 h 30. De mai à octobre : 12 h à 14 h 30 et de 18 h à 22 h. » (accueil, pied, 404) : le « de » manque devant « 12 h ». La page Infos, elle, est correcte.
- Correction : `${s.label} : de ${s.services}`.

### F3 finition

- **F3-1.** (passe 1, ouvert) Liens du pied à 21 px de haut, sur les 5 pages à toutes les largeurs : viser 24 px.
- **F3-2.** (passe 1, ouvert) axe `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages.
- **F3-3.** (passe 1, ouvert) Titre de l'accueil à 82 caractères, meta description de La maison à 172.
- **F3-4.** (passe 1, ouvert) Apostrophes droites et courbes mêlées (14 droites et 2 courbes sur la carte).
- **F3-5.** (passe 1, ouvert) « Allergènes : le personnel à disposition. » télégraphique.
- **F3-6.** (passe 1, ouvert) Plan des Infos sans légende visible « Plan schématique ».
- **F3-7.** (nouveau) Rail de la carte à 1440 : 2285 px de contenu, les 4 dernières familles sont hors écran et la molette verticale ne le fait pas défiler (reste la barre fine, le clavier ou le défilement horizontal). Correction : deux boutons de défilement ou la molette convertie sur le rail.

## Notes

- La violation `color-contrast` de la « 404 » du QA vient de la 404 racine de `serve.mjs` ; le `404.html` du site ne l'a pas.
- Le bloc d'horaires vide d'une capture pleine page sans défilement est la révélation au défilement : après molette, les trois cases sont visibles.
- Mention « Maquette KYW », `noindex` et un seul `h1` sur les 5 pages. `dist/` postérieur à `src/`.

## Ce qui est bien (à ne pas casser)

1. La recherche de la carte, qui trouve maintenant par famille et rétablit les casiers ouverts.
2. Les horaires par saison avec « En ce moment » calculé à la visite.
3. La direction « casiers », cohérente du héros à la 404.
