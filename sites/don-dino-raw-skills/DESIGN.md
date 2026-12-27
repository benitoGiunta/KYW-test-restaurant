---
name: Don Dino · Le trait de l'enseigne
colors:
  encre: "#1a1714"
  creme: "#f6f0e4"
  bois: "#ead9bf"
  vert-enseigne: "#11b14b"
  vert-texte: "#0b6e2f"
  rouge-filet: "#ed1c24"
  rouge-action: "#c3121a"
  gris-texte: "#4a433c"
typography:
  affiche:
    fontFamily: Yellowtail
    fontWeight: 400
  lecture:
    fontFamily: Libre Franklin
    fontWeight: 400
  titre:
    fontFamily: Libre Franklin
    fontWeight: 700
spacing:
  gouttiere: "clamp(1.25rem, 5vw, 5rem)"
  section: "clamp(4rem, 9vw, 8rem)"
rounded:
  none: "0"
  pastille: "999px"
---

# Don Dino · système « Le trait de l'enseigne »

Concept : chez Don Dino, tout part du trait vert de l'enseigne et finit sur son filet rouge, comme la signature de Dino au bas de la carte. Objet directeur : le logo, `data/restaurants/don-dino/photos/13-logo-don-dino.png`.

## Implementation principles
1. Le logo est montré en entier, sur l'encre (seul fond où il est lisible), dans l'en-tête de chaque page.
2. Tout titre de page est tenu par le **trait d'entrée** vert venu du bord gauche ; toute fin de bloc sort par le **filet rouge** vers le bord droit.
3. La carte se lit sur la **ligne de carte** : nom, filet rouge, prix. Jamais de points de conduite.
4. Le manuscrit (Yellowtail) ne porte que des mots courts « de Dino » (paraphe) ; tout ce qui se lit est en Libre Franklin.
5. Trois fonds au plus (encre, crème, bois) ; un seul accent d'action : le rouge.
6. Contenu complet sans JS ; les replis de carte sont des `<details>` natifs.
7. Toute donnée vient de `donnees.json` via `src/site.ts` ; ce qui manque est omis.

## Palette du lieu (R9)
| Jeton | Valeur | Origine (fichier) | Usage |
|---|---|---|---|
| encre | #1a1714 | fond noir du logo rendu (`13-logo-don-dino.png`) et bar (`06-bar-tireuses.jpg`) | en-tête, scène d'accueil, pied |
| crème | #f6f0e4 | assiettes et mozzarella (`02-entree-tomates-mozzarella-toast.jpg`) | fond de lecture |
| bois | #ead9bf | planche de `03-pizza-planche-bois.jpg` | bandeau de carte, matière |
| vert-enseigne | #11b14b | trait du logo | trait d'entrée (graphique, jamais du texte courant) |
| vert-texte | #0b6e2f | vert du logo assombri pour AA sur crème (≈ 6:1) | paraphe sur clair, liens |
| rouge-filet | #ed1c24 | filet du logo | filets, séparateurs |
| rouge-action | #c3121a | filet assombri pour texte blanc AA (≈ 5,8:1) | bouton principal (accent unique) |

Matière : grain de bois léger (dégradés répétés) sur les fonds « bois », dérivé de la planche de `03`.

