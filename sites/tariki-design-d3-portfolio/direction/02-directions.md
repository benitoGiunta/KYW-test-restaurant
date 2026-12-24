# Website art direction : Tariki (D3), étapes 4 à 6 — directions, comparaison, choix

Critères écrits (fixés avant de comparer) :
1. **Singularité** : la direction pourrait-elle servir à un autre restaurant (y compris Bayti, même groupe) ? Si oui, éliminée.
2. **Faisabilité avec les photos** : tient-elle avec 1 photo de qualité correcte (braises), 1 photo faible (feu de camp) et aucune photo de plat ?
3. **Lisibilité de la carte** : la carte (37 lignes avec prix) reste-t-elle lisible à 390 px, en texte réel, sans effort ?

## Direction 1 — « La feuille de carte »

- **Objet réel** : l'affiche de la carte du soir (`photos/06-carte-soir-la-carte.jpg`) et sa sœur du midi (`photos/07-carte-midi.jpg`).
- **Concept** : chaque page du site est une feuille de la carte imprimée de Tariki, prolongée à l'écran. Le papier blanc, la grille à trois colonnes (nom, description, prix), les filets fins, le mot vertical ocre « Soir » / « Midi », les repères de coupe, la ligne de contact en ocre. Le feu n'entre que par une seule fenêtre : la photo des braises, posée comme une plaque sur la feuille d'accueil.
- **Système visuel** : blanc papier, noir d'encre, ocre de la flamme réservé aux signes (jamais en fond) ; une grotesque unique comme sur l'affiche, en trois graisses ; le logo réel comme seul titre-image ; filets 1 px ; aucun arrondi ni ombre.
- **Public** : la carte devient le contenu principal et le plus lisible ; on voit les prix dès l'accueil.
- **Risques** : sobriété qui peut paraître froide ; risque de « document » sans scène. Parade : une feuille d'accueil où la photo de braises occupe un grand cadre et la flamme déchirée vectorisée du logo sert de substitut là où il n'y a pas de photo.
- **Implications** : typo = grotesque de labeur (pas de serif d'affichage, pas d'italique) ; couleur = 3 tons ; espacement = celui d'une feuille (marges larges, colonne d'intro étroite) ; image = 1 plaque de feu par page au plus ; hiérarchie = taille et graisse, pas de couleur.

## Direction 2 — « La flamme déchirée »

- **Objet réel** : la flamme ocre déchirée du logo (`photos/04-logo-fond-noir.png`), papier découpé avec deux entailles.
- **Concept** : le site est fait de papier ocre déchiré posé sur la braise. Fond charbon, photo de braises en grand, la silhouette de la flamme sert de masque aux images et de découpe entre sections (bords déchirés).
- **Système visuel** : fond #120d0a, ocre #D1A973 en grands aplats, texte crème ; bords déchirés en SVG ; titres en grandes capitales.
- **Public** : forte ambiance du soir ; moins clair pour le midi (formule à 17 €, sandwichs).
- **Risques** : retombe dans le « grill sombre et feu » de catégorie ; la déchirure répétée devient un ornement ; le logo noir est invisible sur fond charbon (il faudrait redessiner le logo, interdit) ; la carte en crème sur charbon se lit moins bien longtemps.
- **Implications** : dépend entièrement de deux photos de feu dont une faible ; la seconde (1024 px) ne peut pas tenir un plein écran.

## Direction 3 — « Le chemin bilingue »

- **Objet réel** : la double écriture du logo, طريقي au-dessus de TARIKI (`photos/04-logo-fond-noir.png`).
- **Concept** : lecture dans les deux sens, itinéraire Syrie → Liban → Turquie → Grèce → Belgique comme fil conducteur, chaque page une étape ; mise en page qui alterne droite-à-gauche et gauche-à-droite.
- **Système visuel** : une arabe d'affichage + une latine, ligne de route continue, cartes géographiques stylisées.
- **Risques** : l'arabe devient décor (cliché) ; la frise « notre parcours » est un gabarit générique ; aucune photo des étapes ; le récit de migration est **celui de Bayti et de Bayti le Comptoir aussi**.
- **Implications** : charge typographique lourde (deux écritures web), lisibilité de la carte secondaire.

## Comparaison

| Critère | 1 Feuille de carte | 2 Flamme déchirée | 3 Chemin bilingue |
|---|---|---|---|
| Singularité | Forte : repères de coupe, « Soir » vertical ocre, « ou » ocre, flamme noire, grille de l'affiche n'appartiennent qu'à Tariki | Moyenne : la forme est propre, mais le registre « feu sur noir » sert n'importe quel grill | **Éliminatoire** : le même récit sert Bayti et Bayti le Comptoir |
| Faisabilité photos | Forte : n'a besoin que d'une photo (braises), la carte écrite est l'image | Faible : tout repose sur deux photos de feu, dont une de 1024 px | Faible : aucune image des étapes |
| Lisibilité carte | Maximale : c'est la forme même de l'objet (grille nom/description/prix) | Moyenne : texte clair sur charbon, longues colonnes | Secondaire |
| Coût, risque | Faible ; risque de froideur, traité par la plaque de feu | Moyen ; logo à redessiner (interdit) | Élevé ; polices arabes, cliché |

## Choix (remplace « stop for approval »)

**Direction 1, « La feuille de carte »**, avec un emprunt borné à la direction 2 : la flamme déchirée vectorisée depuis le logo sert de **substitut graphique** là où il n'y a pas de photo (en tête de la carte et des infos), jamais comme bord de section ni comme masque photo.

- Direction 2 rejetée : registre de catégorie, dépend de photos faibles, logo noir illisible sur fond sombre.
- Direction 3 éliminée : pourrait servir à Bayti (même récit), arabe réduit à un décor.
- Preuves manquantes et ce qu'elles empêchent : sans photo de plat ni de salle, le site ne peut pas montrer la table ; il montre la carte. Sans version claire du logo, toute surface sombre portant le logo est exclue.

Les principes d'implémentation sont écrits en tête de `../DESIGN.md`.

## Refero (après le choix, exécution seulement)

Pas de MCP Refero : références embarquées de la skill (`references/typography.md`, `craft-details.md`, `anti-ai-slop.md`). Elles servent à exécuter la direction choisie, pas à la choisir :
- Tableaux de prix : chiffres tabulaires, alignement à droite, nom et prix sur la même ligne de base, sans points de conduite.
- Grotesque unique en plusieurs graisses plutôt qu'un couple serif + sans.
- Pas de sur-titres en capitales espacées, pas de numérotation « 01 · » de sections, pas de pastilles.
- Mobile : la grille à trois colonnes passe à nom + prix sur une ligne, description dessous.
