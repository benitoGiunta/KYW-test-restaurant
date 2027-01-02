---
name: Grains de Folie — le tablier brodé
colors:
  tablier: "#141414"
  toile: "#1F1C1A"
  broderie: "#F3EEE6"
  nappe: "#EAE3D8"
  paraphe: "#E9511D"
  encre: "#141414"
typography:
  affiche: { fontFamily: Cinzel, fontWeight: 600 }
  lecture: { fontFamily: Figtree, fontWeight: 400 }
rounded: { poche: 0 0 28px 28px }
---

# DESIGN — Grains de Folie (raw-skills)

## Implementation principles
1. Le tablier noir brodé (`photos/01-serveuse-tablier-coupes.jpg`) est le système : chaque page en porte au moins un composant visible au premier ou au deuxième écran.
2. Faits seulement depuis `data/restaurants/grains-de-folie/donnees.json` ; aucune formule n'a de prix : « Sur devis » une seule fois par page de formules.
3. L'action principale est la **demande de devis** (lien réel `https://www.grains-de-folie.be/devis/`), bouton plein orange à texte noir.
4. Statique d'abord : tout est lisible sans JS ; le mouvement (phase 2) ne fait que révéler.
5. Une scène par accueil, une forme exclusive par page, jamais deux sections photo/texte de suite.

