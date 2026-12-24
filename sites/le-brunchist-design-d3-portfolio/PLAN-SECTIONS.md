# Plan de sections · D3 (skill `section-layout-systems`)

Établi avant le code de chaque page. Arbre de décision de la skill : *comparer → tableau / registre côte à côte ; processus → chronologie / récit numéroté ; montrer → galerie / planche d'objet ; specs, listes → registres, lignes groupées ; émotionnel → média pleine largeur et prose, pas de cartes.*
Règles : aucun motif trois fois de suite sur une page ; pas de rangée de cartes (aucun élément répété du site ne la justifie : 6 spécialités sans prix ni photo, 2 articles, 7 jours) ; héros tous différents (voir DESIGN.md, Direction d'image).

## Accueil (`/`)

| # | Section | Forme du contenu | Motif |
|---|---|---|---|
| 1 | Héros | identité + quand/où + action (émotionnel + pratique) | **Planche d'objet asymétrique** : texte à gauche, « L'assiette du matin » 1:1 débordant à droite |
| 2 | Au menu | courte liste de 6 noms, sans prix (catalogue léger) | **Liste courante typographique** (noms enchaînés en grand, séparés par des points médians) + lien vers la carte |
| 3 | L'esprit | récit court : 2022, Mélisande et Arnaud, local et fait maison (émotionnel) | **Prose éditoriale** à large marge + petit sceau en marge |
| 4 | On en parle | 2 preuves presse comparables (titre, média, date) | **Registre de preuves côte à côte** (deux colonnes séparées par un filet vertical) sur bande nappe |
| 5 | Venir | horaires, adresse, appel (pratique, action finale) | **Bande pleine largeur « banne »** (verte, inverse) |

Enchaînement : planche → liste courante → prose → registre côte à côte → bande. Aucun motif répété.

## Carte (`/carte/`)

| # | Section | Forme du contenu | Motif |
|---|---|---|---|
| 1 | Héros | titre + note « Prix et carte du jour affichés sur place » | **Bande média 21:9** : « La pile dépareillée » + titre en dessous à gauche |
| 2 | Les assiettes | 3 groupes de spécialités (œufs et tartines / douceurs / à la tasse, au verre) | **Registre groupé** : intitulé de groupe en colonne gauche collante (desktop), lignes nom + note à droite, filets 1 px |
| 3 | Ce qui guide la cuisine | 2 valeurs (local, fait maison) | **Paire d'énoncés** en très grand, séparés par un filet (pas de cartes) |
| 4 | Appel | action | **Bande pleine largeur « banne »** |

Enchaînement : bande média → registre groupé → paire d'énoncés → bande. Aucun motif répété.

## Histoire (`/histoire/`)

| # | Section | Forme du contenu | Motif |
|---|---|---|---|
| 1 | Héros | origine : un couple, une année, une ville | **Planche d'objet inversée** : « La marque au revers » 1:1 à gauche, titre et chapeau à droite |
| 2 | Le parcours | séquence : 2022 ouverture → rue des Brasseurs → Place d'Armes 8 | **Chronologie** horizontale (desktop), verticale (mobile), étapes numérotées sur un filet |
| 3 | Deux mots | 2 valeurs | **Prose éditoriale** (chapeau large, deux paragraphes courts) |
| 4 | Dans la presse | 2 articles | **Registre de preuves** en lignes pleine largeur (date / média / titre) |
| 5 | Appel | action | **Bande pleine largeur « banne »** |

Enchaînement : planche → chronologie → prose → registre → bande. Aucun motif répété.

## Infos pratiques (`/infos/`)

| # | Section | Forme du contenu | Motif |
|---|---|---|---|
| 1 | Héros | état du jour + titre | **Planche d'objet** : « L'assiette-cadran » 1:1 à droite, titre et état du jour à gauche |
| 2 | Horaires | 7 jours × statut (données tabulaires) | **Tableau** (`<table>`, chiffres tabulaires), jour courant marqué |
| 3 | Adresse et accès | une adresse + itinéraire | **Fiche d'adresse éditoriale** : adresse en très grand, lien itinéraire, note d'ancienne adresse |
| 4 | Contact | téléphone, Instagram, Facebook | **Lignes groupées** (libellé / valeur / lien) |

Enchaînement : planche → tableau → fiche → lignes groupées. Les « lignes groupées » et le « tableau » ne sont pas adjacents.

## QA (captures Playwright 1440, 390, 1440 reduced-motion ; `rd/d3/shots2/`)

**Motifs rendus = plan** (liste des `main > section` relevée par script, puis vérifiée à l'œil) :
- Accueil : planche → liste courante → prose à marge → registre côte à côte (nappe) → bande banne. Conforme.
- Carte : bande média 21:9 → registre groupé → paire d'énoncés → bande banne. Conforme.
- Histoire : planche inversée → chronologie → prose à marge → registre de preuves en lignes (nappe) → bande banne. Conforme.
- Infos : planche → tableau → fiche d'adresse (nappe) → lignes groupées. Conforme.
- Aucun motif trois fois de suite ; aucune rangée de cartes. Mobile : chronologie devient verticale, registres en une colonne, côte à côte empilé avec filet horizontal : compositions tenues.

**Images (substituts)** :
- Ratios rendus = ratios du système : assiettes 1:1 (rendu 1,00 / viewBox 1,00), pile 21:9 (2,33 / 2,33). Aucun SVG agrandi au-delà de son dessin (traits non dégradés, vectoriel).
- Point focal : assiette du matin au tiers droit (desktop), pile au tiers gauche, tampon dans l'assiette au tiers gauche, arc en haut du cadran. Mobile : cadran centré et entier (l'arc restait coupé en 1re passe).
- Voile sous texte : sans objet, aucun texte n'est posé sur une image (défaut constaté en 1re passe sur mobile accueil : le surtitre chevauchait l'assiette, corrigé).
- Héros tous différents : assiette festonnée or / pile dépareillée / revers à tampon bleu / cadran à filet rose.
- Reduced-motion : aucune rotation ni tracé, état final identique, tout le contenu visible.

**Correction unique appliquée** : chevauchement texte/assiette et arc coupé sur mobile ; pile trop basse dans son 21:9 (9 assiettes au lieu de 5) ; sceau d'accueil recadré (trop petit) ; espaces insécables dans guillemets et horaires ; vide sous les héros réduit.
