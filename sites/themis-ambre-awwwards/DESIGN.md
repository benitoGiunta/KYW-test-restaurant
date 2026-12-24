# Themisambre : « Au confluent »

## Brief
- Sujet : cabinet d'avocats à Namur, Avenue Reine Astrid 4 (SRL Themisambre). Deux avocats, une secrétaire juridique.
- Publics : particuliers (famille, pénal, civil), entreprises et indépendants, parties à un conflit ouvertes à la médiation, confrères qui orientent.
- Métier : appeler, prendre rendez-vous, trouver sa matière, venir au cabinet.
- Ressources : textes du site (matières, médiation, honoraires complets, mentions), trois portraits, photos de salles d'audience. Pas d'horaires ni de déroulé du premier rendez-vous : sections absentes.
- Contraintes : statique, base `/themis-ambre/awwwards/`, déontologie avocats v1.

## Concepts
| Concept | Territoire | Phrase | Mise en page, verbe, typo, palette, signature, frame, ancre | Orig. | Adéq. | Fais. | Port. |
|---|---|---|---|---|---|---|---|
| Au confluent (retenu) | lieu et mot du cabinet | Deux courants du droit se rejoignent à une adresse | deux rives puis un lit ; confluer ; Gambetta et Switzer ; bleu pétrole et rouge de la charte ; tracé des courants (motion.md, dessin SVG au défilement) ; frame : les six brins qui se joignent ; ancre : « Au confluent du droit traditionnel » (cabinet.txt) | 4 | 5 | 5 | 1 |
| La pièce cotée | dossier et audience | Chaque matière est une pièce de la farde | pile d'intercalaires ; coter ; grotesque étroite ; papier et encre ; feuilles collantes ; frame : l'onglet ; ancre : conditions générales détaillées | 2 | 3 | 4 | 4 |
| Trois voisins | ville | Entre Palais, Parlement et Citadelle | plan typographique ; situer ; antique ; pierre bleue ; itinéraire tracé ; frame : quatre noms ; ancre : phrase d'adresse du cabinet | 3 | 3 | 4 | 3 |

Test de l'échange : « Au confluent » est le mot de la présentation de ce cabinet ; avec un autre nom et un autre texte, la phrase tombe. Choix : seul concept qui porte aussi la médiation (deux parties, un accord). « Trois voisins » donne la ligne d'adresse sous le confluent.

## Concept Card
- Idée : deux rives de matières qui se rejoignent en un seul lit, le cabinet.
- Métaphore : le confluent.
- Signature (et recette) : faisceaux SVG (`components/Lit.astro`, `data-lit`) dessinés par `stroke-dashoffset` au défilement (phase 2, motion.md) ; repris inversés vers le téléphone au pied.
- Émotion (3 premières secondes) : calme, on sait où aller.
- Verbe : confluer.
- Capture : « Au confluent. », les deux rives, les six brins.
- Ancre : « Au confluent du droit traditionnel [...] et des disciplines comme le droit intellectuel » (site du cabinet).
- Théâtre : loader non (retarderait l'appel) ; GL non (le SVG suffit, public pressé, mobile).

## Système
- Palette : ground #edf1ee (brume, photo du cabinet), ink #0d2628 (eau de nuit), muted #415a5c (pierre bleue), line #bccbc6, accent #9c3022 (rouge sombre de la charte actuelle), curtain #10393f (bleu pétrole de la charte actuelle), paper blanc pour les champs.
- Typo : Gambetta 400 (titres, chapeaux, matières), Switzer 400 et 600 (corps, actions). Échelle `--t-mega` à `--t-xs` (tokens.css).
- Grille : 12 colonnes, lignes fortes aux colonnes 1 et 6. Espacements serre, courant, large. Rayon : galet pour les actions, droit partout ailleurs.
- Mouvement (phase 2) : `ease.inOut` pour les courants, `ease.out` pour les titres (`data-split`) ; rideau bleu pétrole en deux nappes qui se joignent. Survols : CTA (remplissage encre), nav et liens (soulignement), matières (couleur d'accent et soulignement). Repos : immobile, l'eau ne bouge que quand on avance.

### Plan de composition
```
Accueil : [H1 pleine largeur] / [     chapeau + CTA col 6] / [rive G | rive D] \ / [adresse]
          bandeau sombre médiation (paire) / média plein cadre / liste des avocats / argent (paire serrée) / pied confluent
Matières : titre + chapeau / registre / médiation sombre / index en deux colonnes
Cabinet : titre / portraits en paires alternées / secrétariat
Mobile 390 : une colonne ; les deux rives restent côte à côte, les brins se resserrent.
```
- Généricité : « héros centré + trois cartes » remplacé par les deux rives ; « grille d'icônes » par le registre ; bloc de contact final par le confluent vers le numéro.

## Sur-utilisation de la skill (phase 1)
1. [x] Trois concepts, trois territoires, notés, ancre, échange : § Concepts.
2. [x] Aucun exemple travaillé de concepts.md : § Concepts.
3. [x] Concept Card au format, verbe compris : § Concept Card.
4. [x] Concept au pied (Base.astro, `<Lit />`), matières (rives de index.astro), rendez-vous (pied commun), 404 (404.astro).
5. [ ] Signature posée en statique (Lit.astro) ; le tracé animé reste à faire.
6. [x] Palette 6 rôles, références : tokens.css l.5-11.
7. [x] Aucun défaut : fond vert-gris froid, ni marine/or ni bordeaux, pas d'eyebrow ni de 01/02/03, pas de fontes réflexes.
8. [x] Généricité : § Plan de composition.
9. [x] partiel : sélection et focus accent (base.css), favicon et OG composée (public/), pied et 404 dans le concept.
10. [x] Polices : public/fonts (3 fichiers, 2 préchargés).
11. [x] Échelle fluide : tokens.css. 12. [x] Display réglé : base.css `.display`, `.mega`. 13. [x] Corps 17 px et plus : `--t-body`. 14. [x] Insécables et apostrophes : data/site.ts.
15. [x] Grille `.g`. 16. [x] Familles de section non répétées dans une page. 17. [x] Héros : CTA à y=557 sur 720 (mesure Playwright). 18. [x] Mobile 390 : scrollWidth 390, rives côte à côte.
