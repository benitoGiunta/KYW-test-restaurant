---
name: Oh la Vache ! · le totem de la chaussée de Marche
colors:
  primary: "#c8186e"
  noir: "#121212"
  lait: "#f6f4ef"
  rouge-tente: "#7d1220"
  fuchsia: "#c8186e"
  fuchsia-clair: "#f06aa6"
  gris: "#5c5c5c"
typography:
  affiche:
    fontFamily: Barlow Condensed
    fontWeight: 800
  lecture:
    fontFamily: Source Serif 4
    fontWeight: 400
rounded:
  plaque: 0px
  panneau: 18px
  bouton: 6px
spacing:
  base: 8px
  section: 112px
---

# DESIGN.md · Oh la Vache ! (variante raw-skills)

## Concept (une phrase)
Au bord de la chaussée de Marche, on reconnaît Oh la Vache ! à son **totem** : un panneau noir à tête de vache, trois plaques blanches lettrées posées de travers, et un poteau noir peint de taches de Holstein (`data/restaurants/oh-la-vache/photos/14-facade.jpg`). Le site est ce totem déplié.

## Implementation principles
1. Le totem est la grammaire : panneau noir (cadres, en-tête), plaques blanches (titres), taches (masques d'image, lisières), poteau (index, bord de scène, pied).
2. Les photos sont amateurs (smartphone, 2020) : elles passent toutes dans une tache (masque organique) qui unifie et cache les bords faibles ; aucune n'est affichée au-delà de largeur source / 1,5.
3. Le noir domine, le lait respire, le fuchsia des sets de table ne sert qu'à l'action.
4. Contenu 100 % `src/donnees.json` (copie de `data/restaurants/oh-la-vache/donnees.json`), formaté fr-BE par `src/data.ts`.
5. Statique d'abord : tout est lisible sans JS ; le seul script de phase 1 est le filtre de la carte (amélioration).

## Palette du lieu (R9)
| Jeton | Valeur | Origine |
|---|---|---|
| noir | #121212 | panneau et poteau du totem, `14-facade.jpg` |
| lait | #f6f4ef | plaques lettrées et taches du poteau, `14-facade.jpg` |
| rouge-tente | #7d1220 | éclairage de la salle sous tente, `16-tente-salle-rouge.jpg` (un seul bandeau, page maison) |
| fuchsia (accent) | #c8186e | sets de table de la terrasse, `05-terrasse-table-parasol.jpg`, `09-terrasse-tables.jpg` ; blanc sur fuchsia 5,5:1 |
| fuchsia-clair | #f06aa6 | même accent éclairci pour le texte sur noir (6,5:1) |

Fonds : noir, lait, rouge-tente (3). Accent : fuchsia (1). Matière : motif de taches du poteau (`--poteau`) et masques de taches.

## Deux voix typographiques (R8)
- **Affiche : Barlow Condensed 800, capitales.** Les plaques du totem portent des capitales étroites (« RESTAURANT GRILL / CUISINE FRANÇAISE & ITALIENNE »).
- **Lecture : Source Serif 4 400.** Contrepoint de carte de brasserie française, lisible à 17 px.
- Échelle à 5 niveaux : 17 px, 22 px, 30–50 px, 42–86 px, 43–134 px (`--t-1` à `--t-5`). Le niveau 5 (> 100 px) seulement sur le h1 de l'accueil.
- Polices auto-hébergées, sous-ensemble latin fontsource : 22 + 21 Ko = 43 Ko, préchargées.

## Composants nommés du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Plaques du totem** (`Plaque.astro`) | bandes blanches (ou noires sur lait) en capitales, empilées, inclinées de −1,6° à +1,2° | tous les h1 et h2 de toutes les pages, liste des signatures |
| **Tache du poteau** (`Tache.astro`, `--tache-a/b/c`) | masque organique des photos ; signe +/× des familles de la carte | accueil, carte, maison ; signe des familles sur la carte |
| **Poteau à taches** (`.poteau`, `--poteau`) | bande noire à taches blanches | bord droit de la scène d'accueil, index collant de la carte, bord gauche du pied (toutes pages) |
| **Panneau** (`.panneau`) | cadre noir arrondi à liseré, comme la tête du totem | appel final accueil/maison, formules de la carte, cadre de la façade (infos) |
| **Lisière** (`.lisiere`) | bord en taches entre deux fonds | accueil (entrée et sortie de la section noire) |

## Table photo → emplacement (R5, R6, R7)
Classement (qualité 1–5, inventaire `photos/index.json` + planche) : 15 entrecôte (1536 px, net, produit) > 14 façade (2048, totem entier) > 06 dessert (2048) > 13 charcuterie (1440) > 03 caprese (1440) > 17 tente lustre (1440) > 11 pergola > 04 canapés > 10 ardoise > 16 tente rouge > 02 moules > 08 nachos > 12 gin (828) > 05, 07, 09, 01.

| Photo | Emplacement | Affichage max (source/1,5) |
|---|---|---|
| 15-entrecote-frites | héros accueil (tache A, 40 vw) + vignette famille grill | 1024 px |
| 14-facade | héros infos, panneau, totem entier visible | 1365 px |
| 17-salle-tente-lustre | héros maison (tache A) | 960 px |
| 13, 03, 06, 12 | vignettes des familles de la carte (tache) | ≥ 552 px |
| 04, 16 | accueil « pelouse ou tente » | 960 px |
| 11, 10, 08, 02, 16 | sections espaces et tente (maison) | 720–960 px |
| écartées | 01 spritz (644 px, flou), 05 et 09 (doublons de 11), 07 café gourmand (doublon de 06, moins net), 00 logo (sert d'en-tête, pas de photo) | — |

Ratios : 4/5 (héros), 1/1 (vignettes), 3/4 (secondaires). Un héros par page, jamais le même. Traitement commun : masque de tache, pas de filet.

## Do's and Don'ts (R1 à R22)
- R1 Do : chaque page montre au moins plaques + poteau ; l'accueil ajoute taches et lisière. Don't : une page sans composant du totem.
- R2 Do : ouvertures propres (scène totem / tête carte à vignettes / tête maison tachée / panneau façade). Don't : la charpente héros moitié-moitié → liste → bloc photo → numéro géant.
- R3 Do : scène d'accueil pleine hauteur, titre posé sur la photo (chevauchement −18 %). Don't : vide de plus de 200 px.
- R4 Do : h1 accueil « Le grill d'Erpent, chaussée de Marche » à 8,6 vw (≥ 88 px à 1440). Don't : copier le logo en h1.
- R5 Do : table ci-dessus, srcset jusqu'à la largeur native. Don't : photo agrandie, filet autour d'une photo.
- R6 Do : entrecôte grillée en couleur dans le premier écran. Don't : objet vide.
- R7 Sans objet : photos de plats et de lieu disponibles. Don't : picto agrandi.
- R8 Do : Barlow Condensed / Source Serif 4, texte ≥ 15 px. Don't : prix plus grand que le nom du plat.
- R9 Do : 3 fonds, 1 accent, motif de taches. Don't : filet systématique entre sections.
- R10 Do (phase 2, fait) : entrée = les plaques du h1 se posent (rotation −9° → inclinaison propre, 110 ms d'écart, 620 ms, ease-out fort) et la tache de l'entrecôte s'ouvre (mask-size 62 % → 100 %) ; révélation au défilement = chaque tache s'ouvre sur sa photo, les plaques des h2 se posent (IntersectionObserver, une fois) ; interaction signature = les plaques du totem se balancent vers le pointeur (`--vent`, propriété `rotate`, souris seulement) ; le poteau défile avec la page (scroll-timeline, sans boucle) ; transition de page à élément partagé = `view-transition-name: titre` sur le h1 en plaques, 540 ms, ancien titre effacé en 180 ms avant l'apparition du nouveau (fond noir du panneau). Survols : ≥ 2 propriétés mesurées sur tous les liens (0 écart). Tout coupé sous reduced-motion. Don't : boucle infinie, ease-in, scale(0).
- R11 Do : 287 choix (révision 1 : carte complétée depuis les images) → 5 familles repliables, filtre, sélection illustrée en tête, index collant (barre horizontale en mobile), une seule famille ouverte à l'arrivée. Don't : column-count sur la carte.
- R12 Do : chaque prix sur la ligne de son plat (`prix()`), « Prix du jour » tel quel.
- R13 Do : 5 lignes nommées avec prix sur l'accueil (plaques des signatures).
- R14 Do : horaires de donnees.json seulement ; pas de statut « ouvert maintenant » (agrégateurs contradictoires au dossier). Don't : avis, note, année, chef.
- R15 Do : horaires complets sur infos seulement, une ligne dans le pied ; formules développées sur la carte seulement.
- R16 Do : action « Réserver au 0494 29 44 72 » (téléphone uniquement), numéro géant une seule fois (infos). Logo réel dans l'en-tête collant. Pied complet au-dessus du pied KYW.
- R17 Do : héros mobile composé à part (photo en haut, titre qui chevauche, CTA). Barre de nav à défilement avec fondu indice.
- R18 Do : h1 des pages intérieures sous 500 px.
- R19 Do : og 1200×630 composée, favicon, canonical, JSON-LD Restaurant, 404 de marque, `verifier-livraison.mjs`.
- R20 (phase 3) : relecture visuelle composant par composant.
- R21 Do : flèches en SVG (`Fleche.astro`, source unique). Don't : glyphes ↗ → ✓.
- R22 Do : `object-position` explicite sur chaque tache, `min-width: 0` sur les grilles, pas d'`overflow-x` sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le nom est porté par le logo réel ; le h1 dit « quoi + où » en plaques |
| O2 Héros photo à fond perdu | écarté | aucune photo assez large (façade 2048 px < 1,2 × 1440 × 2) ; la tache remplace le fond perdu |
| O3 Photo pleine largeur | écarté | sources ≤ 2048 px, qualité smartphone |
| O4 Bandeau de chiffres | écarté | aucun chiffre sûr (avis contradictoires, pas d'année) |
| O5 Note et distinctions | écarté | avis null dans donnees.json |
| O6 Grille des tarifs | **retenu** | 5 formules réelles (43,50 € à 58 €) en panneaux sur la carte |
| O7 Plats signatures en affiche | **retenu** | fondue, Tomahawk, burger Angus, croquettes crevettes grises, cocktail maison sur l'accueil |
| O8 Horaires en image | **retenu** (sans statut) | deux plages différentes semaine / week-end : tableau, week-end en fuchsia |
| O9 Contraste d'échelle des titres | **retenu** | les plaques des h2 à 3 × le corps |
| O10 Pages intérieures côte à côte | écarté | remplacé par les têtes de page propres (R2) |
| O11 Une section par espace | **retenu** | terrasse, bar, tente photographiés (maison) |
| O12 Index de carte enrichi | **retenu** | index en forme de poteau à taches, 5 familles |
