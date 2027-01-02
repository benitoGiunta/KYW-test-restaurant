---
name: Thaï Café Forest · Panier vapeur
colors:
  primary: "#c83428"
  ardoise: "#1a1b1d"
  ardoise-2: "#26272a"
  bambou: "#c4a06f"
  bambou-fonce: "#8a5a1c"
  riz: "#f3ede2"
  piment: "#c83428"
  encre: "#1a1b1d"
typography:
  affiche:
    fontFamily: Antonio
    fontWeight: 700
  lecture:
    fontFamily: Newsreader
    fontWeight: 400
    fontSize: 18px
rounded:
  hublot: 999px
  couvercle: 144px
  etage: 24px
spacing:
  gouttiere: 64px
  gouttiere-mobile: 20px
---

# DESIGN · Thaï Café Forest · variante raw-skills

## Implementation principles
1. L'objet (panier vapeur en bambou) est le **système** : chaque page empile des « étages » séparés par un cerclage tressé ; jamais de filet droit systématique.
2. Fond ardoise (pris des photos), un seul accent piment, le bambou en matière (tressage CSS), une section riz claire par page au moins.
3. Tout le contenu est lisible sans JS : la carte s'ouvre par `<details>` natifs ; aucune animation avancée en phase 1.
4. Faits uniquement depuis `donnees.json`, transformés par `src/data.js` (format fr-BE, casse, œ).
5. Images via `astro:assets` (`<Picture>` AVIF + WebP), largeur affichée ≤ 800 px (source 1200 / 1,5).

## Palette du lieu (R9)
| Jeton | Valeur | Tiré de |
|---|---|---|
| ardoise | #1a1b1d | fond de toutes les photos, `11-assortiment-dim-sum.webp` (850,380) = #191c1b |
| bambou | #c4a06f | cerclage du panier, `11-assortiment-dim-sum.webp` (560,330) |
| bambou-fonce | #8a5a1c | tressage ombré du panier, même photo (620,480) = #ab6e25 assombri |
| riz | #f3ede2 | riz et coupelle blanche, même photo (940,520) = #fdfbf7 cassé |
| piment | #c83428 | sauce pimentée des coupelles (même photo), rappel du bouton rouge de l'enseigne (`site-actuel/pages/menu-forest/desktop-haut.png`) |

Fonds de section : ardoise, ardoise-2, riz (3 au plus). Accent unique : piment (boutons pleins, pince). Texte piment sur riz : 5,3:1 ; riz sur ardoise : 15:1 ; bambou sur ardoise : 8,1:1 ; texte blanc sur piment : 5,0:1.

