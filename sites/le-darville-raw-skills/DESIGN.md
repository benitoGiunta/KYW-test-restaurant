---
name: Le D'Arville · raw-skills
description: La vague bleue du mur de la salle, du bois au bleu.
colors:
  primary: "#123359"
  nuit: "#123359"
  nuit-profond: "#0a1f38"
  lambris: "#e9b877"
  lambris-fonce: "#b87a3c"
  creme: "#f6ecdd"
  orange: "#ee843b"
  encre: "#1c1a17"
  encre-douce: "#4a4238"
typography:
  affiche:
    fontFamily: Fraunces
    fontWeight: 600
  texte:
    fontFamily: Instrument Sans
    fontWeight: 400
    fontSize: 17px
    lineHeight: 1.6
rounded:
  bouton: 999px
spacing:
  gouttiere: 64px
  section: 120px
---

# DESIGN.md · Le D'Arville (raw-skills)

## Implementation principles
1. L'objet directeur (bandeau bleu ondulé sur lambris, `photos/03-salle-bleue.jpg`) est le système : chaque changement de section passe par une vague, chaque titre de page intérieure est posé sur le lambris.
2. Contenu d'abord, sans JS : tout est visible en HTML/CSS statique ; le mouvement (phase 2) n'ajoute rien d'indispensable.
3. Faits uniquement de `donnees.json` (`src/data.js`), normalisés fr-BE (espaces insécables avant €, :, «»).
4. Photos du dossier seulement, par `astro:assets` en WebP, srcset jusqu'à la largeur native.
5. Une action principale pleine (orange) par écran ; l'en-tête porte un bouton au trait.

## Palette du lieu (R9)
| Jeton | Valeur | Tirée de |
|---|---|---|
| `--nuit` | #123359 | bandeau peint, `03-salle-bleue.jpg` (relevé #013463) |
| `--nuit-profond` | #0a1f38 | bas du bandeau, même photo (#000d20) |
| `--lambris` | #e9b877 | lames de bois éclairées, même photo (#f4be79) |
| `--creme` | #f6ecdd | nappes et lumière du mur |
| `--orange` (seul accent) | #ee843b | `00-logo-monogramme.png` (et voile de `10-terrasse-voile-rouge.jpg`) |
| `--encre` | #1c1a17 | texte |
Trois fonds (crème, lambris, nuit) + un accent. Orange = fond de bouton seulement, texte encre dessus (contraste ≈ 7:1). Matière : lames verticales du lambris (dégradé répété), ligne d'eau ondulée.

