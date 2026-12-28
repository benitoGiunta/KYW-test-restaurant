---
name: Champs Elysées · boiserie à médaillons
colors:
  boiserie: "#F4F0E6"
  boiserie-ombre: "#DCD5C4"
  medaillon: "#8DB1A3"
  foret: "#1E4B35"
  petrole: "#24414B"
  cognac: "#A8461C"
  encre: "#1B2622"
  on-foret: "#F4F0E6"
  on-cognac: "#FFF8EE"
typography:
  affiche-xl:
    fontFamily: Bricolage Grotesque
    fontSize: 128px
    fontWeight: "800"
    lineHeight: 0.92
    letterSpacing: -0.02em
  affiche-l:
    fontFamily: Bricolage Grotesque
    fontSize: 56px
    fontWeight: "800"
    lineHeight: 1
  affiche-m:
    fontFamily: Bricolage Grotesque
    fontSize: 26px
    fontWeight: "800"
    lineHeight: 1.1
  lecture:
    fontFamily: Newsreader
    fontSize: 19px
    fontWeight: "400"
    lineHeight: 1.5
  etiquette:
    fontFamily: Bricolage Grotesque
    fontSize: 15px
    fontWeight: "800"
    lineHeight: 1.2
    letterSpacing: 0.08em
rounded:
  medaillon: 9999px
  panneau: 6px
spacing:
  unit: 8px
  gouttiere: 24px
  section: 112px
components:
  bouton-reserver:
    backgroundColor: "{colors.cognac}"
    textColor: "{colors.on-cognac}"
    rounded: "{rounded.medaillon}"
    padding: 16px
  panneau-moulure:
    backgroundColor: "{colors.boiserie}"
    textColor: "{colors.encre}"
    rounded: "{rounded.panneau}"
    padding: 32px
  bandeau-banquette:
    backgroundColor: "{colors.petrole}"
    textColor: "{colors.on-foret}"
    padding: 48px
---

# DESIGN · Champs Elysées raw-skills

## Implementation principles
1. **Le site est la boiserie de la salle.** Toute surface claire est un panneau mouluré (double filet clair/ombre), toute photo s'ouvre dans un médaillon ou un panneau, jamais dans un rectangle nu.
2. Le médaillon est un **stade vertical** (rayon 9999 px, ratio 2:3 ou 1:2) : la forme des photos portrait 800 × 1200 du dossier.
3. Les fonds sombres sont la **banquette** (pétrole à côtes verticales) ou le **vert forêt du logo** ; le fond clair est la boiserie crème.
4. Une seule action pleine par écran, en **cognac** (couleur des sets de table), en forme de médaillon couché.
5. Faits uniquement depuis `data/restaurants/champs-elysees/donnees.json`, importé directement par `src/data/site.ts`.
6. HTML statique d'abord : carte en `<details>` natifs, aucun contenu dépendant de JS.

## Palette du lieu (R9)
| Jeton | Valeur | Tirée de |
|---|---|---|
| boiserie | #F4F0E6 | boiseries blanches, `05-salle-tables-dressees.jpg` |
| medaillon | #8DB1A3 | médaillons verts, `03-salle-banquette.jpg` (décor seulement, jamais sous du texte) |
| foret | #1E4B35 | lettrage du logo, `13-mascotte-bouteille.png` |
| petrole | #24414B | banquette capitonnée, `05-salle-tables-dressees.jpg` |
| cognac (accent unique) | #A8461C | sets de table en cuir, `05` et `07-plat-frites.jpg` |

3 fonds de section : boiserie, petrole (bandeau banquette), foret. 1 accent : cognac. Matière : côtes de banquette (dégradé répétitif vertical) et relief de moulure (double filet).

