# Jury, passe 3 : entreprise-generale-d09-agrandir-a-la-main

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : l'outil Agent n'est pas disponible dans cette
session, le critique n'a donc pas pu être un sous-agent neuf. Le jury n'a ni construit ni lu le code du site, mais il a
lu le pitch de la direction : la note n'est pas aveugle au sens strict. Les notes de catégorie ont été posées à partir
des preuves seules, avant de lire JURY-2. Couverture : 6 pages sur 6, le 22/12/2026.

Preuves :
- `QA-jury3.md` et `.shots-entreprise-generale-d09-agrandir-a-la-main-jury3/` (home, gabarits-item = `/agrandissements/`,
  404 brute de serve.mjs) ;
- captures du jury dans `.shots-entreprise-generale-d09-agrandir-a-la-main-jury3/extra/` (serveur port 4517, PID tué) :
  `devis|entreprise|realisations|404-{d,m}-full.png` (pleines pages bureau 1440 et mobile 390, 404 ouverte par
  `404.html`), `info.json` (h1, mention, liens devis, débordement, images), `sig-garage-d.png` et
  `sig-garage-d-next.png` (geste « Poser garage »), `devis-select-d.png` (volume repris par le devis),
  `hov-nav-rest|hover.png`, `etalon-planche.png`.

**L'idée, telle que le critique la lit :** on pose soi-même une annexe, un garage, un carport ou une terrasse contre une
maison isométrique en aplats, et le site répond par la fiche et les photos de ce que l'entreprise construit pour ce volume.

