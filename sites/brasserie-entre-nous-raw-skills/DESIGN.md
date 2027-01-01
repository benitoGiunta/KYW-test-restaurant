---
version: alpha
name: Brasserie Entre Nous — la carte écrite à la main
description: Site vitrine de la Brasserie Entre Nous (Namur), composé comme les vignettes manuscrites de sa carte (bandeau anthracite, titre au script rouge, points de suite jusqu'au prix).
colors:
  papier: "#faf8f3"
  bandeau: "#3f3f3f"
  charbon: "#1c1c1c"
  rouge: "#d8140f"
  rouge-clair: "#ff6a5c"
  encre: "#1c1c1c"
  encre-douce: "#4a4a4a"
  texte-clair: "#faf8f3"
typography:
  affiche:
    fontFamily: Kalam
    fontSize: 112px
    fontWeight: 700
    lineHeight: 0.95
  titre:
    fontFamily: Kalam
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.05
  ligne:
    fontFamily: Barlow Semi Condensed
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.3
  lecture:
    fontFamily: Barlow Semi Condensed
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
  detail:
    fontFamily: Barlow Semi Condensed
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
rounded:
  vignette: 2px
  bouton: 2px
spacing:
  point: 6px
  ligne: 16px
  section: 112px
components:
  bouton-principal:
    backgroundColor: "{colors.rouge}"
    textColor: "{colors.texte-clair}"
    rounded: "{rounded.bouton}"
    padding: 16px
  bandeau-rubrique:
    backgroundColor: "{colors.bandeau}"
    textColor: "{colors.rouge-clair}"
    padding: 16px
  vignette:
    backgroundColor: "{colors.papier}"
    textColor: "{colors.encre}"
    rounded: "{rounded.vignette}"
    padding: 24px
  scene-charbon:
    backgroundColor: "{colors.charbon}"
    textColor: "{colors.texte-clair}"
---

# Brasserie Entre Nous · DESIGN.md (raw-skills)

## Overview
Concept (R1) : **le site se lit comme la carte manuscrite de la maison.** Objet directeur : les vignettes `data/restaurants/brasserie-entre-nous/carte-img/*.png` (bandeau anthracite, titre au script rouge, lignes « nom ……… prix »). Direction complète : `DIRECTION.md`.

## Implementation principles
1. Une section = une vignette ou une scène ; le bandeau de rubrique ouvre les sections qui listent (carte, horaires, sauces).
2. Toute paire libellé / valeur (plat / prix, jour / heures, rue / numéro) passe par le composant **Points de suite** : jamais de tableau à filets.
3. Le script rouge (Kalam 700) ne sert qu'aux titres et au nom ; tout ce qui se lit (plats, prix, horaires) est en Barlow Semi Condensed.
4. Aucune donnée hors `donnees.json` (copiée dans `src/data.js`) ; ce qui manque est omis.
5. Astro statique, CSS vanilla, aucun JS nécessaire à la lecture ; mouvement en phase 2 seulement.
6. Chemins internes par `import.meta.env.BASE_URL` ; images par `astro:assets` (AVIF/WebP).

## Colors (R9)
Relevés dans `carte-img/le-coin-du-boucher.png` : bandeau `#3f3f3f` (pixel 10,10), script `#ff0000` (pixel dominant du titre), fond blanc. Le rouge pur ne tient pas l'AA sur papier : il est assombri en `rouge #d8140f` (boutons, texte rouge sur papier) et éclairci en `rouge-clair #ff6a5c` (titres sur bandeau ou charbon, grand corps). `charbon #1c1c1c` vient du fond noir du site actuel (`site-actuel/desktop-haut.png`).
Fonds de section : papier, bandeau, charbon (3 au plus). Accent : rouge. Matière : **grain de papier** (bruit SVG léger sur papier) et **trait de feutre** (soulignés manuscrits SVG).

## Typography (R8, web-typography)
- Voix d'affiche : **Kalam 700**, manuscrite, droite et lisible, choisie pour l'écriture de la carte réelle (script rouge des bandeaux).
- Voix de lecture : **Barlow Semi Condensed 400 / 600**, grotesque étroite, écho des lignes en capitales grasses de la carte (liste des sauces) ; les chiffres tabulaires alignent les prix.
- Échelle (5 niveaux) : 15 / 18 / 22 / 48 / 112+ px (h1 d'accueil clamp jusqu'à 168 px à 1440 ; h1 intérieurs ≥ 88 px). Un seul effet > 100 px par page, différent sur chaque page (accueil : h1 ; carte : h1 ; maison : le chiffre « 6 » des tartares ; infos : le numéro de téléphone).
- Polices auto-hébergées, sous-ensemble latin + français, total 59,8 Ko (≤ 60 Ko).

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Bandeau de rubrique** (`.bandeau`) | bande anthracite pleine largeur de la vignette, titre Kalam rouge clair, comme l'en-tête de chaque image de carte | accueil (sauces), carte (6 rubriques), maison (tartares), infos (horaires), 404 |
| **Points de suite** (`PointsDeSuite.astro`) | libellé, ligne pointillée qui remplit l'espace, valeur alignée à droite ; passe à la ligne proprement en mobile | accueil (plats), carte (toutes les lignes), maison (poids du boucher), infos (horaires, adresse), pied (horaires) |
| **Vignette** (`.vignette`) | feuille papier, bandeau en tête, légère ombre portée, jamais de filet | accueil (la vignette du boucher), carte (rubriques), maison, infos |
| **Trait de feutre** (`Souligne.astro`) | souligné manuscrit SVG sous un mot-clé de titre (comme « Tous nos plats sont accompagnés de : ») | chaque page (h1) |

## Table photo → emplacement (R5, R6, R7)
Inventaire (script PIL hors dépôt) : 1 fichier.
| Photo | Dimensions | Sujet | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|---|
| `hero-stock.jpg` → `src/assets/photos/grill-fumee.jpg` | 2000 × 1333 | pièce de viande grillée, fumée, poivre, romarin (banque d'images, illustrative) | 2 | héros de l'accueil seulement, scène pleine page, point focal bas-centre (`object-position: 50% 70%`) | 1333 px (largeur source / 1,5) ; au-delà, la photo reste plein cadre mais elle est assombrie et grainée, traitement commun |

Stratégie R7 (aucune photo réelle du lieu ni des plats) : **système typographique fort** tiré de la carte manuscrite, plus la seule image d'ambiance sur l'accueil, marquée « photo d'illustration ». Aucune icône en formes primitives. Ratios : 3:2 (source) et plein cadre 16:9 / 9:16 mobile. Un seul héros photo sur le site.

## Do's and Don'ts (R1 à R22)
- R1 Do : bandeau, points de suite, vignette et trait de feutre visibles dans au moins un écran de chaque page. Don't : un site qui resterait valable pour une autre brasserie.
- R2 Do : ouverture propre à chaque page, une forme exclusive par page (voir PLAN-SECTIONS.md), scène pleine page sur l'accueil. Don't : la séquence héros / liste à filets / photo-texte / numéro géant / pied en colonnes.
- R3 Do : premier écran plein à 1440×900, titre posé sur l'image. Don't : vide > 200 px dans une colonne.
- R4 Do : h1 d'accueil « quoi + où », ≥ 88 px, plus gros élément du premier écran.
- R5 Do : la seule photo au plus grand emplacement (accueil), jamais ailleurs en héros. Don't : filet autour d'une photo.
- R6 Do : le héros montre le produit (viande grillée). Don't : photo floue en grand.
- R7 Do : stratégie typographique écrite ci-dessus. Don't : icône SVG primitive agrandie ; plus de 6 pictos.
- R8 Do : Kalam / Barlow Semi Condensed, texte ≥ 15 px, AA. Don't : prix plus grand que le nom du plat.
- R9 Do : 3 fonds au plus (papier, bandeau, charbon), alternance sur l'accueil, grain de papier. Don't : filet systématique entre sections.
- R10 Do (phase 2) : entrée, révélation des points de suite au défilement, interaction signature (le trait de feutre qui s'écrit), transition de page à élément partagé (h1). Tout coupé en reduced motion.
- R11 Do : 46 lignes → grille régulière de vignettes + index collant qui suit la lecture ; 3 niveaux (vedette : le coin du boucher ; signatures : tartares et scampis en affiche ; le reste) ; rubriques insécables ; « Prix sur place » une seule fois. Don't : column-count sur la carte entière.
- R12 Do : les 45 prix de donnees.json sur la ligne de leur plat.
- R13 Do : l'accueil nomme au moins 3 plats avec prix (vignette du boucher).
- R14 Do : aucun statut « ouvert maintenant » ; Tripadvisor (non confirmé) omis ; seule l'adresse et les horaires de donnees.json. Don't : « à confirmer », « source ».
- R15 Do : horaires complets sur infos seulement (tableau, les jours diffèrent), une ligne dans le pied ; formats fr-BE (9 h 30, 13,50 €).
- R16 Do : bouton principal rouge « Réserver par téléphone » ; numéro en très grand une seule fois (infos) ; en-tête collant au nom en texte HTML ; liens externes signalés ; adresse et lien Google Maps sur infos (plan dessiné retiré en révision 1 : tracé sans source) ; pied complet au-dessus du pied KYW.
- R17 Do : héros mobile composé à part (object-position explicite), nom, image et bouton dans 390×844.
- R18 Do : h1 des pages intérieures dans les 500 premiers pixels.
- R19 Do : og 1200×630 composées, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko préchargées ; contrôle `verifier-livraison.mjs`.
- R20 Do (phase 3) : relecture composant par composant à 1440 et 390.
- R21 Do : flèches uniquement par `Fleche.astro` (SVG inline). Don't : glyphes Unicode d'icône.
- R22 Do : `aspect-ratio` + `object-position` sur l'image recadrée ; débordements traités par conteneur. Don't : `overflow-x: hidden` sur html/body, largeurs calculées en JS.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O2 Héros photo à fond perdu | **retenu** | la seule image (produit grillé, 2000 px) porte la scène d'accueil, assombrie sous le titre. |
| O5 Note et distinctions en clair | **retenu** | Google 4,4 / 301 avis dans donnees.json, en étiquette sous le titre. |
| O7 Plats signatures en affiche | **retenu** | tartares, coin du boucher, scampis et boulettes sont les spécialités déclarées. |
| O8 Horaires en image | **retenu** | jours très différents (fermeture 15 h 30, 16 h 30 ou 21 h) : grille semaine à points de suite, sans statut calculé. |
| O12 Index de carte enrichi | **retenu** | 6 rubriques : index collant en onglets de bandeau. |
| O1 Nom en affiche | écarté | le h1 dit « quoi + où » ; le nom reste dans l'en-tête. |
| O3 Photo pleine largeur à mi-accueil | écarté | pas de seconde photo. |
| O4 Bandeau de chiffres réels | écarté | un seul chiffre public sûr (note Google). |
| O6 Grille complète des tarifs | écarté | pas de formule ni de prix fixe. |
| O9 Contraste d'échelle des titres | écarté | l'échelle extrême est réservée au h1 (R8). |
| O10 Pages intérieures côte à côte | écarté | aucune photo pour la page maison. |
| O11 Une section par espace | écarté | aucun espace photographié. |

## Mouvement signé (R10, phase 2 · emil-design-eng, choreograph, fix-layout-shift)
Fichiers : `src/styles/mouvement.css`, `src/scripts/mouvement.js`, classe `html.motion` posée en tête (inline) seulement si JS + IntersectionObserver et hors `prefers-reduced-motion`. Courbes : `--ease-out cubic-bezier(0.23, 1, 0.32, 1)` (entrées), `--ease-in-out cubic-bezier(0.77, 0, 0.175, 1)` (morph), `ease` (survols). Propriétés animées : transform, opacity, translate, rotate, stroke-dashoffset, background-size (aucun décalage de mise en page). Aucune boucle infinie.

| Moment | Élément | Rôle | Départ | Durée | Mouvement |
|---|---|---|---|---|---|
| Entrée | photo de scène (accueil) | décor | 0 | 1,6 s | recul scale 1,06 → 1 |
| Entrée | h1 | meneur | 60 ms | 600 ms | fondu + montée 16 px |
| Entrée | trait de feutre du h1 (R1) | accent | 420 ms | 750 ms | le trait s'écrit (stroke-dashoffset) |
| Entrée | action / chapeau | soutien | 180 ms | 500 ms | fondu + montée 8 px |
| Défilement | points de suite de chaque vignette (R1) | objet | à l'entrée | 600 ms | tracé gauche → droite, écarts décroissants 110·log2(i+1,6) ms, 12 lignes au plus |
| Défilement | sauces (accueil) | objet | à l'entrée | 500 ms | écrites une à une |
| Signature | ligne de carte (carte, vignette de l'accueil) | interaction | survol souris / toucher | 450 ms (sortie 200 ms) | un cercle de feutre entoure le prix, les points passent au rouge |
| Lecture | index collant de la carte | état | rubrique au centre | — | rubrique lue soulignée (`aria-current`) et recentrée dans l'index |
| Page | h1 (`view-transition-name: titre-page`) | élément partagé | clic | 550 ms | le titre vole d'une page à l'autre ; ancien titre éteint en 200 ms, nouveau allumé à 250 ms : jamais deux textes lisibles superposés ; en-tête nommé, donc immobile |

Sans mouvement (choix) : en-tête et navigation (usage fréquent), vignettes elles-mêmes (une seule entrée par conteneur : ce sont leurs points qui s'écrivent), pied KYW (intact), horaires (lecture utilitaire).
Survols : chaque lien change au moins deux propriétés dont une de forme (souligné qui pousse + couleur, rotation « feutre » du nom et du bouton Appeler, bouton qui se soulève avec ombre, flèche qui glisse, épaisseur et décalage du soulignement dans le pied du restaurant, rotation du numéro géant). Le lien de la page en cours (`aria-current`) garde son état actif et ne gagne que le soulèvement.
Reduced motion : `@view-transition` et toutes les animations sont sous `prefers-reduced-motion: no-preference` ; la règle globale coupe transitions et animations ; `html.motion` n'est jamais posé : tout est écrit, le cercle de feutre apparaît sans tracé.

## Révision 1 (01/01/2027)
- Lignes signature (tartares, scampis) : trait de feutre continu sous le nom, plus de soulignement ondulé (lu comme une faute d'orthographe).
- `/infos/` : plus de plan ni de coordonnées GPS (non confirmés) ; vignette « Sur place » à côté des horaires ; bloc adresse du pied masqué sur cette page.
- `/maison/` : listes limitées aux tartares et aux pièces au poids ; accompagnements et une phrase « Sur place » (terrasse, événements privés ; la liste des services reste sur « Venir ») à la place des boulettes et scampis.
- Téléphone : nom, points et prix sur une ligne tant qu'ils tiennent.
