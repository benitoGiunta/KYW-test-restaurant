# Revue raw-skills · L'Atelier de Bossimé · passe 1

Verdict : A_CORRIGER (0 F0, 5 F1, 9 F2, 6 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : les trois accents du logo deviennent un compteur de « moments » et une pente qui découpe les photos et les sections d'une ferme gastronomique en aubergine, lin et brique.

## Scores /10
- Design : 7. Système tenu (pente, accents, serif, 3 fonds), mais la collision d'accents dans le h1 et le paragraphe décentré de l'appel d'accueil se voient tout de suite (hero-1440, d-home).
- Usabilité : 7. Réserver, téléphone et horaires sont à un clic, 0 débordement à 360, 390, 768, 1024 et 1440 ; en-tête mobile collant de 95 px.
- Créativité : 7. Le compteur `//`, `///`, `///////` est propre au lieu ; le bandeau « quatre chiffres » est générique.
- Contenu : 7. Prix et horaires d'ouverture conformes à `donnees.json` ; un contresens, deux formulations fausses, une carte d'accès mal orientée.
- Technique : 8. LCP mobile de 1,1 s au plus, CLS 0, 0 erreur console ; un axe « serious » sur la carte mobile, photos agrandies, JSON-LD sans horaires.

## Contrôles passés
Build OK (QA, 5 pages). 0 erreur console et 0 requête en échec (10 cas page x largeur). Réservation Zenchef, Facebook et L'Avenir répondent 200. `noindex`, mention et un seul logo KYW sur les 5 pages. Aucune invention repérée dans les textes des 4 pages et la carte. 0 apostrophe droite, 0 tiret cadratin. Favicons et 4 images OG présents.
La violation de contraste « 404 » de `QA-revue1.md` porte sur une adresse inexistante servie par la 404 racine (`report.json` : `/__shoot-missing-page…`), pas sur le `404.html` du site : non retenue.

## Findings

### F1 (majeurs)
- **F1-1 · h1 d'accueil : les `///` heurtent la ligne du dessus.** `src/styles/global.css:63` (`.e-accent::before`, `top: -.2em`), `src/pages/index.astro:25`. Les trois traits se posent sur le « g » de « gastronomique » et touchent le pied du « La » : on lit un défaut d'affichage, pas un accent (le logo les met sur le « é »). Visible à 360, 390, 1024 et 1440 (`hero-1440`, `m-01-hero`). Correction : accent sur le « é » de « Bossimé » ou du mot porteur avec un interligne réservé, ou retrait de `.e-accent` du h1 (le surtitre porte déjà `///`).
- **F1-2 · h1 d'accueil à cheval sur la photo.** `src/styles/global.css:108-121`. Le titre recouvre la façade de 256 px à 1024, 285 px à 1280, 246 px à 1440 (mesure `Range.getClientRects` contre la boîte de l'image) ; à 1024, « nomique » traverse la baie éclairée, le point le plus clair de la photo, que seul un `text-shadow` rattrape. 0 px à 768 et 1920. Correction : réduire le h1 ou décaler la photo d'une colonne entre 900 et 1600 px pour que le titre reste sur l'aplat.
- **F1-3 · Appel final d'accueil : paragraphe décentré de 216 px.** `src/styles/global.css:157` avec `p { max-width: 62ch }` (l. 34). À 1440, centre du h2 et du bouton = 720 px, centre du paragraphe = 504 px (planche `d-home`). Correction : `.appel p { margin-inline: auto }`.
- **F1-4 · Contresens « Le livret se choisit à table ».** `src/pages/index.astro:50`. On ne choisit pas le livret : on compose son menu sur le livret remis à table. Correction : « Composez votre menu sur le livret remis à table, ou laissez la cuisine décider. »
- **F1-5 · axe « serious » sur la carte mobile : `scrollable-region-focusable`.** `src/pages/carte/index.astro:74` (`ul.assiettes__bande`, `global.css:204`). La bande d'assiettes défile horizontalement et n'est pas atteignable au clavier à 390 px ; le QA n'a mesuré axe qu'en bureau. Correction : `tabindex="0"` et `aria-label` sur un conteneur de la liste, avec focus visible.

