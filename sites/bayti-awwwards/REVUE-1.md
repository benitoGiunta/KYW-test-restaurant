# Revue awwwards · Bayti · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une rue de Namur parcourue comme un fil fixe, du n° 6 (comptoir, le jour, fond clair) au n° 15 (restaurant, le soir, fond noir), le fond changeant de ton au défilement ; sobre, typographique (serif + italique), photos de mezzés bien cadrées.

Scores /10 (technique et contenu mesurés ; design, créativité par captures)
- Design 7,5 : palette vert carreau / sauge / noir cohérente, grand « Bayti » et photos fortes (`home/planche.png`) ; plombé par F1-1 (page Histoire illisible en haut) et le fil qui barre le texte (F1-2).
- Usabilité 6 : navigation claire, menu et clavier sans piège (QA : focus invisible 0, piège non) ; cibles tactiles de 18 à 23 px (F2-2) et fil fixe qui recouvre le texte lu.
- Créativité 8 : concept « longer la rue » tenu sur 5 pages, 404 « Cette porte n'existe pas », transition à la main ; pas de loader ni GL (choix annoncé).
- Contenu 6,5 : faits et prix conformes (34 plats du comptoir et 8 services : 0 écart de prix, 0 nom manquant ; 0 invention chiffrée) ; mais un fait faux sur la 404, un « e-mail » de réservation déduit et trois phrases de remplissage sur Histoire.
- Technique 6 : build OK, 0 erreur console, 0 lien interne mort (15 liens testés), 0 débordement (1440 et 390, 5 pages), LCP mobile 2,04 s et CLS 0,02 (QA) ; mais axe `aria-prohibited-attr` serious sur les 5 pages (le QA ne le voit pas) et contraste de l'Histoire.

Preuves : QA-revue1.md et planches (accueil, carte, 404 brute) ; captures et mesures maison de cette passe (scratchpad `bayti-rev1-*`) pour Histoire, Réservation, 404.html réelle, bandes de photos, fil fixe, reduced-motion (accueil : 0 texte caché). Le QA n'avait capturé ni Histoire ni Réservation ni la vraie 404.html ; axe n'y était lancé qu'à 1440 px et sans les règles `aria-prohibited-attr`.

## Findings (par gravité)

### F0 (bloquant)
Aucun.

### F1 (majeur)
- **F1-1 · Histoire : titre, navigation et baseline illisibles en haut de page.** `src/pages/histoire.astro` : la première section est `tone-carreau` (texte crème `#f0e8d6`) mais `#fond` reste sur le ton jour (`rgb(224,231,223)`) : contraste 1,01:1 sur « Bayti, le foyer. », « Deux mondes, une table. », le logo et les liens de l'en-tête. Mesuré en chargement direct (1 s, 4 s, 8 s, après molette) et après clic depuis l'accueil : l'état ne se corrige pas. Preuve : `getComputedStyle(#fond)` = `rgb(224,231,223)` pour `h1` = `rgb(240,232,214)` ; capture `bayti-rev1-p-histoire-1440-a.png` et `...-390-a.png` (titre quasi invisible) ; axe `color-contrast` serious ×35 (1440) et ×34 (390). Correction : à l'arrivée sur Histoire, initialiser `#fond` sur le ton de la première section (le pilote `rue.ts` pose `fondDe(sections[0])` : vérifier que `sections[0]` n'est pas une section `tone-jour` en dessous, ou que l'ordre des sections de la page ne contredit pas le titre) ; ou passer la section titre en `tone-jour` (texte sombre). Le même défaut peut toucher d'autres pages : relire axe `color-contrast` à l'arrêt sur chaque page après correction.
- **F1-2 · Le fil fixe barre le texte.** `#fil` (14 px, `position: fixed`, bas de fenêtre) passe au travers des lignes de texte : « fermenté aux épices » (carte et accueil, 1440, `bayti-rev1-filplanche.png` rangée 4), « & fruits secs » (390), dernière ligne du paragraphe d'Histoire (« le n° 15 pour le dîner… », « chez vous. » ; `bayti-rev1-p-histoire-1440-a.png`, planche C), « Mardi à samedi / Comptoir » sur la 404 mobile. Le texte est rayé par le trait et le passant. Correction : réserver une marge basse sous le contenu défilant (padding-bottom du `main` ≥ hauteur du fil + 16 px) et un fond opaque ou un masque derrière le fil ; ou ranger le fil dans l'en-tête sur mobile.

