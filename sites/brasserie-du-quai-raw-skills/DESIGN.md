---
name: La Brasserie du Quai · le casier
colors:
  nuit: "#1f3649"
  nuit-profond: "#13222f"
  chene: "#d3bda1"
  ivoire: "#f5f0e7"
  encre: "#15212c"
  fauve: "#8a5a1c"
  laiton: "#b3813b"
typography:
  affiche: { fontFamily: Gambetta, fontWeight: 500, note: "serif d'affiche, noms et titres" }
  lecture: { fontFamily: Switzer, fontWeight: "400 600", note: "capitales espacées du logo, texte courant" }
---
# DESIGN.md · La Brasserie du Quai · raw-skills

## Implementation principles
- Astro statique, CSS vanilla ; tout le contenu est lisible sans JS (les familles de la carte sont des `<details>` natifs).
- Jetons dans `src/styles/global.css` (`:root`), composants de l'objet dans `src/components/`, données dans `src/data.ts`, lues depuis `data/restaurants/brasserie-du-quai/donnees.json` au build.
- Images par `astro:assets` (`<Picture>` AVIF/WebP), largeur affichée ≤ largeur source / 1,5, srcset jusqu'à la largeur native.
- Le meuble se dessine en CSS (bordures, dégradés, ombres internes), jamais par une image de bois.

## Palette du lieu (R9)
| Jeton | Valeur | Source |
|---|---|---|
| nuit | #1f3649 | fond des casiers du bar, `11-bar.jpg` (relevé #244157) |
| nuit-profond | #13222f | fond de la niche, `16-deco-machine-a-ecrire.jpg` (relevé #0f1b22) |
| chene | #d3bda1 | montants de chêne du bar, `11-bar.jpg` (relevé #d3bda1) |
| ivoire | #f5f0e7 | murs et nappes, `14-table-dressee.jpg` |
| fauve (accent unique) | #8a5a1c | cuir des banquettes, `18-salle-banquette-longue.jpg` (relevé #996823, assombri pour l'AA) |
| laiton | #b3813b | or du logo, `00-logo.svg` (décor et étiquettes sur nuit seulement) |
Fonds de section : ivoire, nuit, chêne (au plus 3). Accent : fauve. Matière : le fil du chêne (dégradé répété très fin sur les montants) et la profondeur de niche (ombre interne haute). Contrastes : ivoire/encre 15,9:1 ; ivoire sur nuit 11,6:1 ; blanc sur fauve 5,9:1 ; encre sur chêne 10,1:1 ; laiton sur nuit 4,1:1 (grands textes et étiquettes ≥ 18,66 px gras seulement).

## Typographie (R8)
- Voix d'affiche : **Gambetta** 500, serif à contraste, pour le nom, les titres et les noms de plats vedettes. Justification : le site actuel n'a qu'une sans ; l'enseigne « brasserie classique » et la carte aux intitulés soignés (« en belle vue », « meunière ») appellent une serif de menu.
- Voix de lecture : **Switzer** 400/600 ; les étiquettes en capitales espacées reprennent l'interlettrage du logo BQ.
- Échelle à 5 niveaux : 17 px (corps) · 22 px (h3, noms de plats) · 32–52 px (h2) · 48–88 px (h1 intérieur) · 56–150 px (h1 d'accueil, seul effet > 100 px de l'accueil ; sur Infos, seul le numéro de téléphone dépasse 100 px).
- Polices auto-hébergées woff2 : gambetta-500 (19,6 Ko) + switzer-400 (16,3 Ko) + switzer-600 (19,2 Ko) = 55,1 Ko, préchargées.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| `Casier` | cadre de chêne épais (montants 12 px, fil du bois), fond nuit, ombre interne haute : la niche. Reçoit une photo (masque) ou un texte. | accueil (scène, écailler), carte (sélection), maison (espaces, niches), infos (plan), 404 |
| `Rayonnage` | grille dont les gouttières sont des montants de chêne ; chaque cellule est un casier | accueil (scène pleine page), carte (index des familles), maison (mur des niches), infos (horaires par saison) |
| `Tablette` | séparateur : planche de chêne avec chant et ombre portée, qui ferme une section comme une étagère | toutes les pages |
| `Etiquette` | plaque de laiton (capitales espacées Switzer 600) posée sur un montant : rubrique, prix vedette, repère | toutes les pages, en-tête compris |