## Typographie (R8)
- Voix d'affiche : **Yellowtail** (manuscrite monoligne, parente de l'écriture du logo), pour le paraphe seulement.
- Voix de lecture et titres : **Libre Franklin** variable 400 à 700 (linéale franche, contraste net avec le manuscrit).
- Échelle à 5 niveaux : 120 px (h1 accueil, une fois) · 88 px (h1 intérieurs) · 44 px (h2) · 22 px (h3, noms de rubrique) · 17 px (corps, plats). Rien sous 15 px. Un prix garde la taille du nom.
- Polices auto-hébergées : `public/fonts/yellowtail.woff2` (18 Ko) + `librefranklin.woff2` (29 Ko) = 47 Ko, préchargées.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| `trait-entree` | trait vert de 5 px qui part du bord gauche de l'écran et se relève en crosse sous la première lettre du h1 (tracé SVG repris du logo) | accueil, carte, maison, infos, 404 |
| `filet-rouge` | filet rouge de 3 px qui part de la fin d'un titre ou d'un bloc et sort par le bord droit ; sert de changement de section (dépassement au lieu d'un trait plein largeur) | toutes |
| `ligne-de-carte` | nom · filet rouge étiré · prix, en grille ; décliné pour les horaires | accueil (plats nommés), carte, infos (horaires) |
| `paraphe` | un mot manuscrit vert (« chez Dino », « la carte », « Dino », « à table », « perdu ? ») posé à cheval sur une photo ou un titre | une fois par page |
| `cartouche` | le logo entier sur bande d'encre, trait vert à gauche et filet rouge à droite | en-tête de chaque page, pied |

## Direction photo (R5, R6, R7)
Traitement commun : légère chaleur (filtre CSS `saturate(1.05) contrast(1.03)`), recadrage serré, jamais de filet autour. Ratios : 16/9 (scènes), 4/5 (portraits de plat), 1/1 (vignettes). Un héros par page, jamais le même.

| Rang | Photo | Largeur source | Affichage max (÷ 1,5) | Emplacement |
|---|---|---|---|---|
| 1 | 08 pizza jambon cru | 4412 | 2941 | héros accueil, plein écran |
| 2 | 07 pizzaïolo au four | 4034 | 2689 | héros maison |
| 3 | 06 bar tireuses | 3528 | 2352 | héros infos |
| 4 | 04 spaghetti | 1800 | 1200 | accueil, plats nommés |
| 5 | 03 pizza planche | 1600 | 1066 | héros carte (format moyen) |
| 6 | 02 toast tomates-mozzarella | 1600 | 1066 | carte, sélection illustrée |
| 7 | 01 moules gratinées | 1045 | 696 | carte, sélection illustrée |
| 8 | 12 escalope | 714 | 476 | carte, sélection illustrée |
| 9 | 11 salle | 640 | 426 | maison, vignette |
| 10 | 10 pizza anchois | 566 | 377 | accueil, vignette |
| 11 | 09 homme à la pizza | 510 | 340 | maison, vignette (identité non confirmée : pas de nom en légende) |
| — | 05 pâtes fraîches | 226 | — | écartée : 226 px, inutilisable |

R7 sans objet : photos de plats et du lieu disponibles. Aucune icône SVG agrandie.

## Do's and Don'ts (R1 à R20)
- R1 Do : trait-entree, filet-rouge, ligne-de-carte, paraphe et cartouche sur chaque page. Don't : un site qui resterait valable pour une autre pizzeria.
- R2 Don't : la charpente héros/moitié-moitié → liste à filets → photo/texte → numéro géant → pied. Do : une ouverture propre et une forme exclusive par page (PLAN-SECTIONS.md), scène pleine page sur l'accueil.
- R3 Do : premier écran plein à 1440×900, titre en surimpression sur la photo.
- R4 Do : h1 accueil « Pizzas, pâtes et brasserie à Naninne », 120 px à 1440.
- R5 Do : table ci-dessus, srcset jusqu'à la largeur native, aucun héros répété.
- R6 Do : la pizza au jambon cru (meilleure photo) en couleur dans le premier écran.
- R7 Don't : picto primitif agrandi.
- R8 Do : Yellowtail + Libre Franklin, 5 niveaux, ≥ 15 px, une seule échelle > 100 px par page.
- R9 Do : encre / crème / bois, accent rouge, grain de bois, changements de section dessinés par le filet qui déborde.
- R10 Do (fait en phase 2, voir ETAT.md ; transition `@view-transition` native) : entrée du trait, révélation du filet au défilement, interaction signature (le filet suit la ligne survolée de la carte), transition de page avec `view-transition-name` sur le h1, survols à 2 propriétés, tout coupé en reduced-motion.
- R11 Do : 115 lignes → familles repliables (`details`), filtre par rubrique, sélection illustrée en tête, index collant en mobile, < 6 000 px mobile à l'ouverture.
- R12 Do : chacun des 115 prix sur la ligne de son plat.
- R13 Do : au moins 3 plats nommés avec prix sur l'accueil.
- R14 Don't : statut « ouvert maintenant », note Google contestée (manques : 1033 contre 350), presse sans article, desserts ou boissons. Do : horaires réels seulement.
- R15 Do : horaires — phrase (tous les jours 12 h à 14 h 30, soir jusqu'à 22 h 30 ou 23 h 30 vendredi et samedi) ; tableau complet seulement sur infos ; pied en une ligne ; prix fr-BE.
- R16 Do : bouton plein rouge « Réserver une table » (lien réel), numéro en très grand une seule fois (infos), en-tête sticky avec logo réel, liens externes signalés, plan stylisé sur infos, Facebook mis en avant, pied complet au-dessus du pied KYW.
- R17 Do : héros mobile composé à part (object-position 60 % 50 %), logo + image + CTA dans 390×844.
- R18 Do : h1 des pages intérieures dans les 500 premiers pixels.
- R19 Do : `verifier-livraison.mjs` après build (og 1200×630, favicon, canonical, JSON-LD, 404 de marque, polices ≤ 60 Ko, AVIF).
- R20 Do (phase 3) : relecture visuelle composant par composant.

## Outils raw-skills
Retenus (4) :
- **O2 Héros photo à fond perdu** : la pizza au jambon cru fait 4412 px, assez pour 100 vw.
- **O7 Plats signatures en affiche** : la carte donne des noms forts (Dino, Pescatora, Osso bucco) et leurs prix ; bande en ligne-de-carte de grand corps.
- **O8 Horaires en image** (sans statut) : 7 jours, deux services, fin de soirée qui varie : grille jours × services sur infos.
- **O12 Index de carte enrichi** : 12 rubriques, 115 lignes ; index regroupé (entrées, pâtes et pizzas, viandes et poissons) marqué par le trait vert.
Écartés :
- O1 Nom en affiche : copierait le logo (R4).
- O3 Photo pleine largeur à mi-accueil : seule 08 tient la pleine largeur et elle est déjà héros.
- O4 Bandeau de chiffres : 2014 et 115 plats seulement ; la note Google est contradictoire.
- O5 Note et distinctions : note contestée, presse sans article.
- O6 Grille des tarifs : aucune formule ni menu fixe.
- O9 Contraste d'échelle des titres : l'échelle extrême est réservée au h1 d'accueil.
- O10 Côte à côte intérieur : le pizzaïolo (07) mérite une scène, pas une demi-colonne.
- O11 Une section par espace : salle (640 px) trop petite, pas de terrasse photographiée.

## Révision 1
- La fiche « cinq lignes » de la page maison devient un court texte (revue F2-3).
- Sous 700 px, l'en-tête se réduit au logo et au bouton après défilement ; de 700 à 899 px il tient sur une ligne (F1-1, F2-6).