### F2 (mineur)
- **F2-1 · `aria-prohibited-attr` serious sur les 5 pages** (axe complet maison) : `.hero__baseline` (accueil, ×2) et `.pied__titre` (pied, toutes pages) : SplitText pose un `aria-label` sur un `<p>`/`<div>` sans rôle. Correction : option `aria: "none"` ou `aria-hidden` sur les lettres avec le texte lisible dans un `sr-only`, retirer l'`aria-label` des `<p>`.
- **F2-2 · Cibles tactiles sous 24 px** (axe QA : 8 à 16 par page ; mesure maison) : « Carte » 35×18, « Histoire » 49×18, « Réservation » 76×18 (pied), « Plan » 28×18, « Voir sur le plan » 119×23, « Réserver en ligne » 141×23, tél., e-mail, Instagram, Facebook 23 px à 1440 et 20 px à 390. Correction : `min-height: 24px` (idéalement 44 px au tactile) avec padding ou `display: inline-block`.
- **F2-3 · Fait faux sur la 404** : « Rue du Pont, il n'y a que deux numéros : le 6 et le 15 » (`src/pages/404.astro`). La Rue du Pont de Namur a d'autres numéros (le dossier ne dit que deux adresses de Bayti). Correction : « Chez Bayti, deux portes : le 6 et le 15. ».
- **F2-4 · Procédure déduite (T-invente)** : méta description de Réservation « Réservation en ligne, téléphone ou e-mail » ; le dossier donne Barestho et le 0492 07 25 76 seulement (« on réserve en ligne ou au 0492 07 25 76 »). Retirer « ou e-mail » ; la ligne « Un événement à organiser ? … sur mesure : info@bayti.be » reste acceptable (contact du dossier), mais le bouton « Écrire à Bayti » de l'accueil doit rester un simple contact, pas une promesse de devis.
- **F2-5 · Remplissage sur Histoire** : « Le nom dit tout », « un geste européen qui la revisite sans la trahir », « on y partage, on y goûte, on y revient comme chez soi » (`src/data/site.ts` `histoire`, `histoire.astro`) : formules sans source (le dossier : « cuisine de l'enfance des fondateurs, touche personnelle ») et génériques. Garder la citation « la cuisine de notre enfance » et la touche personnelle ; supprimer le reste.
- **F2-6 · JSON-LD** : un seul `Restaurant` à l'adresse du n° 15 qui porte à la fois les horaires du comptoir (11:00-19:00) et du restaurant (18:00-21:00) : le comptoir est au n° 6. Correction : deux entités `Restaurant` (ou `department`) chacune avec son adresse et ses horaires.
- **F2-7 · Horaires non marqués** : « mardi à samedi, 18 h à 21 h / 11 h à 19 h ; dimanche et lundi fermés » est « déduit, à confirmer » dans le dossier ; la page ne le dit qu'à travers la mention générale du pied. Ajouter « horaires à confirmer » (ou marquer illustratif) à côté du bloc Horaires du pied.
- **F2-8 · Poids** : images de plus de 300 Ko dans `dist/_astro` (`mezzes-pelouse…webp` 544 Ko, `brochettes…webp` 454 Ko, `rouleaux…jpg` 433 Ko, `hero-mezzes…webp` 353 Ko, `kebbeh-mains…jpg` 368 Ko, `coffret…jpg` 433 Ko). LCP reste correct (2,04 s) mais viser ≤ 250 Ko par variante servie (qualité 70 webp/avif, largeurs adaptées).

### F3 (finition)
- **F3-1 · Bande de photos du comptoir irrégulière** (`.strip`, accueil) : 1re photo 336×470, les trois suivantes 336×240, légendes alignées en bas : trous d'environ 230 px sous les petites photos (`bayti-rev1-strip-1440.png`). Harmoniser les hauteurs ou aligner les légendes sous chaque photo.
- **F3-2 · `heading-order`** (moderate, 404) : `h3` du pied sans `h2` précédent sur les pages sans `h2`. Passer les titres du pied en `h2` ou `p`.
- **F3-3 · Réservation répète adresses et horaires** (bloc de la page + pied, `audit.mjs` WARN confirmé) ; garder une seule des deux copies sur cette page ou rendre le pied plus court.
- **F3-4 · Méta description d'Histoire et de l'accueil** : « la cuisine de l'enfance du Moyen-Orient » est incorrecte (l'enfance est celle des fondateurs). Reformuler : « la cuisine de l'enfance, revisitée d'une touche européenne ».

Faux positifs écartés : « 83 `color-contrast` » d'axe sur l'accueil (le héros est lisible à l'écran, `#fond` = `rgb(22,66,64)` au repos ; le résultat apparaît quand axe fait défiler les nœuds et déclenche le scrub) ; WARN robots/sitemap du QA (présents dans `dist`, `noindex` conforme au prompt § 3.3) ; « lien d'évitement en premier : non » (présent : « Aller au contenu »). Le contraste du fil en mode différence sur le ton sauge intermédiaire est à revoir en même temps que F1-2 (libellés « Bayti Le Comptoir 11 h à 19 h » presque invisibles à `f≈0,1`).

## Ce qui est bien (à ne pas casser à la révision)
1. Le concept « Rue du Pont » (n° 6 le jour / n° 15 le soir) est cohérent de l'accueil à la 404 : un site qui parle de CE restaurant, titres et micro-textes à l'avenant.
2. Les données : 8 services, prix de 34 plats, 45 € et 28 €, adresses, téléphone, e-mail, Barestho, réseaux, mention « Maquette KYW », logo KYW unique, `noindex` sur les 5 pages, `lang="fr"`, un `h1` par page, alts descriptifs, aucun tiret cadratin ni tutoiement.
3. La performance de base : LCP mobile 2,04 s, CLS 0,02, 60 fps, 0 débordement à 390 et 1440, reduced-motion sans texte caché (0 nœud masqué).