**Note du critique : 7,55** (0,4 × 7,5 + 0,3 × 7,5 + 0,2 × 8 + 0,1 × 7, échelle stricte)
**Estimation jury : environ 8,7** (critique + 1,1, `calibration.md`)
**Bande, d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero` : titre display noir sur fond pierre, maison isométrique en aplats, quatre couleurs qui codent les volumes et se retrouvent en boutons, puces, filets et blocs (`home/d-03` garage rouge plein cadre, `d-04` carport bleu) ; 404 dessinée (`extra/404-d-full` : la maison seule, « Pas d'accès par ici. »). Contre : des cadres encore à moitié vides, `home/d-05` (liste terrasse en haut d'une colonne vide de ~400 px), `home/d-06` (moitié droite vide sous « Chantier chez vous »), `extra/devis-d-full` (colonne droite vide sous le formulaire pendant que la gauche empile coordonnées et TVA), `extra/realisations-d-full` (bloc « Transformation d'un bâtiment en pierre » : grande photo portrait et deux vignettes séparées par un trou) ; bandeaux photo pleine largeur flous à 1440 (`home/d-04` bas, `d-05` haut) ; cartes équipe réduites à un titre (`extra/entreprise-d-full` : « Deux ouvriers qualifiés », « Un apprenti »). |
| Usabilité (30 %) | 7,5 | Devis à un clic partout (bouton noir d'en-tête, barre fixe « Appeler / Devis » sur toutes les vues m-), formulaire en 3 étapes (`extra/devis-d-full` « Étape 1 sur 3 », champs volume, surface, commune, budget, échéance, nom, téléphone), LCP mobile 1,38 s (home) et 0,92 s, CLS 0, 0 violation axe sérieuse sur les pages du site, lien d'évitement en premier arrêt (`keyboard.stops[0]`), aucun débordement en 390 (`extra/info.json`). Contre : préchargeur de marque `mobile.loaderMs` 3766 ms sur l'accueil (bureau 1408 ms, `home/d-00-firstpaint`) ; `mobile.scrollFps.fps` 49 sur l'accueil. |
| Créativité (20 %) | 8 | Le geste se comprend sans légende et tient tout le site : `extra/sig-garage-d` (le garage se pose, le bouton passe à « Retirer garage », filet rouge), `sig-garage-d-next` (fiche garage sous le plateau, « Demander un devis pour ce garage »), transition de page en quatre bandes de couleur (`home/d-90-transition-b`), devis qui reprend le volume choisi (`extra/devis-select-d` : « Garage posé contre la maison »), maison seule en 404. |
| Contenu (10 %) | 7 | Vraies photos de chantier, prestations réelles par volume, BCE et accès à la profession, zone (Malonne, provinces de Namur, Hainaut, Brabant wallon), équipe (fondateur bachelier, deux ouvriers, un apprenti) : tout se retrouve dans `client/donnees.json`. Méthode en 5 étapes avec durées marquées `exemple` (`home/d-06`). Contre : les fiches réalisations ne disent ni problème ni résultat (titres illustratifs, pas de commune, année ni surface), et l'accueil répète les listes de la page Agrandissements (audit : 10 WARN, phrases répétées 2 à 3 fois). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | un h1 par page (6/6, `extra/info.json`), audit 0 FAIL ; WARN robots/sitemap = faux positif sous `base` (`robots.txt`, `sitemap-index.xml` présents dans `dist/`) |
| Animations/Transitions | 8 | transition en bandes de couleur `d-90-a..c`, retour `d-92-back` ; `noHoverChange` vide sur les pages du site ; soulignement qui s'étend sur la nav (`extra/hov-nav-hover`) ; `colorOnly` : seul le lien du nom (`h-07`, soulignement) |
| Accessibilité | 8 | axe 0 sérieuse (home, agrandissements ; la violation de contraste de QA vient de la 404 brute du serveur, pas du gabarit), lien d'évitement en premier, focus visibles, `reduced.hiddenText` 0, `reduced.moving` false |
| WPO | 6,5 | LCP mobile 1,38 s, CLS 0 ; mais préchargeur 3,77 s sur mobile (cible 2,6 s), `/realisations/` ~3,49 Mo (cible < 3 Mo, images 3,4 Mo), 49 fps au défilement mobile de l'accueil |
| Responsive | 8 | aucun débordement en 390 sur 6 pages, aucune cible tactile trop petite sur les pages du site, `home/m-01-hero` composé (titre sur deux lignes, plateau, boutons 2 × 2) |
| Balisage/Métadonnées | 8 | audit 0 FAIL, `og.jpg` et `favicon.svg` présents, `noindex` sur chaque page |

## Lecture étalon (palaraiffeisen, `extra/etalon-planche.png`)

**`proche`.** À gauche, le plateau avec annexe et garage posés (`extra/sig-garage-d`) ; à droite, la maquette 3D au
trait de palaraiffeisen. Le gabarit tient la comparaison sur ce que demande la direction : une maquette nette et calme,
lisible sans légende, un geste aussi simple (un bouton ou un glisser par volume), et des aplats plus lisibles que le
trait gris pâle de l'étalon. Sa typographie de titrage est plus affirmée. Il reste en dessous sur la profondeur : la
référence a un décor (arbres, rue, bâtiments voisins), une ombre douce et un déplacement de la caméra, alors que le
plateau d09 est un losange gris sans contexte ni ombre portée des volumes. Le soin du détail baisse aussi hors du hero
(cadres à moitié vides, photos floues pleine largeur), ce qui exclut `egal`.

## Lecture métier

- **Parcours principal V2 (devis) en 3 s et à 1 clic** depuis chaque page : oui. Bouton « Devis » noir en haut à droite
  sur les 6 pages en bureau ; barre fixe « Appeler / Devis » en mobile ; boutons « Devis pour ce garage / cette annexe »
  dans chaque section de volume ; 4 à 11 liens devis par page (`extra/info.json`). V5 (réalisations) : à 1 clic par la
  nav, filtres par volume.
- **Contenus obligatoires** : services par type de travaux (4 volumes et « Aussi chez nous » sur Agrandissements),
  réalisations (7 fiches photo, filtre par type ; pas de filtre par commune, faute de donnée publiée), méthode en
  5 étapes avec durées, demande de devis en étapes avec téléphone et délai, zone d'intervention, garanties et
  conformité (BCE, accès à la profession ; pas d'assurance décennale annoncée, faute de preuve) : tous présents.
- **Données d'exemple marquées** là où elles s'affichent : badges `exemple` (délai de réponse, durées de la méthode),
  astérisques et note « Titre illustratif » sur les réalisations, mention « Maquette KYW, certaines données sont
  illustratives » en pied de page sur 6 pages sur 6. Faits contrôlés dans `client/donnees.json` : adresse, horaires,
  2010, 25 ans, bachelier, ouvriers, apprenti, présence du patron, zone. Le badge `exemple` sur « TVA à 6 % »
  (`extra/devis-d-full`) est mal choisi : c'est une règle officielle sous conditions (lien SPF Finances), pas une donnée
  d'exemple.

## Corrections, les plus rentables d'abord

1. **F2 · design** · `home/d-05`, `home/d-06`, `extra/devis-d-full`, `extra/realisations-d-full` (bloc Transformation) :
   des cadres à moitié vides. Terrasse : remonter les deux photos à hauteur de la liste ou passer la liste sous le
   titre ; « Chantier chez vous » : occuper la moitié droite (photo de chantier ou plateau avec les quatre volumes) ;
   devis : faire passer la FAQ ou les coordonnées sous le formulaire dans la colonne droite ; Transformation : grille
   qui suit l'orientation des photos (portrait à gauche, deux vignettes collées à droite, sans trou).
2. **F2 · technique** · `home/report.json` `mobile.loaderMs` 3766 : préchargeur trop long sur téléphone. Le limiter à
   la première visite (sessionStorage) et à 1,2 s au plus, ou le supprimer sur mobile.
3. **F2 · design** · `home/d-04` bas et `home/d-05` haut : bandeaux photo pleine largeur flous (photos de téléphone
   agrandies à 1440). Les cadrer à la largeur de la grille (≤ 960 px) ou les servir en 1600 px nets.
4. **F2 · usabilite** · `home/report.json` `mobile.scrollFps.fps` 49 (Agrandissements : 59) : alléger ce qui anime
   l'accueil au défilement (révélations ou plateau SVG) pour atteindre 60 fps sous ralenti.
5. **F2 · design** · `extra/entreprise-d-full` « L'équipe » : deux cartes sur trois n'ont qu'un titre sous un filet gris.
   Les fondre en une ligne (« Eric Depasse, deux ouvriers qualifiés, un apprenti ») ou donner à chaque carte un volume
   dessiné et une phrase tirée de `donnees.json`.
6. **F3 · technique** · audit : `/realisations/` ~3,49 Mo. Servir les variantes 800 w en mobile et charger en différé
   les galeries sous la ligne de flottaison pour passer sous 3 Mo.
7. **F3 · contenu** · audit, 10 WARN de phrases répétées : l'accueil reprend les listes complètes de la page
   Agrandissements. Garder sur l'accueil une phrase, une photo et un lien par volume.
8. **F3 · contenu** · `extra/devis-d-full` : remplacer le badge `exemple` de « TVA à 6 % » par « sous conditions ».
9. **F3 · design** · `home/h-07` (`hover.colorOnly`) : le nom « Entreprise Depasse » ne répond au survol que par un
   soulignement ; lui donner le même soulignement animé que la nav.

## Mesuré

Accueil : LCP mobile 1380 ms, CLS 0, préchargeur 1408 ms (bureau) / 3766 ms (mobile), défilement mobile 49 fps.
Agrandissements : LCP mobile 920 ms, CLS 0, préchargeur 656 / 2048 ms, 59 fps. axe : 0 violation sérieuse sur les pages
du site (1 sur la 404 brute du serveur, hors gabarit). `noHoverChange` vide sur les pages du site ; `colorOnly` : le
nom de l'entreprise. Débordement en 390 : aucun (6 pages). Audit : 0 FAIL, 10 WARN. Deux images « incomplètes » sur
l'accueil (`neuf-02`, `terrasse-01`) sont des copies masquées en chargement différé, pas des images cassées.
Non noté : ce que les captures fixes ne montrent pas (sensation du glisser, inertie).

## Verdict

**A_REVISER.** Note pondérée du critique 7,55 < seuil 8 ; étalon `proche` ; 0 F0, 0 F1. Pour passer, le Design doit
gagner un point (corrections 1, 3, 5 : plus aucun cadre à moitié vide) et l'Usabilité un demi-point (corrections 2 et 4).
Évolution depuis la passe 2 (lue après notation) : Design 7,5 → 7,5, Usabilité 7,5 → 7,5, Créativité 8 → 8,
Contenu 7 → 7 ; le formulaire en étapes, les durées de la méthode et le geste repris par le devis sont acquis, les
cadres vides et le préchargeur restent.