## Direction photo (R5, R6, R7)
Skill `design-imagery-photography`. Inventaire par script (PIL, hors dépôt). Ratios fixés : **3:2** (salles, terrasse), **4:5** (plats, niches verticales), **1:1** (banc d'écailler). Un héros par page. Traitement commun des photos Instagram (640 px) : petit format, légère saturation réduite, jamais au-delà de 420 px d'affichage.

| Rang | Photo | Qualité | Largeur max affichée | Emplacement |
|---|---|---|---|---|
| 1 | 05-terrasse-meuse.jpg (1500) | 4, la Meuse | 1000 | héros de l'accueil (grand casier) |
| 2 | 07-salle-baies-vitrees.jpg (1500) | 4 | 1000 | héros de la maison |
| 3 | 11-bar.jpg (1500) | 4, l'objet directeur | 1000 | maison, espace « le bar » |
| 4 | 16-deco-machine-a-ecrire.jpg (1004) | 3, niche entière | 669 | maison, mur des niches |
| 5 | 01-huitres.jpg (720) | 4 | 480 | accueil, banc d'écailler ; carte (sélection) |
| 6 | 23-service-sole.jpg (721) | 4 | 480 | accueil, trois assiettes ; carte (sélection) |
| 7 | 02-plat-tartare-saumon.jpg (720) | 5 | 480 | carte, héros (sélection) |
| 8 | 04-terrasse-couverte.jpg (720×1122) | 4 | 480 | maison, espace « terrasse chauffée » |
| 9 | 13-cave-a-vins.jpg (1001×1500) | 4 | 667 | maison, espace « la cave » |
| 10 | 06-terrasse-meuse-portrait.jpg (1001) | 4 | 667 | infos, héros (casier vertical) |
| 11 | 15-deco-hibou.jpg (1166) | 3 | 400 | maison, mur des niches |
| 12 | 19-equipe-cuisine-martin-remy.jpg (640) | 3 | 420 | maison, la cuisine |
| 13 | 03-plat-viande.jpg (870) | 4 | 480 | accueil, trois assiettes (vol-au-vent absent : assiette de viande légendée sans nom de plat) |
Écartées : 08, 09, 10, 18 (salles redondantes avec 07), 12 (doublon de 11), 14 (table dressée, redondante), 17 (façade au crépuscule, sombre, qualité 3), 20, 21, 22, 24 (Instagram 640 px, plats non identifiés sur la carte).

## Do's and Don'ts (R1 à R22)
Do
- R1 : Casier, Rayonnage, Tablette, Etiquette sur chaque page ; la niche `16` montrée entière.
- R2 : ouvertures propres : scène rayonnage (accueil), index-rayonnage (carte), baie en casier + côte à côte (maison), numéro en grand sur plan (infos). Formes exclusives : banc d'écailler en étagère (accueil), familles repliables (carte), mur des niches (maison), plan stylisé (infos).
- R3 : premier écran d'accueil = rayonnage pleine hauteur, titre posé sur le montant qui chevauche le grand casier.
- R4 : h1 d'accueil « La Brasserie du Quai » ≥ 88 px à 1440.
- R5 : table ci-dessus ; srcset natif ; aucune bordure fine autour d'une photo (le cadre est le casier, pas un filet).
- R6 : héros = la terrasse sur la Meuse.
- R8 : Gambetta + Switzer ; corps 17 px ; prix jamais plus grand que le nom.
- R9 : fonds ivoire / nuit / chêne ; accent fauve ; matière = fil du chêne.
- R11 : carte > 60 lignes (75) : sélection illustrée en tête, index collant (aussi en mobile, défilement horizontal avec indice), familles repliables, rubriques insécables.
- R12 : chaque prix de donnees.json sur la ligne de son plat ; « prix du jour » tel quel.
- R13 : accueil : 6 plateaux du banc + 3 assiettes nommées avec prix.
- R14 : horaires en deux états (novembre–avril, mai–octobre) choisis par la date de build ; aucun statut « ouvert maintenant ».
- R15 : horaires en phrase (identiques tous les jours) ; le tableau des saisons sur Infos seulement ; une citation (Michelin) en grande citation.
- R16 : un bouton plein fauve « Réserver une table » (lien existant du site), en-tête sticky avec le logo réel ; numéro en très grand une seule fois (Infos) ; pied du restaurant complet au-dessus du pied KYW.
- R17 : héros mobile composé à part (object-position 60 % 55 %).
- R19 : og 1200×630, favicons, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko, AVIF/WebP (`verifier-livraison.mjs`).
- R21 : flèches en SVG inline (composant `Fleche`), jamais de glyphe Unicode.
- R22 : aspect-ratio + object-position explicites sur chaque photo recadrée ; aucun `vw` qui casse, pas d'`overflow-x` sur html/body.
Don't
- Pas de charpente commune (R2), pas d'icône en formes primitives (R7), pas de numéro géant répété (R16), pas de « à confirmer » visible (R14), pas d'avis paraphrasés présentés comme citations.
- R20 (relecture visuelle) : phase 3.

## Mouvement (R10, phase 2 · Emil Kowalski : emil-design-eng, choreograph)
Jetons : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, survols 200 ms. Fichiers : `src/styles/mouvement.css`, `src/scripts/mouvement.js`, `src/scripts/carte.js`.
- Entrée (accueil) : « le casier s'éclaire » : la photo de la Meuse passe d'une niche sombre et resserrée (clip-path, luminosité 0,45) à pleine lumière en 900 ms ; le h1 (meneur) monte en deux lignes (120 puis 220 ms), lieu et étiquettes en fondu seul (décor), texte et bouton ensuite (560 ms). CSS pur, aucun contenu caché sans animation.
- Révélation au défilement : les casiers hors premier écran s'allument (photo de 0,4 à 1 de luminosité, échelle 1,08 → 1), les planches de l'étagère et les cellules de rayonnage se posent (14 px), les tablettes se posent (échelle 0,9 → 1) ; décalage 70 ms par voisin, 5 au plus ; une fois seulement (IntersectionObserver), rien n'est masqué dans le premier écran.
- Signature « tirer le casier » (carte) : un clic sur une plaque de l'index ouvre la famille (`<details>`), le casier s'avance puis se range (620 ms), la plaque courante s'allume et l'index suit la lecture (défilement horizontal en mobile). Filtre « Chercher un plat » avec état vide. Ouverture des `<details>` animée par `::details-content` + `interpolate-size`.
- Transition de page à élément partagé : `@view-transition` entre documents ; `photo-tete` (photo de tête de chaque page) et `titre` (h1 des pages intérieures) en 520 ms ; l'ancien titre sort en 160 ms avant que le nouveau entre (240 ms) : jamais deux titres lisibles superposés. En-tête fixe (`entete`).
- Survols : nav = plaque de laiton qui se glisse (background-size) + couleur ; liens = épaisseur et écart du soulignement + couleur, flèche qui avance ; boutons = fond + ombre de planche + 2 px de levée, `scale(.97)` à l'appui ; logo = rotation du médaillon + couleur ; index = fond de niche + plaque. Transformations seulement sous `(hover: hover)` et sans reduced motion.
- `prefers-reduced-motion: reduce` : aucune animation, aucune transition de page, aucun état caché.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O2 Héros photo | **retenu (adapté)** | la terrasse 05 est la meilleure photo, mais en 1500 px elle ne tient pas à fond perdu : elle va dans le grand casier de la scène |
| O5 Note et distinctions | **retenu** | sélection Guide Michelin 2026 et Google 4,3 (1 832 avis) réels, en étiquettes dans le premier écran |
| O7 Plats signatures en affiche | **retenu** | les six plateaux du banc d'écailler (45 à 195 €) forment une étagère de noms en grand |
| O11 Une section par espace | **retenu** | salle vitrée, terrasse chauffée, bar, cave : quatre espaces photographiés |
| O12 Index de carte enrichi | **retenu** | 11 familles, 75 lignes : index en rayonnage d'étiquettes |
| O1 Nom en affiche | écarté | le nom est long (20 signes) ; le bord à bord écraserait le meuble |
| O3 Photo pleine largeur | écarté | aucune source ≥ 2160 px : règle source / 1,5 |
| O4 Bandeau de chiffres | écarté | les chiffres réels (notes) passent déjà par O5 |
| O6 Grille des tarifs | écarté | pas de formule ni de prix fixe |
| O8 Horaires en image | écarté | horaires identiques chaque jour : une phrase suffit (R15) |
| O9 Titres à contraste d'échelle | écarté | l'échelle extrême est réservée au h1 de la scène |
| O10 Côte à côte | écarté comme outil : la maison ouvre sur un casier-baie, pas sur un partage 40/60 |
