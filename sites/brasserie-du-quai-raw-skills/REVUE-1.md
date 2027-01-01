# Revue raw-skills · La Brasserie du Quai · passe 1

Verdict : **A_CORRIGER** (F0 0, F1 4, F2 8, F3 6)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un casier de chêne sur fond bleu nuit, où chaque information et chaque famille de plats a sa niche, qu'on tire comme un tiroir.

## Scores /10

- **design** 7,5 : matière chêne et bleu nuit tenue sur les cinq pages, héros fort (`home/d-01-hero.png`) ; guillemets orphelins et rail de carte envahissant.
- **usabilité** 5,5 : la recherche échoue sur le terme qu'elle propose elle-même et les ancres de la carte atterrissent sous le rail.
- **créativité** 7 : l'idée du casier est portée jusqu'à la 404 (« Ce casier est vide ») et au plan des infos.
- **contenu** 7 : 65 lignes de carte sur 65 conformes à `donnees.json` (script) ; horaires d'été masqués hors page Infos, bon cadeau absent.
- **technique** 7 : 0 erreur console, 0 requête en échec, 0 lien interne mort, 0 débordement à 1440/768/390/320, CLS 0, LCP mobile 1,57 s (QA) ; JSON-LD d'horaires faux.

## Findings

### F1 majeur

**F1-1. La recherche « huîtres » ne trouve rien.** `src/scripts/carte.js` (filtre, `textes` construit sur `.plat` seul).
- Preuve (Playwright, 390 px) : `huîtres` et `huitre` rendent « Aucun plat ne correspond à « huîtres ». Essayez « sole » ou « huîtres ». ». Le champ propose aussi « huîtres » en exemple (`carte.astro:51`). `écailler` ne rend qu'1 plat alors que le banc en compte 16.
- Cause : le mot n'est que dans le titre de la famille, pas dans les noms de plats.
- Correction : ajouter le titre de la famille au texte indexé de chaque plat, puis vérifier `huîtres`, `huitre`, `écailler`, `plateau`.

