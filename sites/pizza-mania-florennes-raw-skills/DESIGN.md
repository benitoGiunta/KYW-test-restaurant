---
version: alpha
name: Pizza Mania · La toque au pinceau
description: Encre du logo sur papier chaud, un rouge tomate pour l'action ; la toque vectorisée du logo sert de masque, de séparateur, de cadre et de repère.
colors:
  primary: "#151311"
  secondary: "#fbf6ec"
  tertiary: "#b3281b"
  neutral: "#efe6d4"
  on-primary: "#fbf6ec"
  on-tertiary: "#ffffff"
typography:
  display:
    fontFamily: Kaushan Script
    fontSize: 9rem
    fontWeight: 400
    lineHeight: 0.9
  headline:
    fontFamily: Kaushan Script
    fontSize: 3.5rem
    fontWeight: 400
    lineHeight: 1
  title:
    fontFamily: Figtree
    fontSize: 1.5rem
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: Figtree
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: Figtree
    fontSize: 0.9375rem
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.06em
rounded:
  none: 0px
  pill: 999px
spacing:
  xs: 0.5rem
  sm: 1rem
  md: 2rem
  lg: 4rem
  xl: 8rem
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    rounded: "{rounded.pill}"
    padding: 1rem
  button-secondary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
    padding: 1rem
---

# DESIGN · Pizza Mania (Florennes) · raw-skills

## Overview
Concept : *le coup de pinceau de la toque Pizza Mania dessine tout le site.* Objet directeur : la toque du logo réel (`data/restaurants/pizza-mania-florennes/photos/01-logo.png`), vectorisée (potrace) dans `src/assets/traces.js`. Stratégie R7 (aucune photo de plat ni de lieu) : **système typographique fort + illustration d'auteur d'une seule technique**, le trait de pinceau du logo, jamais de formes primitives.

## Implementation principles
1. Tout part de deux tracés réels (`toque`, `signature`) : aucune autre illustration.
2. Encre sur papier : la page est claire par défaut, l'encre sert aux scènes, le rouge tomate à l'action.
3. La carte se lit en Figtree, jamais en script ; le script ne sert qu'aux titres (une taille extrême par page).
4. Zéro JS nécessaire : familles de carte en `<details>`, index en ancres, tout visible sans animation.
5. Données uniquement depuis `donnees.json`, normalisées dans `src/data.js` (casse, œ, fr-BE).
6. Chemins internes via `import.meta.env.BASE_URL`.

## Colors
Palette tirée du lieu (R9) :
| Rôle | Valeur | Origine |
|---|---|---|
| Encre (primary) | `#151311` | noir du trait, `photos/01-logo.png` |
| Papier (secondary) | `#fbf6ec` | blanc du logo, réchauffé |
| Tomate (tertiary, accent unique) | `#b3281b` | « base sauce tomate » de 39 pizzas sur 40 (`donnees.json`, carte) ; blanc sur tomate 6,3:1 |
| Farine (neutral) | `#efe6d4` | fond de section secondaire |

Fonds de section : papier, encre, tomate (3 au plus). Matière : grain papier (bruit SVG en `background-image`, opacité 0,06) + trait de pinceau aux bords francs.

## Typography
Deux voix (R8), justifiées par le logo :
- **Affiche : Kaushan Script 400** — brosse italique, parente directe de la graphie « Pizza Mania » du logo. Titres seulement. 34 Ko.
- **Lecture : Figtree 400–700** (variable) — grotesque ronde et nette, contraste maximal avec la brosse ; carte, prix, infos. 20 Ko.
- Total 54 Ko ≤ 60 Ko, woff2 auto-hébergés et préchargés.
- Échelle (5 niveaux) : 1,0625 rem (corps) · 1,5 rem (titre de plat / famille) · 2,5–3,5 rem (titres de section, script) · 5–6 rem (titres de page) · 9 rem+ (un seul effet extrême par page, différent d'une page à l'autre).
- Prix en Figtree 700 chiffres tabulaires, jamais plus grands que le nom du plat.