## Deux voix typographiques (R8)
- **Affiche : Fraunces italique 600** — répond au trait calligraphié, bouclé, du monogramme. Titres seulement.
- **Lecture : Instrument Sans 400–700** (variable) — sans-serif nette, contraste franc avec l'italique serif. Corps 17 px, plats 19 px.
- Échelle 5 niveaux : `--t-xl` (h1 accueil seul, jusqu'à 184 px, seul effet > 100 px du site), `--t-l` (h1 intérieurs, ≤ 92 px), `--t-m`, `--t-s`, `--t-base`. Prix en Instrument 600, jamais plus grands que le nom du plat.
- Auto-hébergées, woff2 sous-ensemble latin : 52 Ko au total, préchargées.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Bandeau-vague** (`Vague.astro`) | SVG pleine largeur, tracé « salle » (trois ondes relevées sur la photo) ou « douce » (une onde) ; couleur dessus/dessous | toutes (entre chaque section, et au-dessus du pied) |
| **Lambris** (`.lambris`) | fond bois à lames verticales | accueil (menus), carte, maison, infos (têtes de page), 404 |
| **Fenêtre-ondulée** (`.fenetre--haut`) | masque CSS : le bord haut de la photo suit la vague | accueil (terrasse), carte (trois rubriques) |
| **Ligne d'eau** (`.eau`) | filet ondulé entre nom et prix | accueil (menus), carte (menus et plats) |
| **Tracé du domaine** | la vague devient le chemin ferme → prairie → villa → gîte | maison |

## Direction photo (R5, R6, R7)
Inventaire (script PIL hors dépôt) : 22 photos, 2000–2048 px sauf 17 (827 px) et 23 (1364 px). Affichage max = largeur / 1,5 ≈ 1365 px ; au-delà (héros 100 vw), la photo reste nette en DPR 1 et srcset natif en DPR 2 (hypothèse : héros façade accepté à 1440, à mesurer en phase 3). Ratios : 3/2 (salles, plats), 2/1 (panorama), 2/3 (portrait cuisine). Un héros par page, jamais le même. Traitement commun : aucun cadre, coins arrondis d'un seul côté ou bord ondulé.

| Photo | Qualité | Emplacement |
|---|---|---|
| 01-facade | 5 | héros accueil (scène pleine page) |
| 09-terrasse-etang | 5 | panorama accueil (fenêtre-ondulée) |
| 03-salle-bleue | 4 | accueil « La salle » (objet montré en entier) |
| 02-salle | 4 | héros maison |
| 05-plat-dressage | 3 | vedette carte |
| 04, 06, 07 | 4 | rubriques carte |
| 08-cuisine-poele | 3 | maison, récit (portrait, petit format) |
| 19-barabas-piscine | 5 | maison, Villa Barabas |
| 10, 11, 12, 13, 14, 15 | 3–4 | écartées : terrasses redondantes avec 09, un seul panorama par site |
| 17-estelle-olivier | 2 | écartée : selfie 827 px |
| 18, 20–23 (Barabas) | 3–5 | écartées : hébergement secondaire, une photo suffit |
Pas de stratégie R7 nécessaire (photos de plats et du lieu présentes).

## Do's and Don'ts (R1 à R22)
- R1 Do : 4 composants de l'objet sur chaque page. Don't : vague décorative isolée.
- R2 Don't : charpente commune. Chaque page a une ouverture propre (scène façade + vague ; tête lambris carte ; côte à côte maison ; plan stylisé infos) et une forme exclusive (menus en escalier sur la vague ; ardoise nuit ; tracé du domaine ; grand téléphone + tableau).
- R3 Do : premier écran plein, h1 chevauche la crête de la vague sur la photo.
- R4 Do : h1 accueil ≥ 88 px (jusqu'à 184 px).
- R5 Do : meilleures photos en grand, table ci-dessus ; jamais de filet autour d'une photo.
- R6 Do : héros = façade du lieu, en couleur.
- R7 Don't : icône primitive agrandie.
- R8 Do : deux voix, corps ≥ 15 px, un seul effet > 100 px par page.
- R9 Do : 3 fonds + 1 accent, fonds alternés par vagues dessinées, matière lambris.
- R10 Do (phase 2) : entrée, révélation de la vague au défilement, interaction signature, transition avec élément partagé ; tout coupé sous reduced-motion.
- R11 Do : carte de ~20 lignes → grille régulière, navigation collante, 3 niveaux (vedette homard, signatures marquées, reste), rubriques insécables, « prix sur place » une seule fois.
- R12 Do : chaque prix de donnees.json sur sa ligne.
- R13 Do : accueil nomme 3 menus + le homard avec prix.
- R14 Don't : heures inventées (heures exactes inconnues : « service » seulement) ; Bon Plan de fêtes à deux états selon la date de build.
- R15 Do : horaires en tableau sur infos seulement, une ligne au pied.
- R16 Do : bouton plein orange unique par écran ; téléphone en très grand une seule fois (infos) ; en-tête collant avec monogramme réel.
- R17 Do : héros mobile composé à part (photo 52 svh, vague, h1, CTA dans 844 px).
- R18 Do : h1 intérieur dans les 500 premiers px.
- R19 Do : `verifier-livraison.mjs` + garde dans `Base.astro`.
- R20 Do (phase 3) : relecture composant par composant.
- R21 Don't : glyphe Unicode d'icône ; flèches SVG `Fleche.astro` uniquement.
- R22 Do : ratios et object-position explicites, pas d'overflow masqué sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O2 Héros photo à fond perdu | retenu | façade 2048 px qualité 5, adresse lisible dans le premier écran |
| O3 Photo pleine largeur | retenu | terrasse au point d'eau, qualité 5, prolonge la vague |
| O7 Plats signatures | retenu | homard du vivier et menus à prix réels sur l'accueil |
| O10 Côte à côte | retenu | page maison, salle 02 jusqu'au bord |
| O11 Une section par espace | retenu (réduit) | salle, terrasse, villa : une section chacun |
| O1 Nom en affiche | écarté | le nom est porté par la vague, pas bord à bord |
| O4 Bandeau de chiffres | écarté | pas 3 chiffres réels et sûrs (note Google non confirmée) |
| O5 Note et distinctions | écarté | note et Gault&Millau non confirmés ; Michelin en lien simple |
| O6 Grille des tarifs | écarté | menus déjà sur l'ardoise de la carte |
| O8 Horaires en image | écarté | heures exactes inconnues, pas de statut ouvert/fermé (R14) |
| O9 Contraste d'échelle | écarté | échelle tenue à 5 niveaux |
| O12 Index de carte enrichi | écarté | carte de ~20 lignes, nav collante suffit |

## web-typography / DESIGN.md (socle D)
Skills du socle D non téléchargées dans cette phase (budget) ; principes appliqués : mesure 36–38 em, interlignage 1,5–1,6, italique seulement en affiche, nombres et heures en fr-BE.

## Mouvement (phase 2, R10) · `src/styles/mouvement.css`, `src/scripts/mouvement.js`
Skills Emil Kowalski (emil-design-eng, choreograph, improve-animations, fix-layout-shift) : courbes `--ease-out` (0.23, 1, 0.32, 1) et `--ease-in-out` (0.77, 0, 0.175, 1), aucune `ease-in`, aucun `scale(0)`, `transition` toujours nommée.
- **Entrée (accueil)** : la photo se pose (scale 1,06 → 1, 1,2 s, sans opacité : LCP peint d'emblée), la marée monte (Bandeau-vague scaleY 0,15 → 1), puis h1 (0,3 em), chapeau (14 px), actions (8 px), pastille d'adresse en fondu : pas de 100 à 160 ms, distances décroissantes. Pages intérieures : h1 puis chapeau.
- **Révélation au défilement liée à l'objet** : chaque Bandeau-vague monte comme la marée à son entrée (`animation-timeline: view()`, `scale` Y 0,2 → 1, origine en bas) ; la Ligne d'eau se trace de gauche à droite ; le Tracé du domaine se dessine (`pathLength=1`). Sans prise en charge : état final statique.
- **Signature** : sur l'accueil, la vague de la scène suit la main (pointeur fin seulement) : les crêtes glissent (±110 unités) et se creusent quand le pointeur descend vers l'eau ; retour au tracé d'origine à la sortie ; la boucle rAF s'arrête dès que la vague a rejoint sa cible.
- **Transition de page** : `@view-transition { navigation: auto }` natif (sans ClientRouter) ; h1 = `view-transition-name: titre` (groupe 560 ms ease-in-out, ancien titre sorti en 200 ms, nouveau entré à 260 ms : jamais deux titres lisibles superposés) ; en-tête nommé `entete` (immobile) ; racine : l'ancienne page reste, la nouvelle monte en fondu. `pagereveal` pose `html.vt` pour couper la séquence d'entrée pendant la transition.
- **Survols** (pointeur fin) : liens = soulignement en vague dessiné (background-size) + couleur + léger relèvement, flèche qui avance ; boutons = le coin pointu passe de l'autre côté (border-radius) + relèvement + teinte ; monogramme = rotation ; téléphone = vague épaisse + interlettrage + couleur. 71 liens mesurés, 0 sous 2 propriétés. Focus clavier : même vague. Appui : `scale .97`.
- **Carte** : la nav des rubriques suit la lecture (`aria-current="location"`, IntersectionObserver), bande recentrée ; en mobile, fondu à droite comme indice de défilement.
- **Reduced motion** : plus de VT (le `@view-transition` est dans `no-preference`), plus d'entrée ni de révélation, signature coupée (test : la vague ne bouge pas, `html.vt` absent).
- CTA collant mobile : non retenu (restaurant de réservation, pas de commande/livraison).

## Révision 1 (revue passe 1) : décisions qui remplacent celles ci-dessus
- Bloc vedette de la carte : photo de salle (02), plus de photo d'assiette (prise pour le homard) ; la 05 illustre « Les plats ».
- Étiquettes « signature » retirées (non sourcées). Ligne d'eau seulement quand un prix existe.
- Menus de l'accueil : deux colonnes alignées (plus d'escalier). Tracé du domaine retiré (ne correspondait pas aux étapes).
- h1 d'accueil entièrement sur le bleu. Héros mobile : recadrage portrait dédié `01-facade-mobile.jpg`.
- En-tête sur une ligne au-dessus de 38rem ; en dessous, sur la carte, il défile et seule la navigation des rubriques colle.
