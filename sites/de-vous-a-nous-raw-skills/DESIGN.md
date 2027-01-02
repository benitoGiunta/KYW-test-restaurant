---
name: De Vous à Nous · La couverture
colors:
  laque: "#121414"
  laque-2: "#1c1f1e"
  creme: "#f4efe4"
  fresque: "#24382f"
  or: "#c9a24a"
  or-fonce: "#7a5b17"
  encre: "#1a1c1b"
  gris-doux: "#5b5f5c"
typography:
  affiche:
    fontFamily: Josefin Sans
    fontWeight: 300
    letterSpacing: 0.06em
  lecture:
    fontFamily: Newsreader
    fontWeight: 400
    fontSize: 18px
    lineHeight: 1.55
rounded:
  none: 0px
spacing:
  gouttiere: clamp(20px, 5vw, 72px)
  section: clamp(72px, 10vw, 160px)
components:
  cartouche:
    borderColor: "{colors.or}"
    borderWidth: 1.5px
  bouton-plein:
    backgroundColor: "{colors.or}"
    textColor: "{colors.laque}"
---

# DESIGN · De Vous à Nous (raw-skills)

## Implementation principles
1. Chaque page s'ouvre par un **cartouche** (filet or 1,5 px) qui encadre son h1. Sur l'accueil il est posé de biais (-8°) comme sur la couverture ; ailleurs il est droit.
2. Le **fil courant** (capitales Josefin espacées, 13–15 px) longe toujours une arête : il dit le lieu ou la rubrique, jamais un slogan.
3. La carte se lit sur la **page intérieure** crème, encre presque noire, prix alignés à droite, sans points de conduite.
4. Le noir laqué porte une lumière diagonale (dégradé radial doux, reflet de la photo 19) ; jamais d'aplat noir plat sur toute une page.
5. Photos sans filet, sans coins arrondis ; traitement commun : légère chaleur + contraste (CSS `filter` coupé si besoin), noir et blanc laissé tel quel pour la 04.
6. Le téléphone est l'action principale (réservation réelle) ; il n'est en très grand qu'une fois, sur Infos.

## Palette (R9)
| Rôle | Valeur | Source |
|---|---|---|
| Fond laqué (héros, ardoise) | `#121414` | couverture du menu, `19-menu-couverture.jpg` |
| Accent or (filets, bouton plein) | `#c9a24a` | lettrage doré, `19-menu-couverture.jpg` |
| Or foncé (texte or sur crème, AA) | `#7a5b17` | même source, assombri pour 5,6:1 sur crème |
| Fond crème (page intérieure) | `#f4efe4` | papier intérieur / nappes, `18-couvert-verres.jpg` |
| Fond fresque (bandeau) | `#24382f` | feuillage de la fresque, `12-salle-tables-fresque.jpg` |
Trois fonds (laque, crème, fresque), un accent (or). Matière : reflet diagonal du carton laqué + grain léger (SVG turbulence en data-URI, opacité 0,06).
Contrastes : crème sur laque 16:1 ; or sur laque 8,4:1 ; laque sur or 8,4:1 ; encre sur crème 15:1 ; or foncé sur crème 5,6:1 ; crème sur fresque 11:1.

## Typographie (R8)
- **Voix d'affiche : Josefin Sans** (variable 100–700), capitales géométriques fines, proches du lettrage doré du menu (19). h1 en 300, capitales, interlettrage 0,04 em.
- **Voix de lecture : Newsreader 400**, sérif de texte : contraste net avec la géométrique.
- Échelle (5 niveaux) : 15 (fil courant, métadonnées) · 18 (texte) · 26 (noms de plats, h3) · 48–64 (h2) · 88–160 (h1, une seule échelle extrême par page).
- Prix en Josefin 400, même taille que le nom du plat ou plus petit.
- Polices auto-hébergées : `josefin-sans-var.woff2` (29,2 Ko) + `newsreader-400.woff2` (23,2 Ko) = 52,4 Ko, préchargées.

## Composants de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Cartouche** | rectangle à filet or 1,5 px, texte Josefin capitales dedans ; de biais sur l'accueil, droit ailleurs ; vide sur la 404 | accueil (héros), carte (titre + vedette), maison (titre), infos (numéro), 404 |
| **Fil courant** | légende en capitales espacées posée sur l'arête extérieure d'un cartouche ou d'une image (rotation 90° en bureau sur fond plein, horizontale en mobile et sous le cartouche des ouvertures ; jamais à nu sur une photo, jamais pour répéter le contexte ; révision 1) | accueil (« Restaurant »), maison (chef), bande et galerie |
| **Angle d'or** | équerre de deux traits or (coin de cartouche) qui marque les changements de section, sans libellé (passe anti-slop) ; numéros et libellés réservés à l’index de la carte | accueil, carte, maison, infos |
| **Couverture laquée** | fond noir à reflet diagonal + grain | accueil, carte (ardoise), infos (bloc numéro), 404 |
| **Page intérieure** | panneau crème qui chevauche la section sombre précédente (marge négative) | accueil (menu), carte, maison, infos |

