---
name: Pizzeria Treviglio — La bouche du four
colors:
  background: "#f5ede1"
  on-background: "#221613"
  surface: "#f5ede1"
  on-surface: "#221613"
  primary: "#a3261b"
  on-primary: "#fbf5ec"
  secondary: "#2a1410"
  on-secondary: "#f5ede1"
  tertiary: "#1d1c1b"
  on-tertiary: "#efe6d8"
  outline: "#8a6f5e"
  lueur: "#e9a25b"
typography:
  display-lg:
    fontFamily: Alfa Slab One
    fontSize: 120px
    fontWeight: "400"
    lineHeight: 0.98
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Alfa Slab One
    fontSize: 56px
    fontWeight: "400"
    lineHeight: 1.05
  headline-md:
    fontFamily: Alfa Slab One
    fontSize: 32px
    fontWeight: "400"
    lineHeight: 1.15
  body-lg:
    fontFamily: Figtree
    fontSize: 19px
    fontWeight: "400"
    lineHeight: 1.55
  label-md:
    fontFamily: Figtree
    fontSize: 15px
    fontWeight: "600"
    lineHeight: 1.4
    letterSpacing: 0.06em
rounded:
  none: 0px
  voute: 480px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: 16px
  sole:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    padding: 32px
  lueur:
    backgroundColor: "{colors.lueur}"
    textColor: "{colors.secondary}"
---

# DESIGN — Pizzeria Treviglio, « La bouche du four »

## Overview
Concept : *chez Treviglio, tout passe par la bouche du four à bois ; le site se lit à travers elle.* L'arc en briques claires du four (`15-pizza-sortie-du-four.jpg`, `14-four-a-bois-cuisson.jpg`) devient masque d'image, la sole de granit devient socle des titres et des prix, les rangs de briques deviennent les changements de section.

## Implementation principles
- Typographie : slab d'affiche (voix de l'enseigne « Ristorante e Pizzeria » du logo) contre une sans humaniste de lecture.
- Couleur : farine (clair) et braise (sombre) alternent ; la sole de granit porte les prix ; un seul accent, la brique rouge des murs et des serviettes.
- Espacement : sections hautes, marges latérales `clamp(20px, 5vw, 80px)`, contenu ≤ 1240 px.
- Image : toujours dans une voûte ou posée sur la sole ; jamais de filet ; jamais au-delà de largeur source / 1,5.
- Hiérarchie : un seul effet d'échelle > 100 px par page (h1 de l'accueil seulement à 120 px ; les autres h1 ≤ 96 px).

## Colors (R9)
| Rôle | Hex | Tiré de |
|---|---|---|
| Farine (fond clair, texte sombre) | #f5ede1 | crème du site actuel (dossier.md) et farine du plan de travail (`12-chef-faconne-pate.jpg`) |
| Braise (fond sombre) | #2a1410 | voûte noircie, `11-four-a-bois-flamme.jpg` (quantification : #351713) |
| Sole (3e fond, bandeaux de prix) | #1d1c1b | granit noir de la sole, `15-pizza-sortie-du-four.jpg` |
| Brique (accent unique : boutons, marqueurs) | #a3261b | flamme et briques, `11-four-a-bois-flamme.jpg` (#8f2013), serviettes rouges `05` |
| Lueur (matière seulement, dégradés) | #e9a25b | braises, `19-four-pizzaiolo.webp` |
Contrastes : encre #221613 sur farine 15,6:1 ; farine sur braise 15,9:1 ; #fbf5ec sur brique 6,6:1 ; lueur sur braise 8,1:1.
Matière : appareil de briques (dégradés CSS répétés, rangs décalés) dans les fonds braise ; lueur radiale au creux des voûtes.