## Composants du système de l'objet (R1)
| Composant | Ce que c'est | Pages |
|---|---|---|
| **Calotte** | Silhouette entière de la toque, en masque ou en aplat, qui contient le nom ou une scène | accueil (scène pleine page), 404 (toque entière), infos (bloc d'accès), la maison (grande citation) |
| **Coup de calotte** | Recadrage du seul trait supérieur de la toque (viewBox 56 2 298 82) : séparateur de section dessiné à la place d'un filet | toutes les pages |
| **Plis** | Recadrage des plis verticaux de la toque (viewBox 80 110 200 110) : cadre des rubriques de carte et des prix vedettes | carte (sélection, familles), accueil (plats nommés) |
| **Repère-toque** | Toque entière à 1,25 em, unique picto du site : marqueur d'index de la carte, puce des horaires | carte (index), infos, pied |
| **Signature** | Tracé « Pizza Mania » du logo, en SVG coloré : logo de l'en-tête et du pied | toutes les pages |

## Direction photo (R5, R6, R7)
Inventaire (script hors dépôt) : une seule image, `01-logo.png`, 465 × 320, logo noir sur blanc, qualité 3/5, point focal : la toque (centre haut).
| Photo | Rang | Emplacement | Affichage max |
|---|---|---|---|
| `01-logo.png` | 1 | **non affichée en bitmap** : vectorisée, elle sert tous les composants | vecteur, sans limite |
| Bandeau pizza du site actuel | écartée | aucune | photo de stock Takeaway, pas le lieu |

- R6 : aucune photo de pizza existante ; le héros montre le produit **par les mots** (plats réels et prix en composition) et la toque entière. Aucun objet vide, aucune photo floue.
- Ratios fixés pour les composants : 298:214 (toque entière), 298:82 (coup de calotte), 200:110 (plis).
- Traitement commun : trait plein, encre ou tomate, jamais de dégradé.

## Do's and Don'ts (socle R1 à R22)
- R1 Do : les 5 composants ci-dessus sur chaque page ; la toque entière visible sur l'accueil. Don't : motif de pizza générique (tranche, olive, basilic).
- R2 Don't : la charpente « nom géant + moitié photo → liste à filets → bloc photo/texte → numéro géant → pied ». Do : une scène pleine page sur l'accueil, une forme exclusive par page (voir PLAN-SECTIONS.md).
- R3 Do : premier écran 1440 × 900 rempli par la calotte et le titre qui se chevauchent ; aucun vide > 200 px.
- R4 Do : h1 ≥ 88 px à 1440, le plus gros texte du premier écran, « quoi + où ».
- R5 Do : table photo ci-dessus ; Don't : filet autour d'une image.
- R6 Do : produit nommé et toque dans le premier écran.
- R7 Do : stratégie typographique + trait d'auteur ; Don't : icône SVG primitive agrandie ; au plus 6 pictos (un seul : le repère-toque).
- R8 Do : Kaushan / Figtree ; corps ≥ 15 px ; un seul effet > 100 px par page.
- R9 Do : 3 fonds (papier, encre, tomate), 1 accent, alternance ≥ 2 changements sur l'accueil ; changements de section dessinés par le coup de calotte.
- R10 Do (fait en phase 2, `src/styles/mouvement.css` + `src/scripts/mouvement.js`, courbes Emil Kowalski `--ease-out` / `--ease-in-out`) : entrée = coup de pinceau `clip-path` sur la toque de scène (1 s), panneau du titre qui monte (280 ms de décalage), second coup de pinceau tomate sur « place Baurain » ; révélation au défilement = les plis se dressent (`scale` vertical, `animation-timeline: view()`, texte jamais masqué) ; interaction signature = une toque tomate se pose sur le plat visé de l'affiche (souris fine) ; transition de page entre documents, éléments partagés `toque-tete` (toque d'ouverture) et `titre-tete` (h1), 560 ms, ancienne page effacée avant l'entrée de la nouvelle ; survols à 2 propriétés mesurés sur tous les liens. Don't : boucle infinie, animation sans `html.motion`, `transition: all`. Reduced motion : `html.motion` absent, `@view-transition { navigation: none }`.
- R11 Do : 75 lignes → familles repliables `<details>`, sélection illustrée en tête, index collant (aussi en mobile), filtre (phase 2), < 6 000 px mobile à l'ouverture ; 3 niveaux (vedette, signatures, reste).
- R12 Do : les 75 prix sur la ligne de leur plat.
- R13 Do : l'accueil nomme au moins 3 plats avec prix.
- R14 Don't : afficher 7 jours sur 7 (les jours divergent entre sources) ; Do : « chaque soir de service, 17 h 30 – 22 h » + jours consultables sur la page de commande.
- R15 Do : chaque fait développé une seule fois ; horaires en phrase ; fr-BE (17 h 30, 11,00 €).
- R16 Do : action principale « Commander en ligne » (Takeaway) en tomate pleine ; numéro en très grand une seule fois (page infos) ; CTA collant en mobile ; liens externes signalés ; pas de plan dessiné sur infos (adresse, lien OpenStreetMap, toque) ; pied complet au-dessus du pied KYW.
- R17 Do : héros mobile composé à part (marque, toque, CTA dans 390 × 844).
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200 × 630, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque ; `verifier-livraison.mjs`.
- R20 Do : relecture visuelle composant par composant (phase 3).
- R21 Don't : aucun glyphe ↗ → ✓ ☎ ; Do : composant `Fleche.astro` unique.
- R22 Do : aucun `object-fit` sans `object-position` ; aucun débordement ; pas de `overflow-x: hidden` sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | **retenu** | « Pizza Mania » est court ; en brosse il prolonge la signature du logo (accueil, scène pleine page). |
| O7 Plats signatures en affiche | **retenu** | 5 spécialités réelles (la Mania, Maredsous, del mondo…) : accueil, en grand corps dans les plis. |
| O9 Contraste d'échelle des titres | **retenu** | direction typographique (R7) : titres en script ≥ 3 × le corps. |
| O12 Index de carte enrichi | **retenu** | 10 familles, 75 lignes : index collant avec le repère-toque. |
| O5 Note en clair | **retenu** | note réelle 4,5/5 sur 92 avis Takeaway, avec des extraits réels (la maison). |
| O2 Héros photo | écarté | aucune photo du lieu. |
| O3 Photo pleine largeur | écarté | aucune photo. |
| O4 Bandeau de chiffres | écarté | seuls 2 chiffres sûrs (note, nombre de pizzas) : pas assez pour un bandeau. |
| O6 Grille des tarifs | écarté | pas de formule ni de buffet ; un seul menu (Mini Mania). |
| O8 Horaires en image | écarté | jours contradictoires entre sources (R14). |
| O10 Côte à côte | écarté | pas de photo pour la page maison. |
| O11 Une section par espace | écarté | aucun espace photographié. |

## Révision 1
- Toque de scène en teinte claire entre 901 et 1699 px (le titre la croise) ; noire ailleurs.
- Familles : grille 5 × 2 (accueil) et index sur deux lignes dès 901 px.
- Plan dessiné retiré : rues inventées lues comme un vrai plan.
- En-tête mobile : signature « Pizza Mania » à la place de la petite toque.