## Stratégie photo (R5, R6, R7)
Inventaire : `photos/index.json` + examen de la planche (largeurs, sujets, qualité). Ratios fixés : **3:2** (plats, salle), **4:5** (portraits d'espace et vignettes), **16:7** (bande pleine largeur). Un héros par page, jamais deux fois le même.

| Rang | Photo | Qualité | Emplacement | Affichage max (source / 1,5) |
|---|---|---|---|---|
| 1 | 02-plat-foie-gras (2400) | 5 | héros accueil | 1600 |
| 2 | 03-plat-viande-legumes (2400) | 5 | bande pleine largeur accueil | 1600 |
| 3 | 05-plat-foie-gras-fruits-rouges (2400) | 5 | héros carte (signature foie gras) | 1600 |
| 4 | 04-chef-dressage-nb (2400) | 4 | héros maison (côte à côte) | 1600 |
| 5 | 12-salle-tables-fresque (1426) | 5 | accueil, section fresque | 950 |
| 6 | 11-salle-fresque (1320) | 5 | maison, enfilade | 880 |
| 7 | 15-terrasse-parasols-olivier (1153) | 5 | maison, enfilade | 768 |
| 8 | 01-facade (1151) | 5 | héros infos | 767 |
| 9 | 19-menu-couverture (1500) | 4 | maison, objet directeur entier | 1000 |
| 10 | 09-plat-gibier-gaufre (1500) | 4 | carte, rubrique plats | 1000 |
| 11 | 10-plat-vue-dessus (1500) | 4 | accueil, assiettes | 1000 |
| 12 | 08-plat-poitrine-radis (2400) | 4 | accueil, assiettes | 1600 |
| 13 | 13-salle-parquet, 14-veranda, 16-terrasse-vigne (≈1150–1485) | 4 | maison, enfilade | ≤ 990 |
| 14 | 17-terrasse-fontaine, 18-couvert-verres (1151) | 4 | infos (accès), carte (bulles) | 767 |
Écartées : 06-plat-vert-noir (composition confuse, sujet peu lisible), 07-plat-poitrine-legumes (doublon de 08), 20-ardoise (3, chevalet penché ; ses prix sont rendus en texte), 21-logo (utilisé en en-tête, pas comme photo). R7 non applicable : photos de plats et du lieu disponibles.

## Do's and Don'ts (socle R1–R22)
- R1 Do : cartouche, fil courant, angle d'or, couverture laquée, page intérieure sur chaque page. Don't : noir et or décoratif sans le cartouche de biais.
- R2 Don't : la charpente héros/moitié-moitié/liste/bloc/numéro géant/pied. Do : une scène pleine page sur l'accueil, une forme exclusive par page (voir PLAN-SECTIONS.md), ≤ 2 sections photo/texte par page, jamais consécutives.
- R3 Do : premier écran 1440×900 plein, titre et image chevauchés.
- R4 Do : h1 ≥ 88 px à 1440, plus gros élément du premier écran, « quoi + où ».
- R5 Do : table ci-dessus, srcset jusqu'à la largeur native. Don't : filet autour d'une photo.
- R6 Do : héros accueil = assiette en couleur (02).
- R7 Don't : icône en formes primitives agrandie.
- R8 Do : Josefin + Newsreader, texte ≥ 15 px, 5 niveaux, prix jamais plus grand que le plat.
- R9 Do : 3 fonds, 1 accent, alternance, matière (reflet + grain), transitions par chevauchement.
- R10 (phase 2) : entrée du cartouche, révélation au défilement (filet qui se trace), interaction signature (cartouche qui se redresse au survol), view-transition sur le h1 ; reduced-motion coupe tout.
- R11 Do : carte ≈ 24 lignes → grille régulière + navigation collante, 3 niveaux, rubriques insécables, « prix sur place » une fois.
- R12 Do : tous les prix de donnees.json sur la ligne de leur plat.
- R13 Do : l'accueil nomme le Menu Dégustation et ses plats avec prix.
- R14 Don't : heures précises, note, distinctions « à confirmer ». Do : jours et services confirmés, heures « au téléphone ».
- R15 Do : horaires en détail sur Infos seulement, pied en une ligne ; formats fr-BE.
- R16 Do : bouton plein or « Réserver · 071 47 47 03 » (tel:), numéro géant une fois (Infos), en-tête sticky avec le logo réel, liens externes signalés, plan stylisé sur Infos.
- R17 Do : héros mobile composé à part (object-position), marque + image + CTA dans 390×844.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200×630, favicon, apple-touch, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko ; `verifier-livraison.mjs`.
- R20 (phase 3) : relecture visuelle composant par composant.
- R21 Don't : glyphes ↗ → ✓ ☎ ✉ ★ ; Do : une seule icône SVG inline (`Fleche.astro`).
- R22 Do : aspect-ratio + object-position explicites, aucun débordement, pas de `vw` qui casse, pas d'`overflow-x: hidden` sur html/body.

## Outils raw-skills
Retenus (5)
- **O2 Héros photo à fond perdu** : l'assiette 02 (2400 px) supporte 1350 px affichés ; le cartouche de biais chevauche son bord.
- **O3 Photo pleine largeur à mi-accueil** : 03 (2400 px) en bande 16:7, max 1600 px affichés.
- **O6 Grille complète des tarifs** : le Menu Dégustation a 4 prix fixes réels (45, 52, 22, 27 €) + supplément fromages ; c'est l'offre principale.
- **O8 Horaires en image** : services irréguliers (mer–ven midi et soir, sam soir, dim midi) ; grille jours × services sans heures ni statut (R14 : heures non confirmées).
- **O10 Pages intérieures en côte à côte** : Maison, avec la 04 (main qui dresse, 2400 px).
Écartés
- O1 Nom en affiche : le nom (14 signes, trois mots) vit dans le cartouche, pas bord à bord.
- O4 Bandeau de chiffres : pas 3 chiffres réels sûrs (notes et distinctions à confirmer).
- O5 Note et distinctions : Bib Gourmand et 13,5/20 non confirmés dans donnees.json (R14).
- O7 Plats signatures en affiche : doublon de O6 sur l'accueil ; les signatures vivent sur la carte.
- O9 Contraste d'échelle des titres : l'échelle extrême est réservée au h1.
- O11 Une section par espace : limiterait R2 (sections photo/texte alternées) ; remplacé par l'enfilade en carrousel sur Maison.
- O12 Index de carte enrichi : carte courte (4 rubriques + menu), une navigation collante suffit.

## Mouvement (R10, phase 2, d'après emil-design-eng / choreograph / improve-animations / fix-layout-shift)
Courbes : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (entrées), `--ease-io: cubic-bezier(0.77, 0, 0.175, 1)` (déplacements à l'écran). Tout est sous `@media (prefers-reduced-motion: no-preference)` ; sans JS, rien n'est caché (états cachés scopés par `.trace-on`, posé par le script). Aucune boucle.
| Moment | Élément | Délai / durée | Traitement |
|---|---|---|---|
| Entrée accueil | photo (décor de tête) | 0 / 950 ms | `clip-path inset(0 0 0 32%)` → 0 + scale 1,05 → 1 (jamais entièrement masquée : LCP) |
| | cartouche (meneur) | 120 / 850 ms | se pose : rotation 0 → -8°, 28 px de montée, fondu |
| | filet or (composant 1) | 350 / 1000 ms | tracé par `::after` (`@property --tx/--ty`) |
| | sous-titre, fil, actions | 550 et 700 / 500 ms | fondu + 8 px |
| Entrée pages intérieures | cartouche droit + h1 | 100 / 900 ms | filet tracé, h1 monte |
| Défilement | angle d'or, cartouches bas de page, page intérieure | à l'entrée | équerre qui se trace, filet qui se trace, panneau crème qui se pose (un seul niveau d'entrée par conteneur) |
| Signature | cartouche de biais de l'accueil | 600 ms ease-io | la couverture se redresse (survol / focus, et au défilement du héros : `--defil`) |
| Transition de page | `view-transition-name: cartouche` (cartouche du h1) + `entete` fixe | groupe 600 ms ; ancien contenu sort en 220 ms, nouveau entre à 280 ms | pas de superposition de deux titres |
| Carte | index collant | — | suit la lecture (`aria-current`), défile horizontalement en mobile |
Survols : boutons (fond, encre, interlettrage, pression `scale .97`), liens (soulignement décalé + couleur), nav (filet, interlettrage, couleur, 2 px), logo (opacité + 2 px), index de la carte (couleur + interlettrage).
