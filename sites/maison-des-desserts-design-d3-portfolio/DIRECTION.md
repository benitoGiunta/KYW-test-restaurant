# Direction artistique : La Maison des Desserts (D3)

Méthode : skill `website-art-direction` (@13498c1). L'étape « stop for approval » est remplacée par un choix motivé sur des critères écrits. Refero n'intervient qu'après ce choix, pour l'exécution.

## 1. Cadre
- Site : vitrine de 5 pages (accueil, carte, comptoir, maison, infos), maquette d'agence.
- Public : clients du salon de thé (déjeuner, goûter), clients du comptoir (pain, pâtisseries, chocolats, commandes de fêtes), visiteurs du vieux Namur.
- Décision : quelle direction visuelle, tirée d'un objet réel du lieu, porte le site.
- Contraintes : faits tirés uniquement de `donnees.json` ; photos du dossier, sans banque d'images ; AA, 390/1440 px, contenu visible sans JS.
- Critères de sélection (écrits avant de comparer) : **C1 singularité** (la direction ne peut servir à aucun autre restaurant), **C2 faisabilité avec les photos** (l'objet est visible, en résolution suffisante, sans logo improvisé), **C3 lisibilité de la carte** (142 lignes de carte avec prix).

## 2. Inventaire des preuves et limites
- `photos/` : 18 JPEG et le logo (`19-logo.png`, 330 × 150, doré sur fond transparent). Trois vignettes (16, 17, 18) sont vraisemblablement des photos de banque d'images : **écartées**. 09 ne fait que 640 px de large et 10 que 1013 px : usage réduit.
- `site-actuel/` : captures de l'ancien site (vitrine de Noël en héros sous un voile sombre, titre en didone type Playfair, boutons dorés, bascule clair/sombre).
- `dossier.md` : utilisé seulement comme matière visuelle (enseigne, palette observée).
- Limites : aucune photo de personne, de chocolats maison (17 est une photo de banque d'images), de petit déjeuner ni de crêpe ; l'enseigne n'occupe qu'environ 25 % de la largeur de 02.

## 3. Audit de l'existant
**Observations**
- Le héros actuel (01) est couvert d'un voile brun et d'un titre centré en didone : la vitrine perd sa couleur.
- Typo : didone d'affichage + sans-serif neutre, or/crème sur fond sombre chaud. C'est le registre « salon chic » commun à la catégorie.
- La carte n'existe qu'en PDF dans une visionneuse : illisible sur mobile.
- Les photos de pâtisseries de la maison (07, 08, 09, 10) ont toutes la même mise en scène : une **petite étiquette blanche piquée dans le gâteau**, qui porte le logotype en noir, avec « La / Maison / des Desserts » en escalier et « E. de HUCORNE » en capitales espacées.
- La façade de jour (02) porte une **enseigne potence vert émail, lettrée au néon** : « Pâtissier Chocolatier / La Maison des Desserts / Tea-Room ».
- Les salons (03, 04, 05) : murs à **larges rayures anthracite et gris**, tableau à cadre doré, appliques laiton, chaises noires, tables blanches.

**Hypothèses de design**
- L'ancien site emprunte un code générique (didone + or + voile) alors que la maison possède déjà un objet graphique imprimé, l'étiquette, présent sur chaque produit.
- Le fond noir mat des photos 07 et 08 peut devenir un fond de page : la photo se fond alors dans la page au lieu d'être posée dans un cadre.
- La carte, longue et dense, demande un support clair : encre noire sur blanc.

## 4. Trois directions

### A. « L'étiquette piquée »
- **Objet réel** : l'étiquette blanche piquée dans chaque pâtisserie, logotype noir en escalier (photos `07-patisserie-entremets-chocolat.jpg`, `08-patisserie-entremets-rouge.jpg`, `09-patisserie-dome-chocolat.jpg`, `10-patisserie-entremets-dore.jpg` ; marque elle-même : `19-logo.png`).
- **Concept** : le site est l'étiquette. Chaque page porte une étiquette blanche légèrement inclinée qui donne son nom ; les produits et les plats sont présentés comme des étiquettes (des cartels) ; le fond noir mat des photos de plateau devient le fond des sections d'apparat.
- **Système** : deux sols seulement, le noir de plateau (#1D2022, prélevé dans 07) et le blanc d'étiquette (#F5F5F2, blanc froid, pas crème) ; encre noire. Logo réel imprimé en noir sur l'étiquette, comme sur le produit. Titres en géométrique (Jost), parents de la ligne « E. de HUCORNE » ; texte en serif de lecture (Source Serif 4) ; aucun italique.
- **Public** : immédiatement reconnaissable par les clients, puisque c'est l'objet qu'ils voient sur chaque gâteau.
- **Risques** : l'inclinaison peut devenir un gimmick si elle est répétée partout (règle : une étiquette inclinée par écran au plus). Le blanc et noir peut sembler froid (compensé par la chaleur des photos).
- **Implications** : typo = composition en escalier du logotype ; couleur = noir et blanc avec un seul accent ; espacement = marges d'étiquette (cartels serrés, aplats généreux) ; imagerie = produits sur plateau noir, la maison en bandes ; hiérarchie = l'étiquette porte toujours l'information principale.

### B. « Le néon de la rue Haute Marcelle »
- **Objet réel** : l'enseigne potence vert émail lettrée au néon blanc-vert (`02-facade-jour.jpg`, en haut à droite).
- **Concept** : la nuit dans la rue ; vert bouteille profond, lettrage cursif lumineux, halo.
- **Système** : fond vert émail (#2A3E36), texte et filets néon (#279562 / blanc), une cursive pour les titres.
- **Risques** : l'enseigne ne mesure qu'environ 500 px dans 02 (au-delà, elle serait agrandie) ; reproduire son lettrage cursif reviendrait à **improviser un logo** ; 142 lignes de carte en clair sur vert sombre avec halo nuisent à la lecture.
- **Implications** : héros obligatoirement recadré sur une petite zone de 02 ; typo cursive de substitution.

### C. « Les rayures du salon »
- **Objet réel** : le papier peint à larges rayures anthracite et gris, le cadre doré et les appliques laiton (`04-salle-tableau-rayures.jpg`, aussi 03 et 05).
- **Concept** : les rayures deviennent la grille de colonnes ; l'or des cadres sert d'accent.
- **Système** : anthracite et gris alternés, filets dorés, serif classique.
- **Risques** : rayures, or et serif forment le vocabulaire de n'importe quel salon de thé « à la parisienne » : la direction **pourrait servir à un autre établissement**.

## 5. Comparaison et recommandation
| Critère | A Étiquette | B Néon | C Rayures |
|---|---|---|---|
| C1 singularité | forte : l'objet porte le nom de la maison et figure sur 4 photos de produits | très forte | **faible : éliminatoire** |
| C2 faisabilité photos | forte : 4 photos en 2000 px, logo réel disponible | faible : objet de 500 px, logo à improviser | moyenne |
| C3 lisibilité carte | forte : noir sur blanc, cartels | faible : clair sur vert sombre | moyenne |

**Recommandation (choix retenu)** : **A, « L'étiquette piquée »**. De B, on garde seulement la teinte de l'enseigne (#279562, assombrie en #1C7049 pour le texte) comme accent unique, réservé aux liens, au focus, pour relier la page à la rue. C est éliminée par le critère C1.

Évidence manquante : aucune photo des chocolats ni du petit déjeuner. Ces zones utilisent le substitut graphique (étiquette typographique sur noir de plateau) au lieu d'une image.

## 6. Exécution (Refero, après le choix)
Refero MCP n'étant pas disponible, les références d'exécution viennent des références embarquées de la skill (`typography.md`, `color.md`, `craft-details.md`, `anti-ai-slop.md`) et de modèles d'exécution connus, choisis pour **exécuter A** et non pour en proposer une autre :
- **Cartels de musée** : petit carton blanc, titre court, matière/format, une ligne de prix ou de date. Modèle de la carte et des produits du comptoir (« étiquettes »).
- **Fiches produits d'Aesop** : listes en registre (« ledger »), hiérarchie par la graisse plutôt que par la taille, beaucoup d'air autour d'un texte court. Modèle des colonnes de la carte.
- **Pages produit de Pierre Hermé Paris** : produit seul sur aplat uni, sans décor. Modèle du héros d'accueil, où la photo 07 se fond dans le noir de page.
- Garde-fous tirés d'`anti-ai-slop.md` : pas de fond crème, pas de mot en italique coloré, pas de rangée de cartes, pas de texte à gauche et image à droite par défaut.
