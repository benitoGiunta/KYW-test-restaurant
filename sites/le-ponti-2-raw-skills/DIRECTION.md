# Le Ponti 2 · direction (raw-skills, skill website-art-direction)

## Cadre
Site vitrine de 4 pages + 404 (accueil, carte, maison, infos) pour une pizzeria-restaurant italien familial de Jambes.
Public : habitués du quartier, familles, groupes (anniversaires, entreprises). Décision : direction visuelle avant code.
Faits : `data/restaurants/le-ponti-2/donnees.json` seulement. Limites : pas d'histoire, pas d'équipe, pas d'avis, pas de photo de salle ni des espaces de groupe.

## Audit
Observations (preuves visuelles) :
- `photos/06-logo.png`, `07-logo-fond-creme.png` : logo « Le Ponti 2 · Ristorante Italiano », serif classique bordeaux (#5b1520 env.), pont à **trois arches** tracé au trait or (#b08a3e env.), fond crème #fcf8ee.
- `photos/01-facade-nuit.webp` : façade de nuit, enseigne lumineuse en lettres script « Le Ponti 2 », potence « Restaurant », briques brun chaud, vitrines éclairées (noirs bruns #120902, ambre #61441f).
- `photos/02-escalopes.png`, `05-trio-pates.png` : vaisselle **turquoise** (assiettes plates bleu-vert) sur comptoir inox et table bois.
- `photos/04-pizza-maison.png` : pizza roquette-parmesan, bord cloqué, assiette blanche sur inox.
- `photos/03-banniere-facade-texte.png` : visuel composé avec texte incrusté, inutilisable. `photos/cartes/*` : planches illustrées, lecture seulement.
- `site-actuel/` : WordPress 4 pages, bandeau photo + blocs, bouton Barestho jaune flottant ; aucun système graphique propre.
Hypothèses de design :
- Le nom (« ponti » = ponts) et le logo se répondent : le pont est l'objet le plus propre au lieu, plus que la vaisselle.
- La carte (≈ 99 lignes, 15 rubriques) est le contenu principal ; elle doit rester lisible avant d'être décorée.
- Les 4 photos sont correctes mais amateurs (éclaircies, cadrage serré) : traitement commun et formats moyens.

## Trois directions
1. **Les trois arches** (objet : le pont à trois arches du logo, `photos/07-logo-fond-creme.png`).
   Le site se construit en travées : photos dans des fenêtres en arche, sections séparées par un tablier or à arches, carte découpée en trois travées. Crème, bordeaux, trait or.
   Risques : arche = motif courant en décor italien ; tenu parce qu'il s'agit du tracé exact du logo (3 arches surbaissées sous un tablier), et du nom même.
2. **L'enseigne lumineuse** (objet : lettres script rétroéclairées de la façade, `photos/01-facade-nuit.webp`).
   Site de nuit, titres en script lumineux sur brique sombre, halo ambre. Risques : une seule photo de nuit, script difficile à lire, carte longue sur fond sombre fatigante ; proche d'un site de bar.
3. **L'assiette turquoise** (objet : la vaisselle bleu-vert des photos `02-escalopes.png`, `05-trio-pates.png`).
   Disques turquoise comme cadres de plats, carte en « assiettes ». Risques : la pizza est servie sur blanc, le turquoise n'est pas dans le logo ; les cadres ronds rappellent n'importe quelle pizzeria.
Éliminée d'office : la direction « drapeau tricolore / nappe vichy » (valable pour toute trattoria).

## Choix motivé
| Critère | 1 Arches | 2 Enseigne | 3 Assiette |
|---|---|---|---|
| Singularité (propre au Ponti 2) | forte : nom + logo | moyenne | faible |
| Faisabilité avec les photos | 4 photos en fenêtres d'arche, façade entière en portrait | 1 photo utile | 2 photos sur 4 |
| Lisibilité de la carte | fond crème, travées | fond sombre | bonne |
| Aptitude à devenir système (R1) | masque, séparateur, index, repère, plan | titres seulement | cadre seulement |
**Retenue : 1, « Les trois arches ».** L'enseigne script et le turquoise deviennent des matières secondaires (façade en héros de la page maison ; turquoise réservé aux photos, pas à l'interface).

**Concept en une phrase** : « Le Ponti 2 porte un pont à trois arches dans son nom et son logo ; le site se traverse en travées. »
**Objet directeur** : le pont à trois arches du logo, fichier `data/restaurants/le-ponti-2/photos/07-logo-fond-creme.png` (visible en entier dans l'en-tête de chaque page, redessiné en SVG pour les composants).

## Refero (exécution)
Socle D non téléchargé dans cette passe (sobriété, phase 1) : références d'exécution retenues de mémoire de métier, sans copie : fenêtres en arche des menus de trattorias éditoriales, index de carte à repères numérotés, tablier comme filet de section. À reprendre en phase 2 si le temps le permet.