## Deux voix typographiques (R8)
- **Affiche** : Antonio 700, capitales étroites et hautes, comme les titres de rubrique de la carte en ligne de l'enseigne (« LUNCH »). Titres, numéros d'étage.
- **Lecture** : Newsreader 400, serif de texte, contraste net avec la grotesque étroite. Corps 18 px (jamais < 15 px).
- Échelle : 15 / 18 / 28 / 56 / clamp(88–200) px (5 niveaux). Un seul effet > 100 px par page, différent d'une page à l'autre (accueil : h1 sur le couvercle ; carte : numéro d'étage « 278 » ; maison : année « 2003 » ; infos : « 59 »).
- Polices auto-hébergées (`public/fonts`, 46 Ko au total), préchargées.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Cerclage** (`.cerclage`) | Bande horizontale en tressage de bambou (dégradés répétés croisés), bord haut et bas arrondis ; sépare les étages à la place des filets. Porte parfois une courte ligne de texte en capitales. | toutes |
| **Couvercle** (`.couvercle`) | Fond de titre en dôme (ellipse haute) bambou ou ardoise-2, avec cerclage à sa base : ouvre chaque page. | toutes (titre d'ouverture) |
| **Hublot** (`Hublot.astro`) | Masque rond d'image, anneau bambou de 10 à 14 px : le panier vu de dessus. | accueil, carte, maison, infos |
| **Étage** (`.etage`) | Famille de la carte ou bloc de contenu : bande pleine largeur au bord arrondi, numéro d'étage en capitales, contenu dedans ; repliable sur la carte (`details`). | carte, infos (horaires), maison |
| **Pince** (`.pince`) | Pastille ronde piment (la coupelle de sauce) qui marque vedettes et prix d'appel. | accueil, carte, 404 |

## Direction photo (R5, R6, R7)
Inventaire par script hors dépôt (PIL) : 18 photos, toutes 1200×800, studio, fond ardoise, sujet centré (point focal ~ 50 % 50 %), qualité 5 (aucune amateur). Traitement commun : aucun (studio homogène) ; recadrage rond par le hublot, ou 3:2 natif. Ratios : **1:1 (hublot)**, **3:2 (natif)**. Affichage max 800 px.

Classement (netteté, objet entier, couleur) : 11 dim sum > 01 pad thai > 08 quatuor > 16 tom yam > 06 panang > 12 luam mit > 15 popia koong > 09 masaman > 17 kang karee > 13 kio wan > 02 tom kha > 10 pad see yu > 03 kai satay > 05 mango spring rolls > 04 kanom jasmin > 14 soufflé > 07 / 18 cocktails.

| Photo | Emplacement |
|---|---|
| 11-assortiment-dim-sum | héros accueil (grand hublot, objet entier) |
| 01-pad-thai | héros carte (hublot) + accueil « préféré des Belges » |
| 08-quatuor-du-chef | héros maison |
| 16-tom-yam-koong-l | héros infos |
| 06, 09, 13, 17 | carte : étage currys (4 petits hublots) |
| 15-popia-koong | accueil + carte (signature Yves Mattagne) |
| 12-luam-mit | carte : étage croustillantes |
| 14-souffl-mango-coco | 404 |
| 02, 03, 04, 05, 10 | carte : signatures de leurs étages |
| 07, 18 | carte : étage cocktails (petit format, sujet isolé sur fond nuit) |
Aucune photo de salle ou de façade : l'accueil montre le produit (R6) ; la page infos donne adresse et liens d’itinéraire (aucun plan dessiné : révision 1, tracé sans source). R7 sans objet (photos de plats présentes).

## Do's and Don'ts (R1 à R22)
- R1 Do : cerclage, couvercle, hublot, étage, pince sur chaque page. Don't : objet réduit à une photo.
- R2 Don't : charpente héros-moitié/liste à filets/bloc/numéro géant/pied. Do : accueil = scène pleine page du panier ; forme exclusive par page (voir PLAN-SECTIONS.md).
- R3 Do : premier écran plein à 1440×900, titre sur le couvercle qui chevauche le hublot.
- R4 Do : h1 ≥ 88 px à 1440, 4 à 8 mots, le plus gros du premier écran.
- R5 Do : classement ci-dessus, max 800 px affichés, srcset ≤ 1200. Don't : filet autour d'une photo (l'anneau bambou est un masque, pas un filet de cadre), même héros sur deux pages.
- R6 Do : produit en couleur au premier écran de l'accueil.
- R7 Don't : icône SVG primitive agrandie.
- R8 Do : Antonio + Newsreader, ≥ 15 px, un effet > 100 px par page. Don't : prix plus grand que le nom.
- R9 Do : 3 fonds max, accent piment seul, tressage bambou comme matière, fonds alternés (≥ 2 changements sur l'accueil).
- R10 Do (phase 2, `src/styles/motion.css` + `src/scripts/motion.js`) : entrée = le panier se pose et son couvercle tressé se soulève (900 ms, une fois) + bouffée de vapeur unique (accueil) ; révélation au défilement = les couvercles des petits hublots se lèvent, cerclages qui se serrent, titres de section qui montent (IntersectionObserver, une fois, décalage 60 ms) ; signature = « Chercher sous les couvercles » sur la carte (filtre qui ouvre les étages concernés, surligne les noms, « Soulever tous les couvercles ») + index qui suit la lecture ; transition de page entre documents (`@view-transition`) avec le hublot de tête partagé (`view-transition-name: hublot-tete`, 560 ms, ancienne page sortie en 180 ms avant l'entrée de la nouvelle). Survols : 2 propriétés au moins dont une de forme (rayon, soulignement, padding, rotation du panier du logo, flèche qui glisse). Don't : état caché hors `html.motion` ; boucle infinie ; animation sous reduced motion.
- R11 Do : 278 lignes → familles repliables (`details`), sélection illustrée en tête, index collant (mobile compris), filtre (phase 2), < 6 000 px mobile fermée ; rubriques insécables.
- R12 Do : chaque prix sur la ligne de son plat (script de comptage).
- R13 Do : accueil nomme Pad Thai, Dim Sum Wong, Curry Découverte, Popia Koong, Lunch avec leurs prix.
- R14 Don't : affirmer la note Google, le téléphone propre à Forest, une année d'ouverture de Forest. Do : horaires sans statut calculé en phase 1.
- R15 Do : horaires en une phrase (tous les jours identiques), chaque fait à un seul endroit, format fr-BE.
- R16 Do : bouton plein piment « Réserver » (lien thai.cafe), numéro en très grand une seule fois (infos), en-tête sticky avec nom en texte HTML (logo non téléchargé), plan stylisé sur infos, pied restaurant complet + pied KYW intact.
- R17 Do : héros mobile composé (hublot au-dessus, h1, CTA dans 844 px).
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200×630 composées, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 propre, polices ≤ 60 Ko ; `verifier-livraison.mjs`.
- R20 Phase 3 : relecture visuelle composant par composant.
- R21 Don't : glyphes ↗ → ✓ ☎. Do : `Fleche.astro` SVG unique + « (nouvel onglet) ».
- R22 Do : `aspect-ratio` + `object-position` explicites, pas de `vw` qui casse, pas d'`overflow-x: hidden` sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | Retenu (adapté) | Antonio étroite = voix de la carte de l'enseigne ; h1 posé sur le couvercle. |
| O2 Héros photo à fond perdu | Écarté | Photos 1200 px : un fond perdu à 1440 violerait R5 ; le héros est un hublot ≤ 800 px. |
| O3 Photo pleine largeur | Écarté | Même limite de largeur source. |
| O4 Bandeau de chiffres réels | Retenu | Faits chiffrés sûrs : lunch 22 €, 12 h–22 h 30 tous les jours, 8 pièces Wong, 278 lignes de carte. |
| O5 Note et distinctions | Écarté | Note Google non confirmée (manques) : R14. |
| O6 Grille des tarifs | Écarté | Une seule formule (Lunch) : traitée dans le bandeau O4. |
| O7 Plats signatures en affiche | Retenu | Pad Thai, Dim Sum Wong, Curry Découverte, plats Yves Mattagne. |
| O8 Horaires en image | Écarté | Horaires identiques chaque jour : une phrase (R15). |
| O9 Contraste d'échelle des titres | Retenu | Numéros d'étage en capitales étroites. |
| O10 Intérieures côte à côte | Écarté | Remplacé par le couvercle + hublot (forme de l'objet). |
| O11 Une section par espace | Écarté | Aucune photo d'espace. |
| O12 Index de carte enrichi | Retenu | 25 familles, 278 lignes : index collant en pastilles d'étage. |

## Mouvement (phase 2, règles Emil Kowalski appliquées)
- Courbes : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` pour les entrées et survols, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` pour ce qui se déplace à l'écran (couvercle, hublot partagé). Jamais `ease-in`, jamais `transition: all`, jamais `scale(0)` (le panier se pose depuis `scale(0.96)`).
- Durées : survols 200 ms, pression `scale(0.97)` 160 ms, ouverture d'étage 260 ms ; seuls le couvercle (900 ms) et la vapeur (1,8 s, une fois) dépassent 300 ms, parce qu'ils racontent l'objet.
- Chorégraphie : un meneur (le couvercle qui se lève), le dôme du titre monte en même temps, ses lignes suivent à 60 ms d'écart ; listes révélées avec 60 ms d'écart, 4 crans au plus.
- Sans JS ou en reduced motion : aucun calque de couvercle, aucun état caché, pas de transition de page ; le filtre n'apparaît qu'avec JS (les `details` restent utilisables).

## Révision 1 (02/01/2027)
- En-tête mobile (< 52rem) sur un seul rang : nom, Réserver, menu `<details>` (64 px au lieu de 112).
- Plan SVG retiré (rues inventées) ; bandeau O4 « chiffres » remplacé par le seul lunch ; chiffres géants carte / infos / maison retirés.
- Libellés directs : la métaphore du panier reste graphique (au plus un titre).