## Typography (R8)
- Voix d'affiche : **Alfa Slab One** 400 — slab à empattements massifs, parente de « Ristorante e Pizzeria » du logo.
- Voix de lecture : **Figtree** 400 / 600 — sans humaniste, lisible à 16–19 px.
- Échelle (5 niveaux) : 120 (h1 accueil) / 56–96 (h1 intérieurs, h2 majeurs) / 32 (h3, noms de plats vedettes) / 19 (corps) / 15–16 (étiquettes, prix). Prix jamais plus grands que le nom du plat.
- web-typography : mesure 60–72 caractères, interligne 1,55 en lecture, `font-display: swap`, préchargement des 3 fichiers (42 Ko au total).

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Voûte** | masque `border-radius: 50% 50% 0 0 / 38% 38% 0 0` (arc surbaissé), bord en claveaux clairs (anneau en dégradé conique) | accueil (scène), carte (vedette), four (ouverture + séquence), infos (plan d'accès), 404 |
| **Sole** | bandeau granit #1d1c1b au grain fin, sur lequel « reposent » titres, prix et CTA | accueil (pizzas sorties du four), carte (index collant + lignes vedettes), four (légendes de séquence), infos (horaires), pied |
| **Rang de briques** | bord de section crénelé en briques décalées (masque CSS), remplace les filets | toutes les pages (transitions de section) |
| **Lueur** | dégradé radial #e9a25b → transparent au creux des voûtes et derrière les titres sombres | accueil, four, 404 |
| **Pelle** | marqueur de liste : disque + manche (SVG inline unique), repère de l'index de carte et des flèches de CTA | carte (index), toutes les pages (CTA) |

## Photos (R5, R6, R7) — skill `design-imagery-photography`
Ratios fixés : **voûte 4:5** (portrait arqué), **16:9** (images vidéo), **1:1** (vignettes). Traitement commun des vignettes 300 px : recadrage serré, petit format (≤ 200 px), léger étalonnage chaud. Un héros par page, jamais deux fois le même.
| Rang | Fichier | Taille | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|---|
| 1 | 15-pizza-sortie-du-four | 1280×720 | 4 | **héros accueil** (voûte, produit + lieu, R6) | 853 px |
| 2 | 14-four-a-bois-cuisson | 1280×720 | 4 | héros page « Le four » | 853 px |
| 3 | 17-salle-principale | 1280×720 | 4 | accueil, section salle | 853 px |
| 4 | 11-four-a-bois-flamme | 1280×720 | 4 | four, séquence (4) + 404 | 853 px |
| 5 | 19-four-pizzaiolo | 500×400 | 4 | carte, vedette (voûte) | 333 px |
| 6 | 12-chef-faconne-pate | 1280×720 | 3 | four, séquence (1) | 853 px |
| 7 | 13-chef-enfourne-pizza | 1280×720 | 3 | four, séquence (2) | 853 px |
| 8 | 16-salle-veranda | 1280×720 | 3 | infos, héros (la salle où l'on réserve) | 853 px |
| 9 | 18-bar-verres-suspendus | 1280×720 | 3 | four, section salle | 853 px |
| 10 | 01, 02, 03, 06, 08 (300 px) | 300×300 | 3 | carte, vignettes de familles | 200 px |
| 11 | 05-table-verres-serviettes-rouges | 300×300 | 3 | infos, vignette réservation | 200 px |
| — | 04-pizzas-dans-le-four | 300×300 | 3 | écartée : doublon de 14/19 en moins bon |
| — | 07-salle-bar, 20-salle-nuit | 300 / 500 | 2 | écartées : floues |
| — | 10-logo-favicon-48 | 48 | 1 | écartée (favicon régénéré depuis 09) |
| — | 09-logo | 478×310 | 3 | en-tête (logo réel, R16) |
Aucun plat n'est nommé d'après une photo : alt = champ `sujet` de `photos/index.json`.

## Do's and Don'ts (R1 à R22)
- R1 Do : voûte, sole, rang de briques sur chaque page. Don't : un site valable pour une autre pizzeria.
- R2 Don't : la charpente « nom géant / moitié-moitié / liste à filets / bande numéro / pied ». Do : une scène pleine page sur l'accueil, une forme exclusive par page (accueil : pizzas sur la sole ; carte : familles repliables + index ; four : séquence filmée en voûtes ; infos : plan d'accès en voûte).
- R3 Do : premier écran plein à 1440×900, titre en surimpression sur le seuil de la voûte.
- R4 Do : h1 accueil « Pizzas au feu de bois à Flawinne », ≥ 88 px (120 px).
- R5 Do : table ci-dessus, max = source / 1,5, srcset jusqu'à la largeur native. Don't : filet autour d'une photo, même héros sur deux pages.
- R6 Do : héros accueil = pizza devant la bouche du four (15).
- R7 Don't : icône SVG agrandie en héros ; ≤ 6 pictos du même gabarit.
- R8 Do : Alfa Slab One + Figtree, ≥ 15 px, 5 niveaux, un seul effet > 100 px par page.
- R9 Do : farine / braise / sole, un accent brique, matière briques + lueur, fonds alternés.
- R10 (fait en phase 2, `src/styles/mouvement.css`) : entrée « le four s'allume », briques posées au défilement, lueur qui suit la main, voûte de tête partagée entre les pages ; survols à 2 propriétés ; tout coupé sous reduced motion.
- R11 Do : 68 lignes → familles repliables, sélection illustrée en tête, index collant mobile, < 6 000 px mobile à l'ouverture, 3 niveaux (vedette Treviglio / spécialités / reste).
- R12 Do : les 68 prix sur leur ligne.
- R13 Do : 5 pizzas nommées avec prix sur l'accueil.
- R14 Don't : statut ouvert/fermé (pas de jours fériés connus) ; aucun « à confirmer ».
- R15 Do : horaires en tableau (jours différents) sur infos seulement, une ligne au pied ; format fr-BE (12 h – 15 h, 11,00 €).
- R16 Do : CTA plein brique « Réserver une table » ; téléphone en très grand une seule fois (infos) ; logo réel en en-tête collant ; liens externes signalés ; plan stylisé sur infos ; pied complet au-dessus du pied KYW.
- R17 Do : héros mobile composé à part (object-position explicite), marque + image + CTA dans 390×844.
- R18 Do : h1 intérieur dans les 500 premiers pixels.
- R19 Do : og 1200×630 composées, favicon + apple-touch, canonical, JSON-LD Restaurant, 404 de marque, woff2 ≤ 60 Ko préchargées, AVIF/WebP — contrôle `verifier-livraison.mjs`.
- R20 (phase 3) : relecture visuelle composant par composant.
- R21 Don't : glyphes Unicode d'icônes ; flèches et repère externe en SVG inline (composant `Pelle`/`Fleche`).
- R22 Do : aspect-ratio + object-position explicites, aucun débordement, pas de largeur calculée en JS, jamais `overflow-x` sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le h1 dit « quoi + où » ; le nom est porté par le logo réel |
| O2 Héros photo à fond perdu | **retenu (forme voûte)** | 15 est la meilleure photo, mais 1280 px : pas de fond perdu à 1440 ; panneau braise de la couleur de la photo + voûte ≤ 853 px |
| O3 Photo pleine largeur | écarté | aucune source ≥ 2160 px |
| O4 Bandeau de chiffres | écarté | aucun chiffre réel sûr (note Google absente, année inconnue) |
| O5 Note et distinctions | écarté | `avis.*.note` nuls |
| O6 Grille des tarifs | écarté | pas de formule ni de menu (`menus: []`) |
| O7 Plats signatures en affiche | **retenu** | 25 pizzas avec prix ; 5 posées sur la sole à l'accueil |
| O8 Horaires en image | **retenu (sans statut)** | jours différents (lundi fermé, vendredi-samedi jusqu'à 23 h) ; pas de jours fériés connus, donc pas de pastille « ouvert » |
| O9 Contraste d'échelle des titres | écarté | l'échelle extrême est réservée au h1 de l'accueil (R8) |
| O10 Pages intérieures côte à côte | **retenu** | page « Le four » : h1 à gauche, voûte de 14 à droite |
| O11 Une section par espace | **retenu (réduit)** | salle principale (17), véranda briques (16), bar (18) photographiés |
| O12 Index de carte enrichi | **retenu** | 6 familles, 68 lignes ; marqueur « pelle » |

## Mouvement (R10) — skills Emil Kowalski (emil-design-eng, choreograph, improve-animations, fix-layout-shift)
| Moment | Éléments et rôle | Ingrédients |
|---|---|---|
| Entrée « le four s'allume » (chaque ouverture) | Lead : image de la voûte de tête (`scale 1.07 → 1`) ; support : h1 (+120 ms) puis actions (+260 ms) ; décoration : devise en fondu (+380 ms), sole posée de gauche à droite, lueur qui s'allume | 520–900 ms, `cubic-bezier(.23,1,.32,1)` ; h1 jamais à opacité 0 (LCP) ; transform/opacity seulement |
| Révélation au défilement | Rang de briques : les briques se posent une à une (clip-path en `steps`) ; voûtes de la séquence, arcs des spécialités, plan, photo de salle : l'arc monte depuis la sole ; disques des 5 pizzas : glissent sur la pelle en tournant | CSS `animation-timeline: view()` sous `@supports`, aucun JS ; sans support : état final |
| Interaction signature | La lueur du four (`--lx/--ly`, `@property`) suit le pointeur dans la scène d'ouverture, l'image glisse de quelques px à l'opposé | pointeur fin seulement, transition 500 ms ease-out, script inline de 15 lignes |
| Transition de page | `@view-transition` cross-document ; `view-transition-name: voute-tete` (élément partagé) + `titre-tete` ; racine : sortie 200 ms puis entrée 340 ms décalée de 140 ms | groupe 560 ms `cubic-bezier(.77,0,.175,1)` ; en-tête nommé seulement au-dessus de 760 px (en mobile la barre de pages fixe est dans l'en-tête) |
| États | bouton : rayon + fond + lift, `:active scale(.97)` ; lien : décalage + épaisseur du soulignement + couleur ; logo : rotation + saturation ; famille de carte : titre glisse, hauteur animée (`::details-content` + `interpolate-size`) | 160–320 ms |
Reduced motion : `@view-transition`, entrées, révélations et signature sont tous dans `prefers-reduced-motion: no-preference` ; la règle globale de `global.css` coupe le reste (0 animation mesurée).

## Révision 1 (revue passe 1)
- Héros de l'accueil : le titre ne mord plus sur la voûte (contraste insuffisant sur la pierre) ; son corps suit la largeur de la colonne (`cqi`). Mobile : voûte entière, puis devise en surtitre, h1, intro, actions.
- Spécialités : pas de photo quand aucune ne montre le plat (arche de briques pour l'ossobuco) ; grille 2×2 sous 860 px.
- Dès 860 px, le numéro est affiché à côté des boutons « Réserver » (en-tête et héros).

Révision 2 : accueil empilé jusqu'à 960 px (voûte plafonnée en hauteur sur tablette), texte groupé en bas au-delà ; la spécialité sans photo porte « Secondi » et sa fourchette de prix dans l'arche.
