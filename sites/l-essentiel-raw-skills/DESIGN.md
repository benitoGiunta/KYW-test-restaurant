---
name: L'Essentiel — la signature sur le panneau
colors:
  panneau: "#26262B"
  panneau-joint: "#3A3A41"
  chaux: "#F2EDE4"
  brique: "#8E4F3D"
  laiton: "#CDB07A"
  laiton-sombre: "#765A26"
  encre: "#1E1D1C"
typography:
  affiche:
    fontFamily: Cormorant Garamond
    fontWeight: 500
  lecture:
    fontFamily: Jost
    fontWeight: 400
rounded:
  none: 0px
spacing:
  gouttiere: clamp(1.25rem, 4vw, 4rem)
---

# DESIGN.md · L'Essentiel (raw-skills)

## Implementation principles
1. Le site est une suite de **panneaux noirs** posés sur un mur de **chaux** claire, comme l'enseigne sur la façade. Tout titre important est sur un panneau ou croise un panneau.
2. Le **paraphe** doré (le trait qui souligne la signature de l'enseigne) est le seul ornement. Un paraphe souligne un mot par page ; il sert aussi de séparateur entre sections.
3. Le **joint** vertical des deux plaques du panneau est la grille : les compositions se partagent en deux plaques inégales (7/5 ou 5/7), jamais en deux moitiés égales.
4. La **brique** de la tannerie est une matière, pas un décor : un seul bandeau par page au plus, couleur brique, appareillage en relief très discret.
5. Sans JS, tout est lisible. Astro statique, `astro:assets` (AVIF + WebP), deux polices woff2 auto-hébergées (49 Ko).

## Palette (R9) tirée du lieu
| Jeton | Valeur | Origine (fichier) | Usage |
|---|---|---|---|
| panneau | #26262B | panneau de façade, mesuré #2B2B31 sur `01-facade-enseigne.jpg` | fond des panneaux, en-tête, pied |
| panneau-joint | #3A3A41 | joint entre les deux plaques, `01` | filet du joint (couture verticale) |
| chaux | #F2EDE4 | enduit et voilages, `02-salle-rideaux.jpg`, `05-salle-arche.jpg` | fond clair principal |
| brique | #8E4F3D | mur de la tannerie, `04-salle-brique.jpg` | un bandeau par page au plus (matière) |
| laiton | #CDB07A | lettres de l'enseigne, mesuré #B5A583 sur `01` (réchauffé) | **accent unique** : bouton plein, paraphe, prix sur panneau |
| laiton-sombre | #765A26 | même laiton, assombri pour la chaux | liens et prix sur fond clair |
| encre | #1E1D1C | marbre noir, `05` | texte sur chaux |

Contrastes : chaux sur panneau 13,9:1 ; laiton sur panneau 8,4:1 ; laiton-sombre sur chaux 5,6:1 ; chaux sur brique 5,9:1 ; encre panneau sur laiton (bouton) 8,4:1.
Fonds de section : panneau, chaux, brique (3 au plus). Accent : laiton.

## Deux voix typographiques (R8)
- **Affiche : Cormorant Garamond 500** (Google, OFL, woff2 latin 23 Ko). Empattements fins et contraste fort, comme le trait délié et plein de la signature manuscrite au laiton. Titres, noms de plats vedettes, citations du guide.
- **Lecture : Jost 400 à 600** (variable, 27 Ko). Géométrique et sobre, rappel des lettres d'enseigne découpées ; corps 17 px, jamais sous 15 px. Étiquettes en capitales espacées.
- Échelle (5 niveaux) : 0,9375 rem (étiquettes) · 1,0625 rem (corps) · 1,5 rem (h3) · clamp(2.25rem, 4.6vw, 4.25rem) (h2) · clamp(3.5rem, 9vw, 8.75rem) (h1, ≥ 88 px à 1440 : 129 px). Un seul effet au-delà de 100 px par page (le h1), dont la forme change d'une page à l'autre (signature soulignée, chiffre, mot isolé).

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| `Panneau` | bloc noir #26262B en deux plaques inégales séparées par un joint vertical d'un pixel `panneau-joint` ; angles vifs ; déborde volontairement d'une section sur l'autre (chevauchement) | toutes |
| `Paraphe` | trait SVG doré, une seule courbe montante de gauche à droite, épaisseur variable (tracé en deux courbes fermées), sous un mot ou entre deux sections | toutes |
| `Brique` | bandeau couleur brique avec appareillage en relief (deux dégradés répétés, rangs décalés), pour une seule section par page | accueil, carte, maison, infos |
| `Signature` | logo réel recoloré en laiton (`src/assets/logo-or.png`), en-tête et pied | toutes |
| `Fleche` | flèche SVG inline (trait 1,75, currentColor), seule source d'icônes (R21) | toutes |

## Direction photo (R5, R6, R7) — `design-imagery-photography`
Classement par qualité puis emplacement. Affichage maximal = largeur source / 1,5.

| Photo | Qualité | Largeur max affichée | Emplacement |
|---|---|---|---|
| 01-facade-enseigne (2400) | 5 | 1600 px | **héros accueil** (seul héros, objet visible en entier) |
| 04-salle-brique (2400) | 5 | 1600 px | héros maison |
| 06-salle-tulipes-persiennes (2400) | 5 | 1600 px | accueil, photo pleine largeur mi-page (O3 sans l'outil : scène salle) |
| 02-salle-rideaux (2400) | 5 | 1600 px | maison, espace « la salle aux voilages » |
| 05-salle-arche (1601 portrait) | 4 | 1067 px | maison, espace « l'arche » ; infos en petit |
| 03-salle-brique-chaises (1601 portrait) | 4 | 1067 px | accueil, plaque photo à côté des plats |
| 07-salle-table-ronde (1601 portrait) | 4 | 1067 px | héros carte (portrait dans la plaque droite du panneau) |
| 09 à 13 plats (≈1490 bandeaux) | 4 | 993 px | carte, un bandeau par rubrique ; traitement commun : recadrage serré, légère désaturation (filter: saturate(.9) contrast(1.05)) |
| 08-table-dressee (1417) | 4 | 945 px | écartée en QA : un bandeau plein écran à 1440 l'agrandissait (R5) |
| 02-salle-rideaux (2400) | — | 1600 px | aussi en bandeau de la page infos |
| 16-chambre-bois-ancien (1500) | 3 | 1000 px | maison, chambres (grand format) |
| 18-maison-hotes-jardin (700) | 4 | 700 px | maison, chambres |
| 14, 15, 17, 19, 20 | 3 | — | **écartées** : doublons de chambres en 430 px de haut, qualité 3 ; 20 montre un bon cadeau que donnees.json ne prouve pas |
| 22-logo | — | — | recoloré en laiton pour l'en-tête (Signature) |

Ratios : 3/2 (paysage), 2/3 (portrait), 24/7 (bandeaux). Un héros par page, jamais la même photo en héros deux fois. Jamais de filet autour d'une photo. Les plats ne sont jamais nommés (les photos datent de 2018 et ne correspondent pas à la carte d'hiver) : alt neutre tiré de `sujet`.

## Do's and Don'ts (socle R1 à R22)
- **R1** Do : panneau + paraphe + brique + signature sur chaque page. Don't : un site qu'on rebaptiserait en changeant les textes.
- **R2** Do : ouverture propre à chaque page (accueil : façade à fond perdu + panneau ; carte : panneau pleine hauteur + portrait ; maison : brique en grand + titre croisé ; infos : salle sous l’arche + aplat laiton ; accès par bloc adresse, sans plan dessiné). Don't : la charpente « héros / liste à filets / photo-texte / numéro géant / pied en colonnes ».
- **R3** Do : premier écran plein, titre posé sur l'image (le panneau chevauche la photo). Don't : 200 px vides dans une colonne.
- **R4** Do : h1 ≥ 88 px à 1440, « quoi + où ». Don't : copier le logo en h1.
- **R5** Do : table ci-dessus, srcset jusqu'à la largeur native. Don't : filet autour d'une photo, même héros deux fois.
- **R6** Do : façade et enseigne en couleur au premier écran. Don't : photo floue en grand.
- **R7** Sans objet (photos de lieu suffisantes) ; aucune icône primitive agrandie.
- **R8** Do : Cormorant / Jost, ≥ 15 px, 5 niveaux. Don't : un prix plus grand que son plat.
- **R9** Do : 3 fonds (panneau, chaux, brique), 1 accent laiton, matière brique. Don't : filets systématiques entre sections.
- **R10** (`src/styles/mouvement.css`, tout sous `html.motion`, posée seulement si `prefers-reduced-motion: no-preference`) : entrée = photo qui se pose (scale 1,07 → 1), joint laiton tracé puis fondu, paraphe du h1 écrit par `clip-path` ; défilement = chaque panneau se pose sur son joint (photo dévoilée depuis le joint, joint laiton), chaque paraphe séparateur s'écrit, une seule fois (IntersectionObserver) ; signature = le laiton prend la lumière (lueur radiale qui suit le pointeur sur chaque panneau noir, pointeur fin seulement) ; transition de page = `@view-transition` avec `view-transition-name: titre` sur le h1 (groupe 560 ms, ancien titre fondu en 150 ms, nouveau après 260 ms), en-tête figé ; survols à 2 propriétés mesurés sur tous les liens (pied KYW exclu).
- **R11** Carte de 16 lignes (12 plats + 4 menus) : grille régulière, navigation collante (3 rubriques + menus), vedette (les deux assiettes 90 €), signatures avec photo (bandeaux), reste. Rubriques insécables.
- **R12** Tous les prix de donnees.json sur leur ligne (suppléments compris).
- **R13** Accueil : trois menus et deux plats nommés avec prix.
- **R14** Fermetures : état calculé à la date de build (fermé jusqu'au 5 janvier 2027 au moment du build) ; aucun « à confirmer ».
- **R15** Horaires : tableau sur infos seulement, une ligne dans le pied ; format fr-BE (12 h, 21 h 30, 90 €).
- **R16** Bouton plein laiton « Réserver une table » (lien réel lessentiel.be/reservation/) ; numéro en très grand une seule fois (infos) ; en-tête sticky avec logo réel ; pied complet.
- **R17** Héros mobile composé à part (object-position de la façade sur l'enseigne).
- **R18** h1 des pages intérieures dans les 500 premiers px.
- **R19** `verifier-livraison.mjs` après build.
- **R20** Relecture visuelle en phase 3.
- **R21** Aucun glyphe Unicode d'icône : `Fleche.astro` seul.
- **R22** object-position explicite, aucune largeur en JS, pas d'`overflow-x` sur html/body.

## Outils raw-skills
Retenus (5) :
- **O2 Héros photo à fond perdu** : la façade `01` (2400 px) est la meilleure photo et montre l'objet directeur ; adresse lisible au premier écran.
- **O5 Note et distinctions en clair** : étoile Michelin 2026 et 16,5/20 Gault&Millau 2024 sont dans donnees.json ; en étiquettes sur le panneau du héros.
- **O7 Plats signatures en affiche** : les menus et deux plats à prix connus, en grand corps Cormorant sur l'accueil (R13).
- **O8 Horaires en image** : mercredi à samedi, deux services, fermetures annuelles longues : grille jours × services, aujourd'hui allumé seulement hors fermeture.
- **O11 Une section par espace** : salle aux voilages, salle de brique, arche et persiennes, et la maison d'hôtes : quatre espaces photographiés.

Écartés :
- O1 Nom en affiche : le nom est une signature manuscrite ; une grotesque bord à bord trahirait l'enseigne.
- O3 Photo pleine largeur : la scène salle `06` est utilisée, mais comme plaque du panneau, pas comme bandeau 100 vw légendé.
- O4 Bandeau de chiffres : les chiffres réels sont 2 distinctions ; un bandeau de 3-4 chiffres forcerait l'avis Google au nombre discordant.
- O6 Grille des tarifs : 4 menus seulement, déjà portés par O7.
- O9 Contraste d'échelle des titres : ferait concurrence au h1 et au paraphe.
- O10 Pages intérieures côte à côte : remplacé par le panneau en deux plaques, propre au concept.
- O12 Index enrichi : carte trop courte (16 lignes).
