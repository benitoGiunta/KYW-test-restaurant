---
name: Dumont Bouge · coup de pinceau
colors:
  rose: "#e91d75"
  rose-texte: "#b80f5a"
  encre: "#1d1a1b"
  creme: "#fbf6f1"
  comptoir: "#262223"
  blanc: "#ffffff"
typography:
  affiche:
    fontFamily: Young Serif
    fontWeight: 400
  lecture:
    fontFamily: Switzer
    fontWeight: 400
  lecture-forte:
    fontFamily: Switzer
    fontWeight: 600
rounded:
  etiquette: 3px
spacing:
  gouttiere: clamp(1.25rem, 4vw, 3.5rem)
---

# DESIGN · Dumont Bouge (raw-skills)

## Implementation principles
- Astro statique, CSS vanilla, aucune dépendance ajoutée. Tout le contenu est visible sans JS (la carte utilise `<details>` natifs).
- Un seul objet, un seul geste : le coup de pinceau rose du logo. Il n'est jamais un décor gratuit : il désigne (titre, rubrique, prix du moment, action).
- Images par `astro:assets` (`<Picture>` AVIF + WebP), héros en `fetchpriority="high"`.
- Polices auto-hébergées, sous-ensemble latin, 43 Ko au total, préchargées.
- Chemins par `import.meta.env.BASE_URL`.

## Palette du lieu (R9)
| Jeton | Valeur | Source |
|---|---|---|
| rose (accent unique) | #e91d75 | mesuré sur `photos/07-texture-coup-de-pinceau-rose.jpg`, identique au trait du logo `05-logo.png` |
| rose-texte | #b80f5a | rose assombri pour le texte sur crème (AA 5,6:1) |
| encre | #1d1a1b | lettres du logo |
| crème (fond clair) | #fbf6f1 | pâte et assiettes des photos 08, 09 |
| comptoir (fond sombre) | #262223 | comptoir noir de la vitrine `01-vitrine-patisseries.jpg` |
| blanc (fond étiquette) | #ffffff | étiquettes de la vitrine (01) |
Trois fonds de section : crème, comptoir, rose (un bandeau par page au plus). Matière : la texture du pinceau (`public/pinceau.webp`, masque alpha tiré du fichier 07).