### F2 (mineurs)
- **F2-1 · « Deux services, six jours sur sept » est faux pour le samedi** (soir seul, comme le montre le tableau juste à côté). `src/pages/infos/index.astro:25`. Correction : « Midi et soir en semaine, le samedi soir ».
- **F2-2 · Plan d'accès mal orienté.** `src/pages/infos/index.astro:61-69` : Bossimé est dessiné au nord-est de Namur (120,262 vers 470,130). La géo du dossier (50,4548 ; 4,9318) place la ferme à l'est, légèrement au sud. Correction : point d'arrivée à la hauteur de Namur ou un peu plus bas.
- **F2-3 · Services des menus contradictoires.** `src/pages/index.astro:91` dit « menus du lundi au samedi soir » ; la carte dit « Le soir du lundi au samedi, et à midi » (dossier : soir et midi). Correction : « Lunch du lundi au vendredi midi ; menus à midi en semaine et le soir du lundi au samedi. »
- **F2-4 · Photos agrandies.** Pixels du fichier servi contre la surface affichée (`object-fit: cover`) : `14-ferme-batiment` x1,58 à 1440 DPR 1 (x1,74 en DPR 2), `20-plat-concombre` x1,77 (x2,21 en DPR 2, x2,05 à 390 DPR 3), `17-plateau-plats` x1,45, `16-dessert-chocolat` x2,15 à 390 DPR 3. Cause : `sizes` calculé sur la largeur seule alors que des bandeaux 2,5:1 sont recadrés en 4:5, 4:3 ou 1:1 (`Photo.astro`, appels `carte/index.astro:76`, `index.astro:78`). Correction : `sizes` proportionnel à la hauteur de la boîte x ratio de la source, ou recadrage à l'import (`fit="cover"`, largeur et hauteur).
- **F2-5 · JSON-LD `Restaurant` sans horaires.** `src/layouts/Base.astro:32-36` : 0 occurrence d'`openingHours`, alors que le prompt § C l'exige. Correction : `openingHoursSpecification` avec les plages de `donnees.json`, ou au minimum les ouvertures si la fin reste douteuse.
- **F2-6 · Infos pratiques du dossier absentes de « Venir ».** Aucune trace de l'accès réduit (escalier de 5 marches jusqu'aux travaux de 2027), des groupes (60 assis, 120 debout) ni des chiens acceptés. L'accès réduit surtout change la décision de venir. Correction : un bloc court « Bon à savoir ».
- **F2-7 · « Jeune chef de l'année Gault&Millau » sans attribution.** `src/data.js:64`, affiché sous le grand E : distinction du chef, datée de 2017 ou 2018 (à confirmer), qui se lit ici comme actuelle et attribuée à la maison. Correction : « Ludovic Vanackere, élu jeune chef de l'année par Gault&Millau ».
- **F2-8 · Bandeau « La ferme en quatre chiffres » générique.** `src/pages/la-ferme/index.astro:51` : quatre grands nombres en rangée, dont « 8 tables au tout début » qui répète mot pour mot le premier temps de l'histoire juste au-dessus. Correction : retirer le 8 et fondre les trois autres dans le texte ou dans une photo légendée.
- **F2-9 · En-tête mobile collant de 95 px** (11 % de 844 px, deux rangées), qui recouvre les titres au défilement (`m-03-scroll`, `m-05-scroll`). Correction : rangée de liens non collante, ou une seule rangée réduite après défilement.

### F3 (finitions)
- **F3-1** · axe « moderate » `landmark-no-duplicate-contentinfo` sur les 5 pages (pied du site `Pied.astro:8` + `kyw-footer`) ; sur la ferme, le `<footer>` du `blockquote` (`la-ferme/index.astro:79`) est aussi signalé. Correction : `div` pour le pied du site ou pour la signature de citation (`figcaption`).
- **F3-2** · « Emploi de qualité et talents » (`data.js:69`) est du jargon recopié. Proposition : « Des emplois de qualité, des talents accompagnés ».
- **F3-3** · « Il a grandi avec elle » (`la-ferme/index.astro:21`) est du remplissage ; « réunit aujourd'hui » repose sur un article de 2024, retirer « aujourd'hui ».
- **F3-4** · Citation d'accueil alignée à droite sur mobile : quatre lignes au drapeau gauche irrégulier, pénibles à lire (`m-home`).
- **F3-5** · Images OG : titre composé dans une serif de repli et non la police du site, mention du bas illisible en vignette (`dist/…/og/*.jpg`).
- **F3-6** · Le grand « E » capitale sans accent sous trois traits ne correspond pas au « é » final du logo, dont le texte parle (« le E de Bossimé »). Montrer le « é ».

## Ce qui est bien (à ne pas casser)
1. Le compteur d'accents par formule (`//` lunch, `///` à `///////` menus) avec prix réels : lisible, propre à la maison, identique sur l'accueil et la carte.
2. La page « Venir » : tableau jour par jour midi/soir, téléphone en très grand, adresse en h1.
3. La fenêtre en parallélogramme et les bords obliques, appliqués avec constance, sans débordement à aucune largeur testée ; CLS 0.

## Hypothèses et limites
- `DESIGN.md` non lu. Pas de nouveau shoot complet : QA-revue1 réutilisée (accueil, carte) ; La ferme, Venir et `404.html` capturées par un script ciblé (1440 et 390) avec axe complet.
- LCP, CLS, clavier, survols et mouvement réduit repris de `QA-revue1.md`, non remesurés.
