---
version: alpha
name: Toque & Chez Vous · le liseré
colors:
  encre: "#171C26"
  nappe: "#F5F0E8"
  bois: "#E8DCCB"
  rose: "#F0407C"
  rose-fonce: "#B0164F"
  gris: "#5B6170"
typography:
  affiche:
    fontFamily: Cormorant Garamond
    fontWeight: 600
    fontStyle: italic
  lecture:
    fontFamily: Jost
    fontWeight: 400
rounded:
  liseré: 28px
spacing:
  gouttiere: 24px
---

# DESIGN : Toque & Chez Vous, le liseré

## Implementation principles
- Le site est taillé dans la veste du chef : fond encre (veste), couture rose (liseré), pressions, broderie.
- Le rose ne sert qu'à la couture, aux pressions et au bouton principal ; jamais en aplat de section.
- Typographie : affiche en serif italique (écho de l'écriture du logo et des titres du site actuel), lecture en géométrique (écho des capitales « CHEZ VOUS »).
- Les photos de plats restent sur leur fond d'origine (sombre ou bois), pleines, sans filet.
- Contenu complet sans JS ; animations en phase 2.

## Palette (R9)
| Jeton | Valeur | Origine |
|---|---|---|
| encre | #171C26 | veste noir bleuté, `03-chef-service.jpg` (échantillon #1a2e46 / #212733, assombri) |
| nappe | #F5F0E8 | assiette et nappe, `10-dessert-dressage.jpg` |
| bois | #E8DCCB | table en bois clair, `06-rouleaux-saumon.jpg` |
| rose (accent) | #F0407C | liseré de la veste, `02-chef-fleur.jpg` (échantillon #f84080) |
| rose-fonce | #B0164F | même rose, assombri pour le texte sur fond clair (AA) |
3 fonds : encre, nappe, bois. 1 accent : rose. Matière : sergé de la veste (grain fin SVG sur l'encre).

## Typographie (R8)
- Affiche : Cormorant Garamond 600 italique, auto-hébergée (23 Ko). Titres, noms de menus.
- Lecture : Jost 400 à 600 variable (26 Ko). Texte, étiquettes, prix.
- Échelle : 15/17 px (corps), 22 px, 36 px, 64 px, 96 à 176 px (une seule fois par page).

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Liseré** | ligne rose de 3 px qui descend le long d'une section et tourne à l'angle (rayon 28 px) pour en coudre la suivante | toutes |
| **Col** | fond encre de titre découpé en col mandarin (encoche oblique) bordé du liseré | accueil, menus, chef, cadeaux, devis |
| **Pression** | bouton-pression : anneau rose de 14 px, cœur encre ; puce des listes, index des menus, dates de la frise | toutes |
| **Broderie** | étiquette en capitales Jost espacées, rose sur encre, comme le nom brodé sur la poitrine | toutes (surtitres, prix) |

## Photos (R5, R6, R7)
Inventaire (`photos/index.json`, vérifié sur planche) : 13 photos pro, 1066×1600 à 2400×1601. Classement : 01 (2400 px, plat + geste, meilleure) > 08, 12 (1600 carrés) > 02, 05, 06, 07, 09, 10 > 03, 04, 11, 13.
Ratios : 3:2 paysage (héros), 2:3 portrait, 1:1. Traitement commun : aucun, les photos sont pro ; léger assombrissement en dégradé sous un texte.
| Photo | Emplacement | Affichage max |
|---|---|---|
| 01 sauce versée | héros accueil (plein écran) | 1600 px |
| 08 tartare | photo pleine largeur accueil (O3) + OG menus | 1066 px |
| 05 mise en bouche | vedette Menu Toque (menus) | 710 px |
| 07 assiette sauce, 09 croquette, 12 siphon | signatures (menus) | 710 px |
| 02 chef fleur | héros chef (côte à côte) | 740 px |
| 03 chef service | accueil, section chef | 710 px |
| 04 chef dressage | chef, parcours | 710 px |
| 13 Toque Box | héros cadeaux | 1066 px |
| 10 dessert, 06 rouleaux | cadeaux (paniers), devis | 710 px |
| 11 asperges | écartée : moins nette, proche de 06 |
Un héros par page, jamais le même.

## Do's and Don'ts (R1 à R22)
- R1 Do : liseré, col, pression, broderie sur chaque page. Don't : rose en aplat de fond.
- R2 Do : ouverture propre à chaque page, scène pleine page à l'accueil. Don't : héros nom + moitié photo, bande numéro géant.
- R3 Do : héros plein écran, titre posé sur la photo. Don't : vide > 200 px.
- R4 Do : h1 ≥ 88 px à 1440, phrase « quoi + où ».
- R5 Do : meilleure photo au plus grand, srcset. Don't : filet autour d'une photo.
- R6 Do : plat en couleur au premier écran (01).
- R7 Sans objet (photos disponibles). Don't : pictos agrandis.
- R8 Do : deux voix, corps ≥ 15 px, AA. Don't : prix plus grand que le nom.
- R9 Do : 3 fonds, 1 accent, grain sergé. Don't : filets systématiques.
- R10 Do : entrée (le liseré se coud), couture au défilement, pression qui s'enclenche, transition de page à titre partagé ; survols à 2 propriétés au moins ; tout coupé en reduced motion. Don't : boucle infinie, `transition: all`, `ease-in`.
- R11 Do : 25 lignes, grille régulière + index collant ; 3 niveaux (Menu Toque, signatures illustrées, reste). « Sur devis » une fois.
- R12 Do : chaque prix connu sur sa ligne (fêtes, atelier, paniers, Toque Box).
- R13 Do : 3 plats réels nommés sur l'accueil.
- R14 Do : le menu des fêtes 2026, passé, n’est plus affiché (révision 1, finding F0-1 : un site statique ne doit pas dépendre de la date de build pour retirer une offre) ; atelier : seule la session de fin janvier. Don’t : horaires.
- R15 Do : un fait à un seul endroit ; frise 2011, 2022, 2025 ; une grande citation (titre L'Avenir).
- R16 Do : bouton plein rose « Demander un devis » (celui de l'en-tête est en contour, pour rester seul plein à l'écran) ; numéro en très grand une seule fois (page Devis) ; logo réel en en-tête sticky ; liens externes signalés.
- R17 Do : héros mobile composé (object-position explicite), CTA au premier écran.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og, favicon, canonical, JSON-LD, 404, polices ≤ 60 Ko.
- R20 Do : relecture composant par composant (phase 3).
- R21 Do : flèches en SVG inline (composant Fleche). Don't : glyphes Unicode.
- R22 Do : aspect-ratio + object-position sur toute image recadrée ; pas d'overflow-x sur html/body.

## Outils raw-skills
Retenus :
- O2 Héros photo à fond perdu : 01 fait 2400 px, plat et geste du chef.
- O3 Photo pleine largeur à mi-accueil : 08, tartare tenu à deux mains, carré 1600 px.
- O7 Plats signatures en affiche : menus réels nommés (Œuf parfait, raviole de homard, coucou de Malines).
- O10 Pages intérieures en côte à côte : page Chef, portrait 02.
- O12 Index de carte enrichi : index collant des familles, marqueurs en pression.
Écartés :
- O1 Nom en affiche : nom long avec esperluette, le logo dessiné le porte mieux.
- O4 Bandeau de chiffres : pas 3 chiffres réels (aucun prix de menu, aucune note).
- O5 Note et distinctions : aucune note publique.
- O6 Grille des tarifs : tout est sur devis.
- O8 Horaires en image : pas d'horaires.
- O9 Contraste d'échelle des titres : déjà porté par le h1 et le col ; un second effet d'échelle saturerait.
- O11 Une section par espace : pas de salle propre (service chez le client).

## Mouvement (phase 2, R10)
Courbes et durées d'Emil Kowalski (emil-design-eng, choreograph) : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` pour entrer, `--ease-io: cubic-bezier(0.77, 0, 0.175, 1)` pour ce qui se déplace à l'écran ; survols 160 à 250 ms ; appui de bouton `scale(.97)` en 120 ms.
| Moment | Ce qui bouge | Rôle |
|---|---|---|
| Entrée (accueil) | photo 01 se pose (scale 1,06 → 1, 1,1 s) ; **le liseré se coud** : descend puis tourne à l'angle (`clip-path`, 950 ms) ; broderie, h1, chapô, actions montent avec des écarts décroissants (260, 380, 560, 660 ms) | séquence d'entrée |
| Entrée (pages intérieures) | même couture du liseré d'ouverture, h1 et chapô montent, photo en fondu | séquence d'entrée |
| Défilement | le liseré court le long de chaque **Col** (tracé `pathLength`) ; la frise du chef se coud de haut en bas et ses pressions se ferment une à une ; le portant des cadeaux se tend et les étiquettes s'y accrochent (balancement unique) ; le liseré du pied se coud | révélation liée à l'objet (IntersectionObserver, une seule fois) |
| Signature | l'index collant des menus suit la lecture : la **pression** de la famille lue s'enclenche (cœur rose, rebond 280 ms) ; au survol d'un lien à pression, elle se ferme | interaction tirée de la veste |
| Navigation | transition de page native (`@view-transition`), **h1 partagé** (`view-transition-name: titre`) : l'ancien titre sort en 160 ms, le groupe glisse en 440 ms, le nouveau entre à 200 ms (aucun chevauchement des deux textes) ; l'en-tête ne bouge pas | transition à élément partagé |
Sans JS : `html.motion` absent, tout est cousu et visible. Reduced motion : `@view-transition { navigation: none }` et toute animation coupée.
