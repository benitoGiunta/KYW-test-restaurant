---
name: Chez Rouge · raw-skills
colors:
  rouge-table: "#B3121B"
  rouge-logo: "#D43C2E"
  papier: "#FAF6EE"
  encre: "#1B1714"
  bois: "#7A4B2A"
  blanc: "#FFFFFF"
typography:
  affiche:
    fontFamily: Lilita One
    fontWeight: 400
  lecture:
    fontFamily: IBM Plex Mono
    fontWeight: 400
  lecture-forte:
    fontFamily: IBM Plex Mono
    fontWeight: 600
rounded:
  feuille: 2px
  bouton: 999px
spacing:
  gouttiere: 24px
  section: 96px
---

# DESIGN.md · Chez Rouge (raw-skills)

## Overview
Concept : **la feuille de menu de Chez Rouge posée sur la table rouge**. Le site est cette feuille : papier blanc légèrement de biais, façade dessinée au trait, double filet rouge des assiettes. Objet directeur : `data/restaurants/chez-rouge/photos/16-plat-asperges-menu-fond-rouge.jpg`.

## Implementation principles
1. Toute page commence par une scène où la feuille ou la table rouge est visible (R1).
2. Le rouge est un fond de table (grandes surfaces), jamais une couleur de texte courant sur papier sauf titres et prix (contraste 6,4:1).
3. La voix d'affiche (Lilita One, arrondie comme le lettrage au feutre du logo) ne sert qu'aux titres ; tout le reste parle en mono (IBM Plex Mono, comme la typo du site actuel et du menu imprimé).
4. Les photos de plats sont vues de dessus : elles vont dans le masque d'assiette (rond, double filet) ou en portrait 2:3 à fond perdu, jamais dans une carte arrondie.
5. Aucune donnée hors `donnees.json`. Ce qui manque est omis.
6. Sans JS, tout est lisible ; le mouvement (phase 2) ne fait que poser la feuille sur la table.

## Colors (palette du lieu, R9)
| Jeton | Valeur | Source | Usage |
|---|---|---|---|
| rouge-table | #B3121B | table laquée, `21-cocktail-fond-rouge.jpg` et `16-…` (mesure #9D0408 à l'ombre, éclaircie) | fond de scène, bouton plein, titres et prix sur papier |
| rouge-logo | #D43C2E | `05-logo.jpg` (moyenne des pixels rouges) | logo, double filet, décor seulement (pas de texte) |
| papier | #FAF6EE | papier du menu (16) | fond de feuille et de section claire |
| encre | #1B1714 | trait du dessin de façade (04) | texte, fond sombre (1 bandeau) |
| bois | #7A4B2A | tables en bois (11, 12, 13) | matière : grain du fond de pied seulement |
Contrastes : blanc sur rouge-table 6,4:1 ; rouge-table sur papier 6,0:1 ; encre sur papier 16:1. Au plus 3 fonds de section : papier, rouge-table, encre. Accent unique : rouge-table.
Matière : grain de papier (bruit SVG très léger) sur la feuille ; rouge laqué uni sur la table.

