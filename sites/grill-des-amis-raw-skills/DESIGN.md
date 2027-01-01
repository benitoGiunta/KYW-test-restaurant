---
name: Le Grill des amiS — raw-skills
version: 0.1.0
colors:
  braise-noir: "#100B0A"
  rouge-gs: "#D7141A"
  or-gs: "#E2B04A"
  bordeaux: "#6E1423"
  creme-bois: "#F1E6D3"
  encre: "#1E1412"
typography:
  affiche:
    fontFamily: Oswald
    fontWeight: 600
  lecture:
    fontFamily: Bitter
    fontWeight: 400
rounded:
  none: 0px
spacing:
  gouttiere: clamp(20px, 5vw, 72px)
  section: clamp(72px, 10vw, 160px)
---

# DESIGN — Le Grill des amiS (variante raw-skills)

## Implementation principles
- Concept : **on taille sur place** ; le losange du monogramme GS (`photos/19-monogramme-gs.png`, filaire dans `18-logo.png`) découpe photos, sections et carte.
- Astro statique, CSS maison, aucune dépendance ; tout le contenu est lisible sans JS.
- Données : `src/data/site.ts` lit `data/restaurants/grill-des-amis/donnees.json` et normalise (prix fr-BE, apostrophes, heures « 12 h »). Aucun fait hors de ce fichier.
- Images par `astro:assets` (AVIF + WebP, srcset jusqu'à la largeur native), héros `loading="eager" fetchpriority="high"`.
- Polices auto-hébergées woff2 : Oswald 600 (12 Ko), Bitter 400 et 700 (2 × 18 Ko) = 49 Ko.

## Palette du lieu (R9)
| Jeton | Valeur | Origine |
|---|---|---|
| braise-noir | #100B0A | losange noir du monogramme, `19-monogramme-gs.png` ; fond de la grille des flammes `07-grill-pince-flammes.jpg` |
| rouge-gs | #D7141A | fond rouge du monogramme `19-monogramme-gs.png` — **accent unique** (boutons, bande Viandard) |
| or-gs | #E2B04A | lettres GS et nom du logo `18-logo.png` — texte sur noir uniquement |
| bordeaux | #6E1423 | médaillons `20-badge-specialiste-viandes.png` — encre des titres sur crème |
| creme-bois | #F1E6D3 | plateau de bois clair `02-plat-entrecote-sauce.jpg` — section claire |
Fonds de section : noir, crème, rouge (3 au plus). Matière : grain de braise (bruit SVG en `background-image`, opacité 0,06) et texture du mur de bûches (`04-salle-mur-buches.jpg`, assombrie) sur la bande terrasse des infos.
Contrastes : blanc sur rouge-gs 5,2:1 ; or sur noir 9,9:1 ; bordeaux sur crème 10,8:1 ; encre sur crème 15:1.

## Deux voix typographiques (R8)
- **Affiche : Oswald 600**, capitales condensées — reprend les titres condensés du site actuel et le tracé vertical des lettres GS.
- **Lecture : Bitter 400/700**, serif à empattements épais — écho du nom en serif gras du logo.
Échelle (5 niveaux) : 15 px (min contenu) · 18 px corps · 28 px · 56 px · affiche `clamp(56px, 9vw, 150px)` une fois par page. Prix en Bitter 700 à la taille du nom de plat ou plus petit.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Taille** (masque d'image) | `clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%)` ou demi-losange coupé au bord | accueil (scène), carte (ouverture), maison (ouverture, frise, bar), infos (ouverture), 404 |
| **Pointe** (séparateur) | bord bas de section taillé en pointe de losange (`clip-path` sur la section), jamais de filet | toutes les pages |
| **Repère GS** (puce) | petit losange or/rouge (pseudo-élément carré tourné de 45°) devant rubriques, prix vedettes, index de carte, liste de valeurs | toutes les pages |
| **Cartouche** (fond de titre) | losange filaire rouge derrière le surtitre de section (comme le logo filaire du site actuel) | toutes les pages |
| **Échiquier** (grille) | grille de losanges en quinconce | accueil (plats), maison (frise) |

## Direction photo (R5, R6, R7)
Inventaire (script PIL hors dépôt, 01/01/2027) ; qualité de `photos/index.json` et relecture de la planche.
Ratios : losange carré 1:1 (masque), 3:2 paysage, 2:3 portrait. Un héros par page. Traitement commun : contraste +, saturation légère −, grain de braise en surimpression ; photos de qualité 3 en petit format.
| Rang | Photo | Taille source | Point focal | Emplacement | Affichage max (÷1,5) |
|---|---|---|---|---|---|
| 1 | 07-grill-pince-flammes (q5) | 2400×1600 | viande et pince, centre 45 % / 50 % | **héros accueil** (losange ~ 900 px) | 1600 |
| 2 | 02-plat-entrecote-sauce (q4) | 2400×2024 | entrecôte, 40 % / 50 % | héros carte | 1600 |
| 3 | 03-salle-vue-comptoir (q4) | 1600×2400 | table et verres, 50 % / 60 % | P accueil (bande) + héros infos | 1066 |
| 4 | 15-patrons-tabliers (q4) | 1600×2400 | visages, 50 % / 30 % | héros maison | 1066 |
| 5 | 08-decoupe-cote-os (q4) | 2400×1600 | scie et os, 55 % / 45 % | frise maison (découpe) | 1600 |
| 6 | 11-braise-feu-de-bois (q4) | 1600×2400 | flammes, 50 % / 60 % | frise maison (feu) | 1066 |
| 7 | 09-viande-tranchee-puree (q4) | 2400×1600 | tranches, 50 % / 50 % | frise maison (assiette) | 1600 |
| 8 | 12-chambre-maturation (q4) | 1080×1229 (bandeau rogné) | armoires, 50 % / 50 % | accueil M + frise maison | 720 |
| 9 | 13-cocktail-pornstar (q4) | 2400×1600 | coupe, 50 % / 55 % | non utilisée (aucune photo attribuée à un plat) | 1600 |
| 10 | 17-cocktails-trois (q3) | 1080×1229 (bandeau rogné) | verres, 50 % / 60 % | maison, bar (petit) | 720 |
| 11 | 05-terrasse-chaises (q3) | 2000×1331 | chaises, 50 % / 55 % | infos, terrasse | 1333 |
| 12 | 04-salle-mur-buches (q4) | 1600×2400 | mur, texture | infos, texture de bande | 1066 |
| — | 01-plat-viande-verre-vin | 1600×2400 | — | écartée : doublon de 02 (même assiette, moins nette) | — |
| — | 06-table-verres-rouge | 1331×2000 | — | écartée : premier plan flou (fleur) | — |
| — | 10-decoupe-pince-detail (q3) | — | — | écartée : doublon de 08, moins lisible | — |
| — | 14-verres-lumiere-chaude (q3), 16-table-plantes-verre (q3) | — | — | écartées : ambiance floue, doublon de 03 | — |
| — | 20, 21 médaillons | — | — | écartés : textes « informations » du modèle, non repris | — |
R7 : sans objet (photos de plats et du lieu disponibles).

## Do's and Don'ts (R1 à R22)
- **R1** Do : losange = 4 composants réutilisés sur chaque page. Don't : losange seulement dans le logo.
- **R2** Don't : charpente héros géant / moitié-moitié / liste à filets / bande numéro. Do : scène pleine page à l'accueil, une forme exclusive par page (échiquier, index collant, frise, plan stylisé).
- **R3** Do : premier écran plein, titre qui chevauche le losange photo. Don't : vide > 200 px.
- **R4** Do : h1 ≥ 88 px à 1440, phrase « quoi + où ».
- **R5** Do : table ci-dessus, affichage ≤ source/1,5, srcset natif, jamais de filet autour d'une photo, pas deux fois la même photo en héros.
- **R6** Do : héros accueil = viande sur le feu (07).
- **R7** Don't : icône SVG primitive agrandie.
- **R8** Do : Oswald + Bitter, corps ≥ 15 px, 5 niveaux, un effet > 100 px par page, prix ≤ nom.
- **R9** Do : 3 fonds (noir, crème, rouge), 1 accent rouge, grain de braise, sections taillées en pointe.
- **R10** Do (phase 2) : entrée, révélation liée au losange, interaction signature, transition de page à élément partagé ; tout coupé en reduced motion.
- **R11** Do : 68 lignes → familles repliables, sélection illustrée, index collant mobile, < 6 000 px mobile.
- **R12** Do : chaque prix sur la ligne de son plat.
- **R13** Do : 4 plats nommés avec prix sur l'accueil (échiquier).
- **R14** Don't : horaires des mardi, mercredi, dimanche (non établis), note, avis, année. Do : phrase client.
- **R15** Do : horaires complets sur infos seulement ; pied en une ligne ; fr-BE (12 h, 21 h 30, 15,50 €).
- **R16** Do : bouton plein rouge « Réserver une table » ; numéro en très grand seulement sur infos ; en-tête sticky avec logo réel ; liens externes signalés ; pied restaurant complet au-dessus du pied KYW.
- **R17** Do : héros mobile composé (losange recentré, h1 et CTA dans 390×844).
- **R18** Do : h1 des pages intérieures dans les 500 premiers px.
- **R19** Do : og 1200×630 composée, favicon, apple-touch, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko préchargées (`verifier-livraison.mjs`).
- **R20** Do (phase 3) : relecture visuelle composant par composant.
- **R21** Don't : glyphes Unicode d'icônes ; flèche et lien externe = composant SVG `Fleche.astro`.
- **R22** Do : `aspect-ratio` + `object-position` explicites ; aucun débordement ; pas de `overflow-x: hidden` sur html/body.

## Outils raw-skills
Retenus (5) :
- **O2 Héros photo** : 07 est la meilleure photo (2400 px) ; posée dans le losange « Taille » plutôt qu'en fond perdu, pour que l'objet compose le héros.
- **O7 Plats signatures** : 4 grillades réelles avec prix, en échiquier de losanges sur l'accueil.
- **O9 Contraste d'échelle** : un seul numéral géant réel, 69 € du Menu Viandard.
- **O10 Pages intérieures côte à côte** : maison et carte ouvrent sur titre à gauche et photo taillée au bord droit.
- **O12 Index de carte enrichi** : 10 familles, repère losange comme marqueur.
Écartés :
- O1 Nom en affiche : le nom est déjà porté par le logo réel ; le h1 dit « quoi + où ».
- O3 Photo pleine largeur à mi-accueil : gardé en bande basse (03), pas comme outil central.
- O4 Bandeau de chiffres : pas 3 chiffres réels sûrs (aucune note, aucune année).
- O5 Note et distinctions : aucune note ni distinction dans donnees.json.
- O6 Grille des tarifs : pas de buffet ni de formules multiples (un menu, un lunch).
- O8 Horaires en image : 3 jours inconnus, un statut ouvert/fermé violerait R14.
- O11 Une section par espace : terrasse et salle seulement, pas assez d'espaces pour une suite.

## Socle D (skills externes)
Phase 2 (01/01/2027) : Emil Kowalski (`emilkowalski/skills` @ 3ee2f06) téléchargé dans `~/.claude/skills/` ; emil-design-eng (courbes `--ease-out` 0.23,1,0.32,1 et `--ease-in-out` 0.77,0,0.175,1, UI < 300 ms, jamais `transition: all`) et choreograph (un seul lead, décalages non uniformes, rien ne bloque le clic) appliqués. Refero, web-typography, Modern Web Guidance et lint DESIGN.md non faits (budget) : à faire en phase 3 si utile.

## Mouvement (R10, phase 2)
- **Entrée** (accueil seulement) : le losange héros se taille depuis un point (clip-path, 760 ms), le h1 monte sous un masque (680 ms, +120 ms), chapeau et actions suivent (+340/+440 ms), « G · S » en fondu. Coupée si la page arrive par transition de vue (`html:active-view-transition`).
- **Révélation au défilement liée à l'objet** : chaque Taille losange (maturation, frise, bar) et chaque demi-losange de bande s'ouvre de la petite à la pleine taille ; les losanges de l'échiquier tournent de 0 à 45° (CSS `animation-timeline: view()`, plage `entry` seulement, rien de caché si non pris en charge).
- **Signature « on taille »** : survol ou focus d'un plat de l'échiquier, un trait rouge (le couteau) traverse le losange en diagonale, le losange grossit et passe au rouge, le plat monte de 6 px ; chaque plat mène à sa famille sur la carte. Sur la carte, le Repère GS de l'index suit la famille lue (IntersectionObserver).
- **Transition de page à élément partagé** : `@view-transition` multipage ; `view-transition-name: titre` (h1) et `tete` (image de tête) ; groupes 560 ms ease-in-out, ancien état éteint en 200 ms avant que le nouveau n'entre (aucune superposition de textes) ; en-tête nommé pour rester fixe.
- **Survols** : au moins 2 propriétés partout (bouton : fond + coupe + flèche ; liens : soulignement décalé et épaissi + couleur/flèche ; nav : couleur + losange + 2 px ; pied : couleur + soulignement) ; pied KYW intact.
- **Reduced motion** : aucune animation, aucune transition de vue, `scroll-behavior` auto.
- **Carte** : filtre (champ de recherche injecté par le script, compte des lignes, état vide avec suggestions, bouton Effacer).

Phase 1 : skills du harnais lues (website-art-direction, design-imagery-photography, section-layout-systems). Téléchargements Refero, web-typography, Modern Web Guidance, Emil Kowalski et lint DESIGN.md non faits dans cette phase (budget de 40 réponses) : à faire en phase 2.

## Révision 1 (01/01/2027)
- Carte : les trois plats mis en avant sont en texte seul (filet et repère GS) : aucune légende de `photos/index.json` ne rattache une photo à un plat.
- Infos : le plan stylisé est retiré (géographie inventée) ; adresse, itinéraire puis photo de terrasse.
- Carte : l'index et le défilement par ancre suivent la hauteur réelle de l'en-tête (`--h-entete`).
- Échiquier : corps des titres en `cqi`, descriptions masquées sous 1280 px.
