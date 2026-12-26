# Révision 2 · entreprise-generale-v3-d05 (jury p2, 26/12/2026)

Verdict calculé recopié dans `JURY-2.md` (A_REVISER, note stricte 6,8). Mesures : scripts du scratchpad
(`entreprise-generale-v3-d05r2/mesure.mjs`, `ecran2.mjs`), port 6368 ; journaux `.logs/entreprise-generale-v3-d05r2-*`.

## Arbitrages

- **H1 de l'accueil (F2) contre la grille 66/34 du cahier** : le critique propose d'élargir le panneau ou de réduire
  le corps. Les deux sont faits, sans changer de direction : grille 60/40, h1 `clamp(2.125rem, 1rem + 2vw, 3.5rem)`
  avec `text-wrap: balance` (44,8 px à 1440, 43,3 à 1366, sous le plafond de 56 px du cahier). Pour que le h1 reste le
  plus grand texte (R2/R3), les titres de section de l'accueil (Services, Parlez-nous de vos travaux), le téléphone du
  devis et la phrase d'engagement passent sous lui (≤ 40 / 42 px).
- **Grandes cartes pleine largeur (F2) contre « réalisations teintées en rangée » du cahier** : les cartes gardent la
  teinte de leur matière (fond-teinte), photo à gauche, texte à droite ; la rangée une à une reste la signature majeure
  de l'accueil seulement (R3).
- **Déroulé identique (F2) contre R6 (« service : … déroulé … »)** : le déroulé reste sur chaque page service, réduit à
  une bande (garde-fou v3 : « un bloc identique sur toutes les fiches : une ligne commune au plus ») ; son bouton
  « Demander un devis » est retiré (F3 : quatre appels sur la page). Il n'est pas réécrit par service : la méthode du
  dossier est une seule (`methode`, 3 étapes), l'adapter inventerait des étapes.
- **Filet de teinte du registre (écho R3 de DESIGN.md) contre F3 « filets sans légende »** : retirés (le critique prime
  sur un écho), la teinte reste en tête de fiche et sur les cartes.
- **« Copier ma demande » (F2)** : aucun envoi direct possible (aucun service d'envoi au dossier, socle sans
  back-end) ; la forme « copier ma demande » est prise, ajoutée par le gabarit au bloc de succès du Formulaire du socle
  (événement `formulaire:succes`), le composant n'est pas modifié.