## Deux voix typographiques (R8)
- **Affiche : Bricolage Grotesque 800** — capitales condensées à terminaisons douces, proches du lettrage du logo (`13`). Titres, étiquettes, prix.
- **Lecture : Newsreader 400** — serif de presse, contraste avec la grotesque et écho au bistrot parisien. Corps 19 px, jamais sous 15 px.
- Échelle 5 niveaux : 128 / 56 / 26 / 19 / 15. Un seul effet > 100 px par page, différent d'une page à l'autre (accueil : le h1 ; maison : l'année « 1984 » ; infos : le numéro de téléphone ; carte : aucun, son h1 reste à 96 px).
- Poids total : 21,8 + 22,5 = 44,3 Ko (≤ 60 Ko), woff2 latin, préchargés.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Médaillon** (`.medaillon`) | masque en stade vertical posé dans un panneau mouluré, pour toute photo | accueil, carte, maison, infos, 404 |
| **Panneau mouluré** (`.panneau`) | surface crème cernée d'un double filet en relief (clair dessus, ombre dessous) ; cartouche de titre et rubrique de carte | toutes |
| **Frise de médaillons** (`.frise`) | rangée de petits médaillons verts en relief, séparateur de sections dessiné | toutes |
| **Banquette** (`.banquette`) | fond pétrole à côtes verticales, bandeau sombre | accueil, carte, maison, infos |
| **Set de table** (`.set`) | ovale cognac : bouton principal et pastille de prix vedette | toutes |

## Direction photo (design-imagery-photography, R5, R6, R7)
Classement (qualité dossier + lecture de planche) : 08 > 07 > 01 > 02 > 09 > 05 > 03 > 06 > 10 > 04 > 11 > 12 ; 13 logo, 14 mascotte.
Ratios : 2:3 (médaillon portrait), 1:2 (médaillon étroit), 16:9 (bande paysage, `05` seule). Traitement commun : léger réchauffement (`filter: saturate(1.05) contrast(1.03)`) et grain de matière sur les bandeaux sombres ; pas de filet autour des photos (le médaillon n'est pas un filet : c'est le masque).
Affichage maximal = largeur source / 1,5 : 533 px pour les 800 px, 1706 px pour `05`.

| Photo | Qualité | Emplacement | Taille max affichée |
|---|---|---|---|
| 08-casserole-vapeur | 5 | non affichée (révision 1 : moules absentes de la carte) | — |
| 07-plat-frites | 5 | **héros accueil** (520 px) et héros carte (440 px) | 520 px |
| 01-facade | 5 | **héros infos**, médaillon (adresse lisible à côté) | 480 px |
| 02-salle-fenetre | 5 | **héros maison**, médaillon | 480 px |
| 09-biere-pression | 5 | carte, tête de la famille bières (médaillon étroit) ; accueil, médaillon latéral | 300 px |
| 05-salle-tables-dressees | 4 | accueil, bande pleine largeur (la seule paysage) | 1440 px |
| 03-salle-banquette | 4 | maison, section « la salle » | 360 px |
| 06-salle-banquette-lampe | 4 | accueil, médaillon de la scène | 300 px |
| 10-spritz-terrasse | 4 | maison, section « la terrasse » ; carte, cocktails | 360 px |
| 04-salle-mur-brique | 4 | maison, section « le mur de briques » | 360 px |
| 11-menu-lecture | 4 | carte, fin de page (appel) | 320 px |
| 12-menu-table | 3 | **écartée** : qualité 3, la carte des vins visible n'est pas dans donnees.json |
| 13 logo | — | en-tête (logo réel), 404 | 180 px |
| 14 mascotte | — | 404 et pied du restaurant, petit format | 160 px |

Aucune photo n'est héros sur deux pages. R7 sans objet (photos de plats et de lieu disponibles).

## Do's and Don'ts (socle R1 à R20)
- **R1** Do : médaillon, panneau, frise, banquette, set sur chaque page. Don't : une page sans composant de la boiserie.
- **R2** Don't : héros nom géant + moitié photo, liste à filets, bande numéro géant, pied en colonnes. Do : scène pleine page « mur de boiserie » sur l'accueil, une forme exclusive par page (voir PLAN-SECTIONS.md).
- **R3** Do : premier écran 1440 × 900 rempli, h1 en surimpression sur le médaillon. Don't : demi-écran vide.
- **R4** Do : h1 ≥ 88 px, phrase « quoi + où », plus gros élément du premier écran.
- **R5** Do : meilleures photos en grand, srcset jusqu'à la largeur native, affichage ≤ source / 1,5. Don't : filet autour d'une photo, même héros sur deux pages.
- **R6** Do : le produit (assiette en sauce, 07) en couleur dans le premier écran de l'accueil.
- **R7** Don't : icône SVG primitive agrandie ; au plus 6 pictos.
- **R8** Do : Bricolage 800 + Newsreader 400, ≥ 15 px, AA, 5 niveaux, un seul effet > 100 px par page. Don't : prix plus grand que le nom du plat.
- **R9** Do : 3 fonds, 1 accent cognac, ≥ 2 changements de fond sur l'accueil, matière banquette. Don't : filet systématique entre sections (la frise dessine les changements).
- **R10** Do (fait en phase 2, `src/styles/motion.css` + `src/scripts/vivant.ts`) : entrée de l'accueil (médaillon central qui s'ouvre 900 ms, titre +150 ms, médaillons latéraux +330/+420 ms, texte et action +560 ms ; pages intérieures : médaillon de tête + titre) ; révélation au défilement (le médaillon s'ouvre du centre dans son cadre mouluré déjà posé, la frise se déplie du centre vers les bords, une fois) ; signature : l'index de la carte s'allume comme la frise au fil de la lecture (rubrique en cours = médaillon forêt plein, rubriques lues = médaillon vert) + filtre de carte ; transition de page entre documents (`@view-transition`), élément partagé `medaillon-tete` 560 ms, racine sortie 200 ms puis entrée 420 ms décalée de 180 ms (pas de texte superposé), en-tête stable (`view-transition-name: entete`) ; survols à 2 propriétés dont une de forme (anneau médaillon de nav, barre médaillon des liens, inclinaison du logo, rayon et lift du set, épaisseur et décalage du soulignement). Don't : boucle infinie, entrée en double (les médaillons de la scène n'ont pas de révélation), mouvement en reduced-motion (`html.motion` absent, `@view-transition` sous media no-preference).
- **R11** Do : carte de 94 lignes → familles repliables (`details`), sélection illustrée en tête, index collant (aussi mobile), < 6 000 px mobile à l'ouverture, 3 niveaux, rubriques insécables.
- **R12** Do : les 94 prix sur la ligne de leur plat (« Prix du jour » pour la sole).
- **R13** Do : au moins 3 plats réels avec prix sur l'accueil.
- **R14** Don't : statut ouvert/fermé, menu des fêtes patronales (période passée au 27/12/2026), note Google, Instagram non vérifié.
- **R15** Do : horaires en tableau sur infos seulement (le dimanche diffère), une ligne au pied ; formats fr-BE (11 h, 25,00 €).
- **R16** Do : bouton cognac plein « Réserver une table » (Zenchef) une fois par écran ; le bouton d'en-tête reste en contour (secondaire), plein au survol, numéro en très grand une seule fois (page infos), logo réel dans l'en-tête sticky, liens externes signalés, plan stylisé sur infos, Facebook mis en avant, pied du restaurant complet au-dessus du pied KYW.
- **R17** Do : héros mobile composé à part (object-position explicite), marque + image + CTA dans 390 × 844.
- **R18** Do : h1 des pages intérieures dans les 500 premiers pixels.
- **R19** Do : og 1200 × 630 composée, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, woff2 ≤ 60 Ko, AVIF/WebP ; contrôle `verifier-livraison.mjs`.
- **R20** Do (phase 3) : relecture visuelle composant par composant à 1440 et 390.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le logo réel porte déjà le nom ; le h1 dit « quoi + où » |
| O2 Héros photo à fond perdu | écarté | photos 800 px : à fond perdu elles passeraient sous 1,5 ; le médaillon les garde nettes |
| O3 Photo pleine largeur à mi-accueil | **retenu** | `05` est la seule photo large (2560 px) et montre les médaillons en rangée |
| O4 Bandeau de chiffres réels | **retenu** | faits réels : 1984, ~120 couverts, 7 j sur 7, équipe de 9 (donnees.json) |
| O5 Note et distinctions | écarté | aucune note ni distinction confirmée |
| O6 Grille complète des tarifs | écarté | pas de formule à prix fixe en cours |
| O7 Plats signatures en affiche | **retenu** | spécialités réelles (croquettes, boulettes, vol-au-vent, burger des Champs, petits gris) |
| O8 Horaires en image | **retenu** | semaine 11 h–22 h, dimanche 11 h–16 h : panneaux de boiserie par jour, sans statut calculé |
| O9 Contraste d'échelle des titres | écarté | l'effet > 100 px est réservé au h1 / 1984 / numéro |
| O10 Pages intérieures côte à côte | écarté | remplacé par le médaillon superposé |
| O11 Une section par espace | **retenu** | salle banquette, mur de briques, terrasse, pression : 4 espaces photographiés (maison) |
| O12 Index de carte enrichi | **retenu** | 15 familles : index collant en médaillons |
