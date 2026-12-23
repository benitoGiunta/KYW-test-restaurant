# Jury final — gabarits/avocats-d15 (direction d15 « Nom en mémos »)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : pas d'outil Agent dans cette session, donc pas de
critique neuf. Notation sur preuves seulement (captures, mesures, DOM construit pour viser les sélecteurs) ; ni code
source, ni DESIGN.md. Le 23/12/2026, après la révision de collection (`REVISION-collection.md`).

Preuves : `.shots-avocats-d15-final/` (agent captures : accueil, Questions, 404 racine ; résumé `QA-final.md`) ;
compléments du jury dans `/tmp/claude-0/s/467410499116/scratchpad/jury-d15-final/` (`hero-1920/1440/1280/1200/1024.png`,
journaux `.logs/jury-d15-final-mesure.log` et `.logs/jury-d15-final-vides.log`) ; planche étalon
`gabarits/avocats-d15/etalon-final.png` ; vignettes 320 px `gabarits/avocats-d15/jury-final-vignettes320.png`
(1920, 1440, 1200, 1024). Serveur sur le port 4529, arrêté (PID noté, `kill`).

**L'idée, telle que lue :** le nom HEGER, en une rangée de cinq lettres faites de pavés noirs, chacun portant une vraie
question du cabinet ; la page se déplie en mosaïque de questions qui s'ouvrent sur place.

**Note stricte du critique : 7,5** (0,4 × 7,5 Design + 0,3 × 7,5 Usabilité + 0,2 × 7,5 Créativité + 0,1 × 7,5 Contenu)
**Estimation jury : environ 8,6** (note stricte + 1,1, `calibration.md`)
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero`, `hero-1920`, `apercu.png` : HEGER en une rangée de 5 lettres sur toute la largeur (x = 33 à 1408 à 1440), cases hors lettres en tuile grise, titres lisibles dans chaque pavé ; à 320 px les lettres se lisent (`jury-final-vignettes320.png`), net progrès sur HEG / ER. Retient sous 8 : G et R dessinés sur 3 × 5 restent plus lents à lire que des lettres pleines ; 2 pavés noirs vides dans le R à 1200 et 1366 px (`hero-1200` : pavés 1101,270 et 1030,350), alors que l'accroche dit « Chaque pavé du nom est une question » ; mosaïque à 4 colonnes égales sur 6 000 à 11 500 px (`home/d-02` à `d-07`, `m-02` à `m-06`) ; sections hors système relevées au jury 3, non touchées par la révision. |
| Usabilité (30 %) | 7,5 | Nav 5 entrées + « Rendez-vous » jaune sur chaque page bureau, barre « Rendez-vous / Appeler » au téléphone (`m-*`) ; filtres de Questions (`gabarits-item/d-01-hero`) ; 1 h1 par page sur 10 pages (mesure). Pertes : transition de page avec une frame entièrement noire (`home/d-90-transition-b`) ; LCP mobile accueil 3 028 ms (img) ; FPS mobile 54 ; « Prendre rendez-vous » de la bande basse sans survol (`hover.noHoverChange` h-07). |
| Créativité (20 %) | 7,5 | Le nom du cabinet fait de ses propres questions, même brique en glyphe de page (« ? » de Questions, `gabarits-item/d-01-hero`) et en 404. La rangée unique rend la signature visible en galerie. Non prouvé par les images fixes : le détachement vers la mosaïque (`d-00-firstpaint` montre seulement un état intermédiaire). Transition de page en rideau noir générique. |
| Contenu (10 %) | 7,5 | Titres réels des mémos, honoraires détaillés, formulaire qualifiant, mentions déontologiques (jury 3, pages non modifiées). Audit : phrases répétées sur /avocats/ (biographies Colot / Pierard) et /matieres/circulation/. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 8 | Un h1 sur chacune des 10 pages mesurées, 404 du gabarit dédiée ; robots/sitemap absents à la racine servie seulement (WARN audit). |
| Animations / transitions | 7 | Survols en aplat jaune ; frame noire pleine en transition ; h-07 sans survol ; 60 img/s bureau. |
| Accessibilité | 8 | 0 violation axe sur l'accueil et Questions ; premier arrêt « Aller au contenu » (`keyboard.stops[0]`) ; focus visibles ; la violation de contraste de QA est sur la 404 racine du dépôt (`.kyw-footer__note`, hors gabarit). 4 contrastes « à vérifier » sur Questions. |
| WPO | 7 | CLS ≤ 0,011 ; LCP mobile 3 028 ms sur l'accueil (1 028 ms sur Questions). |
| Responsive | 8 | 0 élément de `main`, `header`, `footer` hors écran à 360 et 390 sur 10 pages (leçon `overflow-x: clip`), `scrollWidth` = largeur ; cibles tactiles 0 trop petite sur le gabarit ; hero mobile recomposé. |
| Balisage / métadonnées | 8 | Audit 0 FAIL ; noindex et « Maquette KYW, certaines données sont illustratives » sur les 10 pages mesurées ; pied KYW partout. |

## Corrections demandées par la revue de collection (d15), vérifiées une par une

1. **F2 · design — HEGER sur une rangée dès 1200 px** : **fait.** Lettres à un seul `y` à 1920 (191), 1440 (192),
   1280 (133), 1200 (189) ; deux rangs à 1024 (104 / 393), comme prévu. Nom de 1 375 px de large à 1440 (bord à bord
   des gouttières). Réserve : à 1200 et 1366 px, 2 pavés noirs du R sont vides (36 pavés dont 2 vides ; 0 vide à 1280,
   1440, 1536, 1920) ; également 2 vides à 1024 (mise en page HEG / ER).
2. **F2 · design — cases hors lettres en tuile `#DCDCD6`** : **fait.** 21 cases `.creux`, fond `rgb(220, 220, 214)`,
   opacité 1 après chargement, à toutes les largeurs ≥ 1024.