## Corrections

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 26 | F1 | R8 site cru : un seul fond, sections indistinctes | fait | plan « enduit » `#E5DACB` (`.fond-enduit`, filets haut/bas) en alternance avec le crème : accueil (services), fiches (Le projet, galerie après séquence), services (Pour quels projets, questions) ; bande bois du déroulé ; cartes teintées. Aucun schéma dans le gabarit (rien à retirer). Captures `p-1440_services_extensions_.jpg`, `p-1440_realisations_combles-amenages_.jpg` |
| 12 | F1 | Fiche bâtiment en pierre sans photo en tête | fait | `enTete: false` retiré : transformation-03 (parement posé, 4:5, ≤ 500 px) en tête ; capture `p-1440_realisations_batiment-en-pierre_.jpg` |
| 1 | F2 | Ligne « matière » sous le titre des fiches (R11) | fait | `fiche-tete__matiere` retirée des 9 fiches ; mots compensés par « Dans nos services » (poste + service lié) |
| 2 | F2 | Combles : tête floue et sombre, poutre absente | fait | tête = renovation-03 (pièce, fenêtre de toit, poutre ancienne), format naturel, 600 px au plus (« en petit ») ; renovation-01 passe sous le texte du projet |
| 13 | F2 | Services : « Nos réalisations » 1-2 cartes dans une grille de quatre | fait | composant `GrandesCartes.astro` : cartes pleine largeur 5/7, photo 3:2 + nom, service, contexte du chantier, « Voir le chantier » |
| 14 | F2 | « En photos » : 1-2 vignettes au quart de largeur | fait | galerie de 1-2 vues posée sous le texte du projet, à la largeur de la colonne, format naturel ; section « En photos » gardée pour 3 vues et plus |
| 15 | F2 | H1 de l'accueil en 5 lignes | fait | 3 lignes à 1440 (44,8 px) et 1366 (43,3 px), 3 à 390 ; capture `1440_.png` |
| 16 | F2 | Six services en texte seul | fait | prop `photos` ajoutée à `Services.astro` (vignette 4:5, alt vide, lien porté par le nom) : accueil et /services/ ; photos de `SERVICES_D05` (aucune déjà à l'accueil). Points médians remplacés par une phrase (virgules) sur /services/ ; capture `ecran2-1440.png` |
| 17 | F2 | Bloc « Comment se passe le chantier » identique | fait (bande) | voir Arbitrages |
| 18 | F2 | Extensions : « Pour quels projets » en deux mots ; pages < 250 mots | fait | `PROJETS` (d05.ts) : chaque projet dit ce qu'il demande, tiré des fiches (extensions, rénovation, toiture et façade), et « À voir » renvoie aux chantiers (postes des fiches) pour les autres services. Mots : extensions 242 → 308, toiture 246 → 303, rénovation 286 |
| 19 | F2 | Formulaire : seulement un e-mail préparé | fait | `CopierDemande.astro` (contact et accueil) : bouton « Copier ma demande » à côté de « Ouvrir l'e-mail », annonce en `role=status` |
| 3 | F3 | Galeries à 1-2 vues et grilles de service à 2 cartes | fait | = 13 et 14 |
| 4 | F3 | Fiche pierre sans photo d'en-tête | fait | = 12 |
| 5 | F3 | h1 sur 6 lignes | fait | = 15 |
| 6, 23 | F3 | Registre : 9e carte orpheline, carte abords sans marches, filets sans légende | fait | 3 colonnes au bureau (3 rangées pleines), filets retirés, carte abords sur exterieur-04 (marches et palier) ; vignettes 4:3 au bureau (renovation-03 sinon agrandie au-delà de 600 px) |
| 7 | F3 | alt « Longère en brique rénovée » sur une photo en cours | fait | `ALT` (d05.ts) : « Longère en brique : toiture neuve… ; abords en sable » (mesuré sur /services/toiture-facade/) |
| 8 | F3 | « chiffrage poste par poste » | fait | revenu à « devis clair et détaillé » (contact, fiches maison et annexe brique, FAQ) ; `grep 'poste par poste' src` : 0 hors données brutes |
| 9 | F3 | Déroulé identique ; extensions en deux mots | fait | = 17 et 18 |
| 10 | F3 | Voisines d'un autre service ; « Dans nos services » inertes | fait | voisines du même service seulement (à défaut : même teinte, titre « Réalisations voisines ») en grandes cartes + lien « Tout le service … » ; postes en liste de liens soulignés avec le service et une flèche |
| 11 | F3 | 7 WARN | en partie | phrases-copiees-accueil 0 ; page-pauvre 6 → 4 (voir Contrôle) ; image-surdimensionnee des vignettes corrigée (`sizes` 120 px sous 640) |
| 20 | F3 | Étape par étape : photo petite dans de grands vides | fait | étapes à 45 svh (au lieu de 55) ; cadre 4:3 en `contain` (les photos de la grange sont plafonnées à 500 px : pas d'agrandissement possible) ; la règle de la fiche double ses classes (la règle scoped de `Sequence.astro`, plus spécifique, l'emportait) ; corrige aussi garage-piscine-04 agrandie à 1120 px pour 600 dans un cadre portrait |
| 21 | F3 | Sous-titre sans toiture et façade | fait | « Gros œuvre, extensions, transformations, toiture et façade, aménagements intérieurs et extérieurs. » |
| 22 | F3 | « Demander un devis » ×4 sur les pages service | fait | bouton du déroulé retiré (3 restent : en-tête, héros, fin) |
| 24 | F3 | Fil d'Ariane : page courante hors ligne de base | fait | `.fil li` en inline-flex centré : bas des trois libellés à 250 px (1366×768) |
| 25 | F3 | « Précédent » désactivé illisible sur la brique | fait | pastille crème, texte #6b655e, opacité 1 (mesuré à 1440, 1366, 390) |

## Contrôle

- Rebuild `scripts/build-site.mjs`, élagage, `controle-gabarit.mjs --port 6371` → `qa/controle-revision.json` :
  **0 FAIL**, 4 WARN page-pauvre (fiches annexe bois, combles, salle de bain, abords ou terrasses : 214 à 246 mots au
  contrôle). La ligne matière retirée (R11) et les voisines limitées au même service ont coûté des mots ; compensés par
  les postes liés à leur service et la ligne « Travaux : … » des grandes cartes (données de la fiche), sans remplissage.
- Mesures maison (20 pages, 1440, 1366×768, 390) : scrollWidth = largeur partout ; aucun texte plus grand que le h1
  (accueil : h1 44,8 / 43,3 / 32 px, plus grand autre texte 42,4 / 41,3 / 28,6) ; h1 de l'accueil sur 3 lignes aux
  trois largeurs ; mots visibles des fiches 239 à 355 (`innerText` de main), services 244 à 308.
- Largeur peinte contre `largeur_max` (99 images à 1440) : seule reste la photo de héros annexe-05 (1513 pour 1400,
  cover sur toute la hauteur d'écran), antérieure à cette révision et inchangée par la grille 60/40 (largeur peinte
  gouvernée par la hauteur).
- `apercu.png` recopié (haut de l’accueil changé). Séquences des fiches (garage, pierre, annexe brique) : cadre 500×375 en `contain`, étape 405 px à 1440×900 et 346 px à 1366×768.