## Palette du lieu (R9)
| Jeton | Valeur | Tirée de |
|---|---|---|
| tablier (fond sombre) | `#141414` | tablier, `01-serveuse-tablier-coupes.jpg` (mesure `#1D1917`, approfondi) |
| toile (fond sombre 2, matière) | `#1F1C1A` + trame sergé en CSS | coton du tablier, `01` |
| broderie (texte sur sombre, fond clair 1) | `#F3EEE6` | fil blanc du logo brodé, `02-serveuse-plateau-verrines.jpg` |
| nappe (fond clair 2) | `#EAE3D8` | nappes, `16-menu-table-fleurs.jpg` |
| paraphe (accent unique) | `#E9511D` | script « de Folie », `33-logo.png` (mesuré) |
Contrastes : broderie / tablier 16,9:1 ; paraphe / tablier 5,2:1 (texte d'accent seulement sur sombre) ; encre / paraphe 5,2:1 (bouton) ; encre / nappe 14,8:1. L'orange n'est jamais du texte sur fond clair.
Fonds : 3 au plus (tablier, broderie, nappe) ; la toile est la matière du tablier.

## Deux voix (R8)
- Affiche : **Cinzel 600** — capitales romaines évasées, reprises des capitales « GRAINS » du logo. Titres seulement.
- Lecture : **Figtree** variable 400–700 — grotesque douce, lisible à 16–18 px.
- Le script « de Folie » n'est jamais imité en police : il vient du logo (image).
- Échelle (5 niveaux) : 0,875 rem (étiquettes, ≥ 15 px réels) · 1,0625 rem (corps) · 1,5 rem · 2,75 rem · clamp(3,25 rem, 7,5 vw, 7,5 rem) (h1). Un seul effet > 100 px par page.
- Polices : woff2 auto-hébergées, 15 + 20 Ko, préchargées.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Bavette** | masque `clip-path` en silhouette de tablier (bavette étroite, bretelles, jupe large) sur la photo de tête | accueil (scène), formules, maison, lieux, contact |
| **Cordon** | SVG d'un cordon noué orange (le paraphe du logo devenu lien du tablier) : séparateur dessiné entre sections, remplace les filets | toutes les pages |
| **Poche** | bloc sombre aux coins bas arrondis, **surpiqûre** en pointillé intérieur : une formule, un fait, un contact par poche | accueil, formules, maison, contact |
| **Écusson brodé** | logo clair sur toile, en en-tête et dans la scène, comme brodé sur le tablier | toutes les pages (en-tête) |
| **Toile** | trame sergé CSS (diagonales 1 px) sur les fonds sombres | toutes les pages |

Révision 1 : la Bavette garde sa silhouette marquée sur l’accueil (tablier réel) ; sur formules, maison et lieux, la variante `doux` (épaules peu échancrées) évite de mutiler les sujets photographiés sans tablier.

## Direction photo (skill design-imagery-photography, R5, R6, R7)
Inventaire : dimensions de `photos/index.json`, vérifiées par PIL (planche `gdf-raw-planche.jpg` du scratchpad). Ratios fixés : **4:5** (portrait, bavette), **3:2** (paysage), **1:1** (poches). Traitement commun : légère désaturation chaude (`filter: saturate(.92) contrast(1.04)`), jamais de filet autour d'une photo. Affichage max = largeur source / 1,5.

| Rang | Photo | px | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|---|
| 1 | 01-serveuse-tablier-coupes | 1806×2131 | 5 | Héros accueil (bavette, scène) | 1204 |
| 2 | 17-buffet-chaud-service | 2400×1600 | 4 | Photo pleine largeur accueil + formule buffet | 1600 |
| 3 | 24-tables-evenement-salle | 2400×1598 | 4 | Héros lieux | 1600 |
| 4 | 23-repas-table-longue | 2000×1814 | 4 | Héros maison | 1333 |
| 5 | 19-buffet-carte-echoppe | 2400×1600 | 4 | Héros formules (bavette) | 1600 |
| 6 | 04-plateau-bouchees-cocktail | 2048×1366 | 4 | Formules, walking dinner | 1365 |
| 7 | 21-plancha-burgers | 2048×1365 | 4 | Formules, food truck (cuisson) | 1365 |
| 8 | 12-food-truck-sandwich | 1800×2400 | 4 | Formules, food truck | 1200 |
| 9 | 13-table-verres-assiette | 1067×1600 | 4 | Formules, dîner assis | 711 |
| 10 | 27-table-terrasse-guirlandes | 2000×1331 | 4 | Formules, garden party | 1333 |
| 11 | 06-bar-grains-de-folie | 1365×2048 | 4 | Héros contact (bavette) | 910 |
| 12 | 02-serveuse-plateau-verrines | 1600×2400 | 4 | Accueil, poche « walking dinner » | 1066 |
| 13 | 22-bols-salades, 20-crudites-sauces, 09-mini-burgers, 05-verrines | 2000/2400/1350/1280 | 4 | Accueil, bande « ce qui sort des cuisines » | ≤ 900 |
| 14 | 26-barman-bar-evenement | 2000×1333 | 4 | Maison | 1333 |
| 15 | 10-fontaines-boissons, 11-huitres-planche | 2048 / 1350 | 4 | Lieux (réceptions) | ≤ 900 |
| 16 | 29-salle-briques-table-ronde | 1067×1600 | 3 | Lieux, petit format | 711 |
| 17 | 16-menu-table-fleurs | 1067×1600 | 4 | Maison (dîner) | 711 |
| 18 | 31 / 32 portraits | 1067×1600 | 4 | Maison, équipe (noms de donnees.json) | 480 |
Écartées : 03 (1024 px, doublon de 02), 07 (qualité 3, flou de mouvement), 08 (qualité 3, vapeur sans plat), 14 (1024 px), 15 (qualité 3), 18 (doublon de 17), 25 (qualité 3), 28 (qualité 3), 30 (667 px, trop petite et lieu d'un partenaire).
Un héros par page, jamais la même photo en héros sur deux pages. Sans objet pour R7 : les photos de service suffisent.

## Do's and Don'ts (R1 à R22)
- R1 Do : bavette, cordon, poche, écusson, toile sur chaque page. Don't : un tablier seulement en photo.
- R2 Don't : charpente commune (héros moitié/moitié → liste à filets → photo/texte → bande numéro → pied). Do : scène pleine page sur l'accueil, forme exclusive par page (voir PLAN-SECTIONS.md).
- R3 Do : premier écran plein à 1440×900, titre en surimpression sur la bavette.
- R4 Do : h1 ≥ 88 px à 1440, « Traiteur d'événements à Namur » (quoi + où), jamais une copie du logo.
- R5 Do : table ci-dessus, srcset jusqu'à la largeur native. Don't : filet autour d'une photo.
- R6 Do : le héros montre le service en tablier et les coupes (01), en couleur.
- R7 Sans objet (photos suffisantes) ; jamais d'icône agrandie.
- R8 Do : Cinzel + Figtree, ≥ 15 px, 5 niveaux, un seul effet > 100 px par page.
- R9 Do : 3 fonds, 1 accent, la toile en matière, changements dessinés par le cordon.
- R10 (phase 2) : entrée, révélation du cordon qui se noue au défilement, survol « surpiqûre » (pointillé qui se resserre + décalage), view-transition sur la bavette ; tout coupé en reduced motion.
- R11 Do : 5 formules < 15 lignes = une seule composition (le tablier à cinq poches), sans sous-navigation ; « Sur devis » une seule fois.
- R12 Sans objet : donnees.json ne donne aucun prix. Aucun prix inventé.
- R13 Do : l'accueil nomme les 5 formules dans les poches.
- R14 Don't : horaires, statut ouvert, année de création (2022/2023 contradictoires), ancienneté (20/30 ans), avis.
- R15 Do : un fait développé à un seul endroit (équipe → maison, salles → lieux, coordonnées → contact, pied en une ligne).
- R16 Do : bouton « Demander un devis » plein orange ; téléphone en très grand une seule fois (contact) ; en-tête sticky avec le logo réel ; liens externes signalés par l'icône SVG et « (nouvel onglet) » ; plan stylisé sur contact ; Instagram, Facebook, LinkedIn mis en avant ; pied restaurant complet au-dessus du pied KYW.
- R17 Do : héros mobile composé à part (object-position explicite), marque + image + CTA dans 390×844.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200×630 composées (public/og), favicon, apple-touch-icon, canonical, JSON-LD (FoodEstablishment, parent de Restaurant : Grains de Folie n'a pas de salle), 404 de marque ; `verifier-livraison.mjs`.
- R20 (phase 3) : relecture visuelle composant par composant.
- R21 Don't : aucun glyphe ↗ → ✓ ☎ ✉ ★ ; une seule icône SVG `Fleche.astro`.
- R22 Do : aspect-ratio + object-position sur chaque recadrage ; aucun `overflow-x` sur html/body ; pas de largeur en JS.

## Outils raw-skills
Retenus (5)
- **O2 Héros photo à fond perdu** : 01 est nette et assez large (1806 px) ; elle remplit la bavette de la scène d'accueil.
- **O3 Photo pleine largeur à mi-accueil** : 17 (buffet chaud, 2400 px) montre le service en action.
- **O7 Plats signatures en affiche** (forme « grille de rubriques illustrées ») : les 5 formules, chacune avec sa photo, sans prix.
- **O9 Contraste d'échelle des titres** : direction typographique en capitales d'affiche.
- **O11 Une section par espace** (adapté) : page lieux, réceptions en salle, en serre, en plein air.
Écartés
- O1 : le nom est porté par le logo brodé ; un h1 « nom géant » copierait le logo (R4).
- O4 : aucun chiffre réel sûr (ancienneté contradictoire, pas d'avis) ; seul « 11 salles partenaires » existe, insuffisant pour un bandeau.
- O5 : aucune note ni distinction.
- O6 : aucun prix.
- O8 : aucun horaire (traiteur sur devis).
- O10 : l'ouverture côte à côte serait la même sur toutes les pages intérieures (R2).
- O12 : carte courte (5 formules).

## Mouvement (R10, phase 2)
Tout vit sous `html.motion` (posé par un script inline seulement sans `prefers-reduced-motion`) et dans `@media (prefers-reduced-motion: no-preference)` ; aucune boucle infinie ; courbe commune `cubic-bezier(0.22, 1, 0.36, 1)` (sortie douce), durées de 0,6 à 1,3 s pour l'entrée, 0,25 à 0,35 s pour les survols.
- **Entrée** : le h1 monte ligne à ligne (translate + opacité, 90 ms de décalage), la photo se resserre dans la Bavette (`scale` 1,07 → 1), la surpiqûre de la Bavette se coud de haut en bas (`clip-path`), chapeau et actions suivent (0,34 et 0,46 s).
- **Révélation liée à l'objet** : chaque Cordon se noue au défilement (`pathLength="1"`, `stroke-dashoffset` 1,05 → 0) ; poches, formules, espaces et cartons se posent en cascade (70 ms par rang). L'état caché exige la classe `io`, posée par `src/scripts/mouvement.js` : sans script, rien n'est caché.
- **Signature** : le tablier suit le pas du serveur — au pointeur (souris seulement), la Bavette se balance autour de ses bretelles (`rotate` ±2,2°, origine en haut, variable `--bal`).
- **Transition de page** : `@view-transition { navigation: auto }`, la Bavette d'ouverture est l'élément partagé (`view-transition-name: bavette`, 600 ms) ; l'ancienne page sort en 0,24 s avant que la nouvelle n'entre (0,2 s de retard) : pas de superposition de textes ; l'en-tête reste fixe (`view-transition-name: entete`).
- **Survols** : boutons (fond + arrondi de poche + flèche), liens texte (style et écart du soulignement), nav (filet pointillé, fond, arrondi bas), écusson (rotation + échelle), numéro (couleur, soulignement, échelle), poches (soulèvement, fond creusé, surpiqûre orange resserrée).