## Deux voix (R8)
- **Affiche : Young Serif** — serif gras à fort contraste, proche du lettrage serré du logo « Dumont Bouge ».
- **Lecture : Switzer** 400/600 — grotesque neutre, contraste net avec le serif.
- Échelle : 15 px (corps min. 16 px), 20, 32, 56, et une taille extrême (≥ 100 px) une fois par page, chaque fois sur un élément différent (h1 accueil, numéro d'infos, mot « 1958 » de la maison, h1 404).

## Composants de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| `Trait` (fond de titre) | coup de pinceau rose (masque `pinceau.webp`) posé en biais derrière un mot clé du titre | toutes |
| `Masque pinceau` | bord d'image découpé par la texture du pinceau (mask-image), jamais de filet | accueil, carte, maison, infos |
| `Etiquette` | étiquette blanche de vitrine, légèrement inclinée, nom + prix | accueil (vitrine du jour), carte (sélection), infos (horaires) |
| `Diagonale` | coupe de section au même angle que le trait du logo (−8°) | toutes |
| `Index pinceau` | index de familles de la carte, l'entrée active soulignée d'un trait | carte |

## Direction photo (R5, R6, R7)
Classement (qualité, puis taille) et emplacements. Affichage max = largeur source / 1,5.
| Rang | Fichier | Taille | Sujet | Emplacement | Affichage max |
|---|---|---|---|---|---|
| 1 | 01-vitrine-patisseries | 2048×1536 | vitrine de tartes | héros accueil (scène pleine page) | 1365 px |
| 2 | 06-tarte-framboises (recadrée) | 1920×900 | tarte framboises | héros carte | 1280 px |
| 3 | 04-facade | 2048×1536 | façade, parvis | héros infos | 1365 px |
| 4 | 03-plateau-mini-sandwichs | 1536×2048 | serviettes « Dumont 1958 » | héros maison | 1024 px |
| 5 | 02-salade-chevre-chaud | 1536×2048 | toasts de chèvre | carte (sélection, Salade chèvre chaud) + accueil | 1024 px |
| 6 | 08-tarte-citron-meringuee | 900×1200 | croûte citron meringuée | accueil (vitrine du jour), carte sélection | 600 px |
| 7 | 09-croute-noix-pecan | 900×1200 | croûte noix de pécan | accueil, carte sélection | 600 px |
| 8 | 10-tiramisu-bocaux | 900×1200 | tiramisus en bocaux | accueil, maison (trois magasins) | 600 px |
| — | 07-texture | 487×475 | texture | matière (masque), pas une photo | — |
| — | 05-logo | 4000×1633 | logo | en-tête, OG | — |
Ratios : 4:3 (paysage), 3:4 (portrait), 16:9 recadré (héros carte). Un héros par page, jamais le même. Traitement commun des photos amateurs (08–10) : léger étalonnage chaud (`filter: saturate(1.05) contrast(1.04)`), toujours en petit format. Photos absentes (salle, pain) : non simulées ; la boulangerie est traitée par la typographie (R7, système typographique).

## Do's and Don'ts (socle R1 à R22)
- **R1** Do : le pinceau rose est un système (5 composants ci-dessus), visible sur chaque page. Don't : un rose décoratif sans fonction.
- **R2** Don't : la charpente héros/moitié-moitié/liste/bandeau numéro/pied. Do : une ouverture propre par page (scène vitrine, bandeau tarte + index, serviettes + 1958, façade + plan) et une forme exclusive par page (voir PLAN-SECTIONS.md).
- **R3** Do : premier écran plein, titre et photo superposés. Don't : vide > 200 px.
- **R4** Do : h1 ≥ 88 px à 1440, « quoi + où » ou nom.
- **R5** Do : table ci-dessus, srcset jusqu'à la largeur native. Don't : filet autour d'une photo, même héros sur deux pages.
- **R6** Do : la vitrine de pâtisseries en couleur en héros d'accueil.
- **R7** Do : sans photo de pain ni de salle, typographie. Don't : icônes SVG primitives agrandies.
- **R8** Do : Young Serif + Switzer, corps ≥ 16 px, une seule taille extrême par page. Don't : prix plus grand que le nom du plat.
- **R9** Do : 3 fonds, 1 accent, alternance, matière pinceau, coupes en diagonale.
- **R10** Do (phase 2) : entrée, révélation du trait au défilement, signature (le trait qui se peint sous le titre au survol), transition de page avec `view-transition-name` sur le h1. Tout coupé en reduced motion.
- **R11** Do : 224 lignes → familles repliables, sélection illustrée en tête, index collant (aussi mobile), filtre par moment (phase 2), rubriques insécables. « Prix sur place » une seule fois.
- **R12** Do : chaque prix de donnees.json sur la ligne de son plat (formats de Dagobert en tableau).
- **R13** Do : l'accueil nomme au moins 3 produits avec prix (vitrine du jour, formules).
- **R14** Do : horaires de Bouge identiques chaque jour → une phrase ; aucun statut ouvert/fermé (jours fériés inconnus). Le lien de réservation Wix n'existe plus (site en refonte) : action = appeler.
- **R15** Do : chaque fait développé une seule fois ; horaires complets sur infos, une ligne au pied.
- **R16** Do : action principale « Appeler le 081 22 96 02 » (rose plein) ; numéro en très grand une seule fois (infos) ; logo réel dans l'en-tête sticky ; Instagram et Facebook signalés.
- **R17** Do : héros mobile composé à part (object-position explicite), marque + image + CTA au premier écran.
- **R18** Do : h1 des pages intérieures dans les 500 premiers pixels.
- **R19** Do : og 1200×630, favicons, canonical, JSON-LD Bakery, 404 de marque, polices ≤ 60 Ko ; contrôle `verifier-livraison.mjs`.
- **R20** Do (phase 3) : relecture visuelle composant par composant.
- **R21** Don't : aucun glyphe Unicode d'icône ; flèches en SVG inline (`src/lib/fleche.ts`).
- **R22** Do : `aspect-ratio` + `object-position` sur chaque image recadrée ; pas d'`overflow-x` sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le logo réel porte déjà le nom ; le h1 dit « quoi + où » |
| O2 Héros photo à fond perdu | **retenu** | la vitrine (2048 px) est la meilleure photo et montre le produit |
| O3 Photo pleine largeur | écarté | aucune photo de salle assez spectaculaire |
| O4 Bandeau de chiffres | écarté | pas 3 chiffres réels sûrs (aucune note publique) |
| O5 Note et distinctions | écarté | aucune note ni distinction dans donnees.json |
| O6 Grille des tarifs | **retenu** | deux formules petit-déjeuner à prix fixes + formats Dagobert |
| O7 Plats signatures en affiche | **retenu** | la « vitrine du jour » : étiquettes de pâtisseries réelles avec prix |
| O8 Horaires en image | **retenu** | trois plages réelles (petit-déjeuner, brunch, magasin) et deux magasins aux horaires distincts |
| O9 Contraste d'échelle des titres | écarté | concurrence le trait comme marqueur de titre |
| O10 Pages intérieures côte à côte | écarté | ouvertures propres à chaque page (R2) |
| O11 Une section par espace | écarté | aucun espace photographié hors façade |
| O12 Index de carte enrichi | **retenu** | 224 lignes en 4 familles : index à marqueur pinceau |

Révision 1 : le Trait des titres est un fond (`pinceau-rose.webp`, `box-decoration-break: clone`) et non plus un `::before` pivoté, qui ne couvrait pas les titres sur deux lignes.
