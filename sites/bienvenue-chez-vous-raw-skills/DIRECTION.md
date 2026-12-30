# Direction · Bienvenue chez vous (raw-skills, phase 1)

Méthode : `website-art-direction` (SKILL.md appliqué à la lettre ; l'installation dans `~/.claude/skills` a été refusée par le mode auto, lecture directe du fichier du harnais). Étape « stop for approval » remplacée par un choix écrit (consigne : ne poser aucune question).

## Cadre et limites
- Site vitrine de 4 pages + 404 : accueil, carte, maison, infos. Public : couples et petites tablées qui cherchent une table de chef à Namur, clients du traiteur.
- Faits : `donnees.json` seulement. Photos, site actuel et dossier : matière visuelle.
- Limites : pas de logo vectoriel (extrait de la photo de l'enseigne), aucune photo de salle, horaires et téléphone issus de sources tierces (affichés sans mention de méthode).

## Audit de l'existant (site Wix)
Observations :
- Fond satin rouge, typographie système, logo manuscrit blanc sur cartouche rouge, « Depuis 2002 » (site-actuel/desktop-haut.png).
- Accueil = une grande photo du dessert smiley ; le contenu réel est dans des sous-pages à diaporamas.
- Photos de plats très soignées, vues de dessus, assiettes blanches à relief (03, 19, 22, 23).
- Enseigne en potence de fer forgé rouge, cartouche à bords chantournés (17-enseigne.jpg) ; carte de visite rouge identique sur serviette roulée (09).
Hypothèses :
- Le rouge est la signature reconnue du lieu ; le satin et la typo système la desservent.
- La table est intime (quelques tables, bougies) : le site doit parler comme une invitation, pas comme une brasserie.

## Trois directions
1. **L'enseigne en potence** (17-enseigne.jpg) : la cartouche rouge chantournée accrochée à sa potence de fer forgé, rue Pépin. Système : la cartouche devient fond de titre, plaque de prix et bouton ; la potence devient la barre d'où pendent les photos et les plaques ; les volutes du fer deviennent séparateurs. Risque : rouge envahissant (limité à 1 accent + 1 bandeau).
2. **La carte de table sur serviette** (09-carte-visite-serviette.jpg) : la petite carte rouge glissée dans la serviette roulée. Système : cartes inclinées posées sur des bandeaux bois. Risque : une seule photo, matière bois peu lisible, l'inclinaison fatigue la lecture de la carte.
3. **Les escales sur l'assiette blanche** (03, 22 : reliefs rayonnants des assiettes) : le menu en escales tracé comme un parcours sur le blanc de l'assiette. Système : cercles, reliefs gaufrés. Risque : toute table gastronomique a des assiettes blanches vues de dessus ; direction **éliminée** (valable pour un autre restaurant).

## Choix
| Critère | 1 Enseigne | 2 Carte de table |
|---|---|---|
| Singularité (objet unique au lieu) | forte : forme chantournée + potence | moyenne : même logo, objet banal |
| Faisabilité avec les photos | 17 en petit (1024 px) + 23 photos de plats fortes | 09 seule (1440 px) |
| Lisibilité de la carte | plaques droites, lecture horizontale | cartes inclinées, lecture gênée |
| Système de composants (R1) | cartouche, potence, volute, chaînettes : 4 composants | carte, serviette : 2 |

**Retenu : 1, l'enseigne en potence.** Concept en une phrase : *rue Pépin, une enseigne rouge pendue à sa potence de fer forgé dit « Bienvenue chez vous… » : chaque page s'ouvre sous cette potence, et chaque titre, chaque prix, chaque invitation se pose sur sa cartouche.* La carte de table (2) sert d'appel final (la « carte d'invitation » de fin de page).

Objet directeur : `data/restaurants/bienvenue-chez-vous/photos/17-enseigne.jpg` (visible en entier sur la page infos, bloc d'accès).

Refero : non téléchargé (téléchargement des skills du socle D refusé par le mode auto) ; exécution guidée par les règles R1 à R20.
