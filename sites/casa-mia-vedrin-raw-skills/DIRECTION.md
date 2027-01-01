# Casa Mia (Vedrin) · variante raw-skills · direction

Méthode : skill `website-art-direction` (lue et appliquée à la lettre ; pas d'arrêt pour approbation : l'agent décide, règle du workflow).

## Cadre et limites des preuves
- Site vitrine 4 pages + 404 : accueil, carte, maison (esprit du lieu), infos. Public : familles et habitués de Vedrin et du nord de Namur qui cherchent la carte, les horaires et le numéro.
- Faits : `donnees.json` seulement. Matière visuelle : 14 photos (`photos/index.json`), captures du site actuel, `dossier.md`.
- Limites : aucune photo au-delà de 940 px (3 seulement au-dessus de 600 px) ; pas de logo réel (le site actuel n'a qu'un titre texte « Casa Mia à Vedrin ») ; pas d'avis confirmés (notes d'agrégateur « à confirmer ») : ils ne sont pas affichés (R14).

## Audit de l'existant
Observations
- casamiavedrin.be : une page, photo de salle, h1 texte, fond anthracite, liens orange sur pavé bleu-gris. Aucune carte lisible, aucun contact.
- `01-salle.jpg` : mur rouge brique (#8e3415 mesuré), murs gris-brun (#595041), tables et chaises noires (#362f25), horloge murale, cuisine ouverte.
- `11-salle-nappes-vichy.jpg` : au fond, la **coupole du four à bois couverte de carreaux vert, blanc et rouge** (vert mesuré #1a9e32), comptoir à pizzas, nappes vichy rouges.
- `04-pizza-sortie-four.jpg`, `05-four-a-bois.jpg` : bouche du four en arc, flammes (#582a18 dans l'ombre, orange vif), sole de pierre.
- `12-salle-etageres-vins.jpg` : étagères noires à bouteilles, nappes vichy.
Hypothèses
- La coupole tricolore est l'objet le plus singulier du lieu : un four carrelé aux couleurs italiennes posé dans la salle, visible des tables.
- Les photos sont des vignettes : le site ne peut pas reposer sur une photo plein cadre ; il doit porter sa force par la forme (arcs, carreaux) et la typographie.

## Trois directions, chacune sur un objet réel
1. **La coupole carrelée** (objet : coupole du four, `11-salle-nappes-vichy.jpg`, bouche en arc `05-four-a-bois.jpg`). Concept : « À Vedrin, le four est au milieu de la salle, et sa coupole de carreaux tricolores donne sa forme à tout le site. » Système : arc de coupole comme masque d'image, bande de carreaux comme séparateur, bouche du four comme fond de titre. Palette : brique du mur, anthracite, crème du carreau blanc, vert et rouge des carreaux en décor seulement. Risque : le tricolore vire au cliché si on l'étale ; il reste confiné aux carreaux.
2. **La nappe vichy** (objet : nappes rouges et blanches, `11`, `12`). Système : grille à carreaux, cartes en damier. **Éliminée** : la nappe vichy sert à n'importe quelle trattoria, elle ne distingue pas Casa Mia.
3. **L'horloge de salle** (objet : horloge murale, `01-salle.jpg`, `11`). Système : cadrans pour les horaires, aiguilles en séparateurs. Éliminée : sert les horaires mais pas la carte (150 lignes), et l'objet est petit et flou sur les photos.

## Comparaison (critères écrits)
| Critère | Coupole | Vichy | Horloge |
|---|---|---|---|
| Singularité (introuvable ailleurs) | forte : four carrelé tricolore dans la salle | faible | moyenne |
| Faisabilité avec les photos | bonne : l'arc masque des photos petites et les rend voulues | bonne | faible |
| Lisibilité de la carte | bonne : carreaux comme repères de familles, fond crème | moyenne (damier bruyant) | moyenne |
| Aptitude à faire système (R1) | masque, séparateur, fond de titre, repère d'index | grille seule | cadran seul |

**Choix : la coupole carrelée.** Ensuite seulement, exécution (Refero non téléchargé en phase 1, voir ETAT.md).

## Objet directeur
Coupole du four à bois recouverte de carreaux vert, blanc, rouge — fichier `photos/11-salle-nappes-vichy.jpg` (fond de salle, centre), bouche en arc `photos/05-four-a-bois.jpg`.

## Principes d'exécution
- Typographie : voix d'affiche serif à fort contraste (DM Serif Display) pour l'esprit « enseigne peinte » ; voix de lecture sans-serif (Instrument Sans). Titres en phrases propres au lieu.
- Couleur : anthracite de la salle en fond sombre, crème du carreau blanc en fond clair, brique du mur en accent unique (boutons, appels). Vert et rouge des carreaux seulement dans la bande de carreaux.
- Espacement : sections hautes et aérées ; les changements de section se font par arc (bord de coupole), jamais par filet.
- Images : toutes dans un masque de coupole ou de bouche ; petites photos assumées en petit, jamais agrandies au-delà de largeur / 1,5.
- Hiérarchie : h1 en affiche (≥ 88 px à 1440) logé sous ou dans l'arc ; une seule action principale par écran (appeler pour réserver).