3. **Vérification en vignette 320 px** (`p-desktop.jpg` refait demandé) : la planche de la revue n'est pas refaite
   (hors gabarit) ; vignettes faites ici (`jury-final-vignettes320.png`) : HEGER se lit en une rangée à 1920, 1440 et
   1200. `apercu.png` régénéré (05:10, après la révision) et conforme (une rangée, cases grises).
4. **Défaut commun 2 (« Finacier »)** : **fait.** 0 fichier dans `dist/gabarits/avocats-d15` (seulement dans les pages
   brutes du client sous `data/portfolio-avocats/client/`, qui sont des sources).
5. **Défaut commun 1 (« 30 ans / 90 années »)** : d15 non visé ; 0 fichier dans `dist/gabarits/avocats-d15`.

## Lecture étalon (dnco, `desktop-haut`) : `proche`

Planche `gabarits/avocats-d15/etalon-final.png` (hero 1440 à gauche, dnco à droite). Les deux posent un nom qui tient
toute la largeur et commande la page ; la construction d15 est aussi nette (grille régulière, gouttières égales, texte
réel lisible de près). La rangée unique comble l'écart relevé au jury 3 (tiers droit vide, HEG / ER). Reste un cran en
dessous en évidence typographique : dnco a des lettres pleines lisibles d'un coup ; ici G et R en 3 × 5, texturés par le
texte des pavés, demandent une demi-seconde. La bande vide de ~130 px entre l'en-tête et le nom n'a pas d'équivalent chez
dnco, où le nom touche presque la nav.

## Lecture métier

- **Parcours principal en 3 s et à 1 clic** : oui. « Rendez-vous » présent sur les 10 pages mesurées (3 à 44 liens
  par page), bouton jaune de l'en-tête bureau, barre collante au téléphone, lien tel:. Le V5 (parcourir les mémos puis
  contacter) passe par la mosaïque, chaque réponse ouverte porte « Rendez-vous ».
- **Contenus obligatoires** : matières, avocats, honoraires, premier rendez-vous, contact et accès, mentions
  déontologiques présents (jury 3 ; pages non touchées par la révision). Manque mineur : délai de réponse non annoncé.
- **Données d'exemple marquées** : oui (étiquettes « exemple », « à confirmer avec le cabinet », formulaire de
  démonstration ; mention « certaines données sont illustratives » sur toutes les pages). Rien d'inventé non marqué relevé.

## Corrections, les plus rentables d'abord

1. **F2 · design** — Pavés noirs vides dans le R à 1200 × 800 et 1366 × 768 (largeur de portable courante) :
   2 pavés sur 36 sans titre, contre l'accroche « Chaque pavé du nom est une question ». Garantir un titre par pavé plein
   à toutes les largeurs ≥ 1024 (titres plus courts réservés aux petits modules, ou corps 11 px sous 1 400 px).
2. **F2 · usabilite** — Transition de page avec frame entièrement noire (`home/d-90-transition-b`) : la ramener sous
   600 ms sans plage noire pleine, idéalement en pavés plutôt qu'en aplat (reconduit du jury 3).
3. **F2 · technique** — LCP mobile accueil 3 028 ms (img) : srcset 390/640 et `fetchpriority="high"`, ou image hors du
   premier écran mobile (reconduit).
4. **F2 · design** — Mosaïque monotone (4 colonnes égales, hauteurs uniformes) : varier les portées et écourter la
   mosaïque de l'accueil (reconduit).
5. **F2 · usabilite** — « Prendre rendez-vous » de la bande basse sans survol (`noHoverChange` h-07) : inversion jaune /
   noir des autres CTA (reconduit).
6. **F3 · design** — Bande vide de ~130 px entre l'en-tête et le nom à 1440 et 1920 (`hero-1440`, `hero-1920`) :
   remonter le nom pour rapprocher la lecture de l'étalon et faire entrer l'accroche plus haut.
7. **F3 · design / contenu** — Points F3 du jury 3 non traités (tuile référent de Famille, sections « Services » hors
   système, glyphe M de Mentions, biographies Colot / Pierard, 4 contrastes à vérifier sur Questions).

## Mesuré

LCP mobile : accueil 3 028 ms, Questions 1 028 ms ; CLS ≤ 0,011 ; pas de préchargeur ; FPS mobile 54 / 60, bureau 60 ;
0 violation axe sur l'accueil et Questions (1 serious sur la 404 racine du dépôt, hors gabarit) ; aucun élément hors
écran à 360 et 390 sur 10 pages ; `noHoverChange` : h-07 « Prendre rendez-vous » ; audit : 0 FAIL, 7 WARN (phrases
répétées, robots et sitemap absents à la racine servie). Hero : 1 rangée de 1200 à 1920, 21 cases grises ; pavés vides
2 / 36 à 1200 et 1366, 0 à 1280, 1440, 1536, 1920.

Non noté : ce que des images fixes ne montrent pas (sensation du détachement des pavés vers la mosaïque).

## Verdict : **ACCEPTE**

Estimation jury environ 8,6 ≥ seuil 8 ; étalon `proche` ; 0 F0, 0 F1 (5 F2, 2 F3). Les corrections de la revue de
collection pour d15 sont faites et vérifiées ; la réserve des pavés vides à 1200 et 1366 px est un F2 laissé à la
correction.