**F1-2. Un clic dans l'index de la carte cache le casier demandé.** `src/styles/global.css:29`, `src/pages/carte.astro:104` et `:113`.
- Preuve (1440 x 900, clic sur « Banc d'écailler : plateaux ») : le rail collant occupe y = 72 à 225 px, le titre visé se pose à y = 186 px, donc dessous (`elementFromPoint` ne le touche pas). Le rail allume le casier voisin « produits de la mer », et la colonne de gauche reste vide sur toute la hauteur.
- Correction : `scroll-padding-top` égal à l'en-tête plus la hauteur réelle du rail (ou rail sur une seule ligne défilante à toutes les largeurs) ; un casier ouvert prend les deux colonnes (`grid-column: 1 / -1`).

**F1-3. Les horaires du JSON-LD sont faux.** `src/data.ts:34`, `src/layouts/Base.astro:28`.
- Preuve (`dist/.../index.html`) : `"opens":"12:00","closes":"21:30"` sur 7 jours. La coupure de 14 h 30 à 18 h disparaît : le site est annoncé ouvert à 16 h.
- Correction : deux `OpeningHoursSpecification` (12:00-14:30 et 18:00-fin de service de la saison), avec `validFrom` et `validThrough` pour les saisons ou, à défaut, les seuls créneaux prudents 12:00-14:30 et 18:00-21:30.

**F1-4. La saison est figée à la date du build.** `src/data.ts:29-31`.
- Preuve : `new Date().getMonth()` au build, `dist/` servi tel quel. L'accueil, la 404 et le pied de chaque page n'affichent que « 18 h à 21 h 30 », et Infos marque « En ce moment » sur novembre-avril. Dès le 1er mai, ces quatre affirmations seront fausses (été : 22 h).
- Correction : écrire les deux saisons dans le pied et le bloc de clôture ; poser « En ce moment » côté client (et rien sans JS).

### F2 mineur

**F2-1. Le rail mobile est transparent sur sa droite.** `src/pages/carte.astro:111`.
- Preuve : `brasserie-du-quai-item/m-03-scroll.png`, le prix « 24 € » et un filet pointillé s'impriment par-dessus la puce « Plats : viandes » ; en `m-04`, un chevron sur « Accompagnements et sauces ».
- Cause : le `mask-image` s'applique à tout `.index`, fond compris.
- Correction : masquer la seule liste `.index__rayon` et garder un fond opaque sur `.index`.

**F2-2. Guillemets « » coupés en fin de ligne.** `src/data.ts:43` (`ligne()`).
- Preuve : `home/d-05-scroll.png` (« « Royal / » (truffe »), `m-03-scroll.png` de la carte (« « maison / » »). Aucune espace insécable entre guillemets dans `dist/` (14 paires à espace sécable sur l'accueil et la carte).
- Correction : remplacer `« ` par `«\u00a0` et ` »` par `\u00a0»` dans les noms, les précisions et la citation.

**F2-3. « 9 lignes », « 1 ligne » : jargon de développeur.** `src/pages/carte.astro:59`.
- Preuve : `brasserie-du-quai-item/d-03-scroll.png`.
- Correction : « 9 plats », ou rien ; « 3 variétés » pour les huîtres.

**F2-4. La carte cache la spécialité et le rail mange l'écran.** `src/pages/carte.astro:56` et `:104`.
- Preuve : `d-03-scroll.png`, seules les entrées sont ouvertes (banc d'écailler, plateaux et suggestions fermés) ; le rail de deux rangées plus l'en-tête prennent 225 px sur 900 (25 %) et restent affichés sur le bloc « Une allergie » (`d-07-scroll.png`).
- Correction : ouvrir aussi les plateaux par défaut ; rail d'une rangée.

**F2-5. Le bon cadeau a disparu.**
- Preuve : le site actuel a une page « Bon cadeau » en ligne (`dossier.md`, `/cheque-cadeau/`) ; aucune occurrence de « cadeau » dans `src/`.
- Correction : un lien « Bon cadeau » vers `https://www.brasserieduquai.be/cheque-cadeau/` sur Infos et dans le pied.

**F2-6. Suggestions sans date, casse non normalisée.** `src/pages/carte.astro`, `src/data.ts:43`.
- Preuve : « Suggestions de saison, renouvelées chaque semaine. » avec des prix relevés le 01/01/2027, sans date ; « Foie Gras & Anguille Fumée », « Râble de Lièvre Arlequin », « Mignon de Biche » à côté d'une carte en casse française.
- Correction : ajouter « Relevé du 1er janvier 2027 » et passer ces noms en casse de phrase (noms propres exceptés).

**F2-7. Violation axe sérieuse sur mobile.** `src/pages/carte.astro:99`.
- Preuve : `scrollable-region-focusable` (serious) sur `.selection` à 390 et 320 px (le QA n'a lancé axe qu'à 1440).
- Correction : `tabindex="0"` et un nom accessible sur la liste défilante, ou empiler les trois vignettes.

**F2-8. Nom de la maison illisible dans l'en-tête mobile.** `src/layouts/Base.astro`.
- Preuve : `brasserie-du-quai-item/m-03-scroll.png`, seul le logo « BQ » est lisible, « Brasserie du Quai Namur » y mesure quelques pixels ; sur la carte, La maison et Infos, le nom n'apparaît en clair qu'au pied.
- Correction : afficher le nom en texte à côté du logo, comme à 1440 px.

### F3 finition

- **F3-1.** Liens téléphone et e-mail du pied à 21 px de haut (QA, accueil et carte) : viser 24 px au moins.
- **F3-2.** `landmark-no-duplicate-contentinfo` (moderate) sur les cinq pages (`footer.pied` plus le pied KYW) : passer le pied du site en `<div>` et vérifier que `region` ne se déclenche pas.
- **F3-3.** `<title>` de l'accueil à 82 caractères, meta description de La maison à 172 (`audit.mjs`).
- **F3-4.** Apostrophes droites et courbes mêlées (9 droites sur l'accueil, courbes dans les titres de La maison et Infos).
- **F3-5.** « Allergènes : le personnel à disposition. » est télégraphique : « Une allergie ? Notre personnel est à votre disposition. »
- **F3-6.** Plan des Infos (`src/pages/infos.astro:56-70`) : dessiné à la main, annoncé « stylisé » seulement dans le `<title>` du SVG ; textes à 8,7 px à 390 px. Ajouter une légende visible « Plan schématique » et grossir les libellés.

## Notes sur le QA

- La violation `color-contrast` de la « 404 » du QA vient de la 404 racine servie par `serve.mjs` : le vrai `404.html` du site n'en a pas.
- Les WARN « pas de sitemap » sont faux pour le sitemap (`sitemap-index.xml` est dans `dist/`).
- La Maison, Infos et le vrai 404 n'étaient pas capturés : vérifiés ici à 1440 et 390 px (captures dans le scratchpad), sans défaut bloquant.
- Build non relancé : `dist/` est postérieur à `src/` (aucun fichier source plus récent), le build du QA est tenu pour valide.
- Mention « Maquette KYW », logo KYW et `noindex` présents sur les pages lues.

## Ce qui est bien (à ne pas casser)

1. La direction « casiers » : chêne, bleu nuit, étiquettes laiton, cohérente du héros à la 404, avec les photos de la maison (bar, cave, terrasse).
2. Les données : prix et noms de la carte conformes, suggestions incluses, carte des fêtes terminée non présentée, aucune paraphrase d'avis ni donnée à confirmer affichée.
3. Le socle : carte en `<details>` lisible sans JS, filtre masqué sans JS, navigation basse sur mobile, réservation visible partout.