## Typography (R8, web-typography)
- Voix d'affiche : **Lilita One** 400 (rondeur et graisse du lettrage manuscrit du logo et du store). Titres h1 (88 à 168 px), h2 (40 à 72 px).
- Voix de lecture : **IBM Plex Mono** 400 / 600 (typo mono du site actuel et de l'impression du menu). Corps 17 px, petit corps 15 px minimum.
- Échelle (5 niveaux) : 15 · 17 · 24 · 48–72 · 88–168 px. Un effet > 100 px une seule fois par page, différent d'une page à l'autre.
- Prix en mono 600, jamais plus grands que le nom du plat. Interlignage 1,55 en mono, 0,95 en affiche.
- Polices auto-hébergées (`public/fonts`), latin, 3 fichiers, 40,9 Ko au total, préchargées.

## Components (système de l'objet, R1)
| Composant | Forme | Pages |
|---|---|---|
| **Feuille** (`.feuille`) | papier #FAF6EE incliné de −1,2° à 1,5°, ombre portée courte, marge intérieure de menu imprimé, logo ou titre en tête | accueil (menu du moment), carte (la carte entière), maison (coupures de presse), infos (horaires), 404 |
| **Table** (`.table`) | fond rouge laqué plein, sur lequel on pose feuille, assiette ou photo | accueil (scène d'ouverture), carte (fond de la feuille), infos (bande réservation), 404 |
| **Double filet** (`.filet`) | deux traits rouge-logo de 2 px et 1 px séparés de 4 px, comme le bord des assiettes ; sert de séparateur de rubrique et de cadre rond | toutes les pages |
| **Assiette** (`.assiette`) | image ronde dans un anneau blanc cerclé du double filet ; reçoit les photos de dessus | accueil, carte, 404 |
| **Trait** (`.trait`) | dessin de façade au trait (`04-facade-dessin.jpg` détouré) : scène finale de l'accueil et plan d'accès de la page infos | accueil, infos, maison (pied d'histoire) |

## Images (design-imagery-photography, R5 à R7)
Classement (qualité index.json + œil) : 07 (5) > 16 (5) > 11 (5) > 12 (5) > 21 (5) > 09, 10, 08, 18, 14, 22, 23, 13 (4) > 15, 17, 19 (4, doublons) > 20 (3) > 06 (2, scan).
Ratios : 2:3 portrait (format source de presque toutes les photos), 1:1 rond (assiette), 4:3 (os à moelle).
Traitement commun : aucun filtre (photos professionnelles homogènes) ; jamais de filet autour d'une photo rectangulaire ; affichage ≤ largeur source / 1,5 (1 714 → 1 142 px max, 1 600 → 1 066 px).

| Photo | Emplacement | Taille affichée max à 1440 |
|---|---|---|
| 07-facade-terrasse | héros accueil (meilleure photo du lieu) | 620 px |
| 16-plat-asperges-menu-fond-rouge | héros carte (l'objet directeur en entier) | 460 px |
| 11-plat-saucisse-puree | carte, signature « Saucisse - purée » (assiette) | 360 px |
| 12-plat-frites-allumettes | accueil, assiette de la feuille « menu du moment » | 380 px |
| 21-cocktail-fond-rouge | accueil, bande bar (pleine hauteur) | 560 px |
| 09-cuisine | héros maison (côte à côte) | 600 px |
| 10-salle-bouteilles | maison, la salle | 460 px |
| 08-equipe-porte | maison, l'équipe (sans nommer les personnes sur la photo) | 420 px |
| 18-dressage-tartare | maison, fait maison | 380 px |
| 14-plat-poisson | carte, plats (ambiance, alt descriptif) | 320 px |
| 22-cocktail-main | carte, à boire | 320 px |
| 06-presse-le-vif | maison, coupure Vif (petit, lien vers l'article) | 260 px |
| 23-os-moelle | 404, assiette | 320 px |
| 13-table-plat-salade | infos, table dressée en tête de la page | 420 px |
Écartées : 15 et 17 (gros plans de 14 et 16, doublons), 19 et 20 (tartare répété, 20 en qualité 3), 04 et 05 employés en composants (trait, logo) et non en photos.
R7 : sans objet (photos de plats et du lieu disponibles).

## Do's and Don'ts (socle R1 à R22)
- R1 Do : feuille, table, double filet, assiette, trait sur chaque page. Don't : un décor qui marcherait pour un autre bistrot.
- R2 Do : ouverture propre à chaque page (scène table + façade ; feuille-carte ; côte à côte cuisine ; trait-plan). Don't : la charpente « héros moitié-moitié → liste à filets → photo/texte → numéro géant → pied en colonnes ».
- R3 Do : premier écran plein, titre et photo qui se chevauchent. Don't : demi-largeur vide.
- R4 Do : h1 ≥ 88 px à 1440, phrase « quoi + où ». Don't : copier le logo en h1.
- R5 Do : meilleure photo au plus grand emplacement, srcset jusqu'à la largeur native. Don't : filet autour d'une photo, même photo en héros sur deux pages.
- R6 Do : façade rouge en héros d'accueil. Don't : objet vide ou flou en grand.
- R7 Do : sans objet. Don't : icône SVG primitive agrandie.
- R8 Do : Lilita One + IBM Plex Mono, texte ≥ 15 px, AA. Don't : prix plus grand que le plat.
- R9 Do : papier / rouge / encre, alternance ≥ 2 changements sur l'accueil, grain de papier. Don't : filet horizontal systématique entre sections.
- R10 Do (phase 2) : entrée « la feuille se pose », révélation des rubriques au défilement, survol en double filet, transition de page sur le titre (`view-transition-name`). Don't : animation sans `prefers-reduced-motion`.
- R11 Do : 14 lignes → une seule feuille, sans sous-navigation, rubriques insécables. Don't : `column-count` sur toute la carte.
- R12 Do : tous les prix, sur la ligne du plat. Don't : prix arrondi ou inventé.
- R13 Do : 4 plats réels avec prix sur l'accueil (feuille « menu du moment »).
- R14 Do : lundi et dimanche « bar ouvert, cuisine fermée ». Don't : pastille « ouvert » sans calcul ; « à confirmer » visible.
- R15 Do : horaires complets sur infos seulement, une ligne au pied ; fr-BE (12 h, 14 h 30, 23 €). Don't : répéter le même fait développé sur deux pages.
- R16 Do : bouton plein rouge « Réserver une table » ; numéro géant une seule fois (infos) ; logo réel en en-tête ; liens externes signalés (SVG + « nouvel onglet »). Don't : deux CTA principaux dans un même écran.
- R17 Do : héros mobile composé à part (object-position explicite). Don't : titre coupé au pli.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200×630 composé, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 propre, polices woff2 ≤ 60 Ko. Contrôle : `verifier-livraison.mjs`.
- R20 Do (phase 3) : relecture composant par composant à 1440 et 390.
- R21 Don't : aucun glyphe ↗ → ✓ ☎ ★ ; flèches en SVG inline (`Fleche.astro`, une seule source).
- R22 Do : `aspect-ratio` + `object-position` explicites sur toute image recadrée ; débordements gérés par conteneur. Don't : `overflow-x: hidden` sur html/body, largeur en `vw` calculée en JS.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O2 Héros photo à fond perdu | retenu | 07 (façade, store rouge, 1 656 px) est la meilleure photo ; adresse lisible dans le premier écran. |
| O7 Plats signatures en affiche | retenu | carte courte : 4 plats réels sur la feuille de l'accueil, nom en grand, prix. |
| O10 Pages intérieures en côte à côte | retenu | maison : 09 cuisine, cuisine ouverte sur la salle. |
| O5 Note et distinctions en clair | retenu | Vif Weekend 4 étoiles sur 5, G&M H!P of the Year 2027 Wallonie : réels, dans `presse`. |
| O8 Horaires en image | retenu | horaires irréguliers (bar 7 jours, cuisine 5 jours, 2 services) : grille jours × services ; aucun statut calculé. |
| O1 Nom en affiche | écarté | le logo manuscrit est déjà le nom ; le copier en géant viole R4. |
| O3 Photo pleine largeur | écarté | toutes les photos sont en portrait 2:3 ; une seule paysage (23) trop petite pour 100 vw. |
| O4 Bandeau de chiffres | écarté | pas 3 chiffres réels sûrs (année d'ouverture et couverts inconnus). |
| O6 Grille des tarifs | écarté | pas de menu ni de formule. |
| O9 Contraste d'échelle des titres | écarté | redondant avec l'affiche Lilita, risque de > 100 px répétés. |
| O11 Une section par espace | écarté | pas de photo de la salle vide ni de la terrasse seule. |
| O12 Index de carte enrichi | écarté | 14 lignes : R11 interdit la sous-navigation. |
Skills du socle D (Refero, design.md lint/export, web-typography, Emil Kowalski) : non téléchargées dans cette session (refus du mode auto) ; règles de web-typography appliquées de métier (mesure 60–75 caractères, échelle, interlignage).

## Motion (phase 2, R10)
Tout l'état animé vit sous `html.motion` (posée par un script inline seulement hors `prefers-reduced-motion`) ; sans JS ou en reduced-motion, le site reste dans son état statique. Aucune boucle.
| Mouvement | Forme | Fichier |
|---|---|---|
| Entrée (accueil) | la photo de façade se pose (translate + rotate −4° → 0, 0,9 s), surtitre / adresse / CTA montent en cascade (0,25 → 0,55 s), h1 monte sans fondu (LCP) | `site.css` (keyframes `poser-photo`, `monter`, `monter-net`) |
| Entrée (pages intérieures, 404) | la photo ou l'assiette d'ouverture tombe sur la table (de 9° à son angle, courbe `--atterrit`, sans rebond depuis la passe anti-slop) | `tomber` |
| Révélation au défilement | chaque feuille, assiette, coupure, plan, photo, rubrique sous le pli arrive droite et se pose de biais (rotate 0 → angle du composant) ; double filet du titre de rubrique tracé | `src/scripts/mouvement.ts` (`data-pose` → `.posee`, IntersectionObserver) |
| Signature « prendre la feuille » | souris : la feuille se redresse, se soulève (ombre longue) et suit la main (--rx/--ry ±2,5°) ; l'assiette tourne de 28° ; les lignes de plat glissent ; clavier : `:focus-within` redresse la feuille | `mouvement.ts`, `site.css` |
| Transition de page | View Transitions entre documents ; élément partagé = h1 (`view-transition-name: titre`), en-tête fixe (`entete`) ; ancien titre s'efface en 0,2 s, nouveau apparaît de 0,25 à 0,55 s (aucune superposition) ; racine : sortie 0,25 s, entrée 0,2 → 0,55 s | `site.css` |
| Survols | ≥ 2 propriétés de forme sur tous les liens : `.lien` épaisseur + décalage du soulignement, `.lien-nav` filet + montée, `.bouton` rayon + fond, logo rotation + échelle, `.numero` filet + montée | `site.css` |
CTA : bouton plein « Réserver une table » dans l'ouverture de chaque page ; le bouton d'en-tête passe en contour (action secondaire) pour garder un seul CTA principal par écran.

## Révision 1 (30/12/2026)

- En-tête mobile : « Réserver » reste visible (contour, compact, sans flèche) à 360 et 390 px.
- Héros de la carte : la feuille de menu seule, recadrée de la photo 16 (les asperges ne sont pas à la carte).
- Accueil, assiette du menu du moment : saucisse-purée (photo 11), plat de la liste. « Et pour boire » : cocktail fond rouge (photo 21) à la place du poisson.
- Réservation : lien direct vers le module Zenchef (rid 385106).
