# Revue raw-skills · Brasserie Le Bovesse · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 4 · F2 : 5 · F3 : 10)

Lecture en une ligne de l'idée du site : le garçon au plateau du logo, traduit en assiettes rondes posées à la main et en cartouches aux bords bombés sur une nappe crème (formée sur les captures ; seul `ETAT.md` lu avant, qui nomme la direction).

## Scores /10
- design 7 : identité tenue sur les 5 pages (assiettes cerclées d'ambre, virgules, cartouches noires) ; infos et bas d'accueil plus faibles (plan schématique, grands vides).
- usabilité 6,5 : carte complète et filtre qui marche ; au téléphone, « Infos & accès » est hors écran et les rubriques repliées ne se signalent pas comme dépliables.
- créativité 7 : le plateau donne une composition propre à ce restaurant, pas un gabarit à trois cartes.
- contenu 6,5 : 102 lignes de carte sans écart avec `donnees.json` ; deux affirmations non prouvées en méta, du jargon à l'écran, « à emporter » absent.
- technique 8 : 0 erreur console, 0 lien interne mort, axe 0 sauf un « serious » sur la carte mobile, CLS 0 à 0,01, LCP mobile 0,9 s (QA) ; débordement mobile sur deux pages.

## Mesures
Build OK et audit 0 FAIL (`QA-revue1.md`). Mesures propres sur `dist/` : 5 pages (dont `maison/`, `infos/`, `404.html`, absentes du QA) en 1440 et 390 px, plus largeurs 320 à 1920, filtre, ancre, clavier (8 Tab), reduced-motion (0 élément à opacité 0). `noindex`, mention et logo KYW présents partout ; réservation, téléphone, e-mail, réseaux conformes au dossier.
Faux positifs du QA, à ne pas corriger : contraste de la 404 (page brute de `serve.mjs`, le vrai `404.html` a 0 violation), robots/sitemap (`sitemap-index.xml` présent).

## Findings

### F1
- **F1-1 · Clients reconnaissables, ni recadrés ni floutés.** `src/pages/maison.astro:8-11`, `src/pages/infos.astro:7` (photos 01, 02, 04, 05, 09). Preuve : sur `maison/` à 1440, plusieurs clients de face au premier plan de la photo véranda (dont une dame âgée qui regarde l'objectif) et un fauteuil roulant identifiable. Le dossier (§ Photos) et `photos/index.json` demandent de « recadrer ou flouter » (`DESIGN.md:141` n'écarte que la 03). Correction : flouter les visages à la source (`src/assets/photos/`) ou recadrer sur l'arbre, la façade et les tables sans visage net, puis revoir chaque vue à 390 et 1440.
- **F1-2 · Navigation mobile coupée.** `src/styles/global.css:89`. Preuve : à 390 px la liste fait 493 px ; « Infos & accès » est à x = 354-473, seul « Inf » apparaît sous un fondu, y compris quand c'est la page courante (capture `infos/` mobile) ; à 320 px « Terrasse & véranda » est coupé aussi. Correction : faire tenir les 4 entrées (libellés courts « Terrasse », « Infos », paddings réduits) ou passer sur 2 × 2 ; à défaut, faire défiler jusqu'à l'entrée active.
- **F1-3 · T-invente : « cuisine en continu dès 9 h ».** `src/pages/index.astro:28` (meta description de l'accueil). Le dossier dit seulement « ouverte en continu » (`donnees.json` → `positionnement`) ; aucun horaire de cuisine n'est connu. Un client peut venir pour un repas chaud à 9 h. Correction : « ouverte en continu dès 9 h ».
- **F1-4 · T-faux : « cuisine préparée maison, viande belge ».** Meta description de `maison/` (`src/pages/maison.astro`). La carte affiche une « Entrecôte irlandaise » ; seul l'aloyau est Bleu Blanc Belge, et le « maison » n'est prouvé que pour 5 préparations. Correction : « bolognaise, boulettes et desserts préparés maison, aloyau Bleu Blanc Belge ».

### F2
- **F2-1 · Débordement horizontal au téléphone.** Contexte mobile tactile : accueil `scrollWidth` 401 pour 390 (369 pour 360, 326 pour 320) au chargement, sans défilement ; `infos/` 336 pour 320, permanent. Causes : entrée `plateau-pose` du héros (`src/styles/mouvement.css:23,59`, `translate: 4%` + rotation) et assiette avant révélation (`mouvement.css:30`) ; `.infos-tete__photo` (`global.css:244,265`). Correction : `overflow-x: clip` sur `.scene` et `.assiettes` (testé : 390/390, 360/360) et sur le bloc de tête d'`infos/`.
- **F2-2 · Rubriques repliées sans signe d'ouverture (mobile).** `carte/` à 390 : 11 `<details>` fermés, la seule marque est une pastille de compte (« 4 », « 16 »), ni chevron ni « + ». Un convive peut croire qu'il n'y a pas de prix. Correction : ajouter un chevron ou un « + » qui pivote à l'ouverture.
- **F2-3 · Axe « serious » `scrollable-region-focusable` sur `.service` (carte, 390 px).** `src/pages/carte.astro:32-36`, `global.css:193` ; la troisième légende est coupée (« Assiette … fr »). Correction : `tabindex="0"` + `aria-label` sur la zone, ou grille 2 × 2.
- **F2-4 · Texte d'atelier ou bancal à l'écran.** `carte.astro:28` : « 12 rubriques · 102 lignes » (un client ne compte pas des lignes) → retirer ou « 12 rubriques ». `index.astro:78` : « cent couverts, ouverts en continu dès le matin » → « cent couverts au total. La brasserie est ouverte en continu dès le matin ».
- **F2-5 · « À emporter » absent.** Le site actuel du client a une section « À emporter » (dossier § Offre) ; aucune des 5 pages n'en parle. Correction : une ligne sur `infos/` (« Plats à emporter : renseignements au 081 30 76 65 »), sans inventer de modalités.

### F3
- **F3-1** `index.astro:77` : « Sur l'enseigne, un garçon lève son plateau. En terrasse, le geste est le même. » explique le concept au lieu de parler de la terrasse.
- **F3-2** « Suggestion du mois » (gibier de décembre 2026) affichée sans date en janvier : à faire confirmer ou dater.
- **F3-3** `global.css:92` : `--entete: 7rem` (112 px) pour un en-tête mesuré à 124 px, l'index collant des rubriques passe de 12 px dessous (390, 360, 768).
- **F3-4** Accueil à 320 px : l'assiette du héros mord sur « dès 9 h » (`global.css:106`, marge haute -1,5rem).
- **F3-5** `infos/` : le grand numéro déborde la grille à droite (environ 30 px de marge contre 72 px ailleurs à 1440).
- **F3-6** `infos/` : plan dessiné avec une route courbe et un « 4F » placé arbitrairement (numéro non localisé, dossier § Pratique) ; le simplifier pour qu'il ne passe pas pour un plan.
- **F3-7** `carte/` : pastilles de compte orange qui ressemblent à des notifications.
- **F3-8** `maison/` : sur-titre au-dessus de presque chaque titre (« L'esprit du lieu », « La véranda », « La terrasse », « La salle »).
- **F3-9** En-tête : le logo apparaît en rectangle noir pur sur un fond brun foncé ; détourer le logo.
- **F3-10** JSON-LD sans `image` ; `geo` du milieu de rue publié comme position exacte (à retirer tant que non confirmé).

## Ce qui est bien (à ne pas casser)
1. Carte : 102 plats et prix identiques à `donnees.json` (script, 0 écart) ; filtre insensible aux accents et à « œ », message quand rien n'est trouvé, ancre qui ouvre la rubrique.
2. Direction visuelle cohérente, photos de plats en assiettes rondes, héros lisible en 1440 comme en 390.
3. Socle propre : horaires clairs et en JSON-LD, focus ambre de 3 px visible, lien d'évitement en premier, reduced-motion complet, 404 dessinée.

## Hypothèses
- Absence du menu de Noël jugée normale (build du 01/01/2027, affichage prévu en décembre seulement).
- Morph entre pages non jugé en mouvement : une image intermédiaire montre la cartouche en fantôme débordant sur la carte (`d-90-transition-a`), à revoir dans un vrai navigateur.
