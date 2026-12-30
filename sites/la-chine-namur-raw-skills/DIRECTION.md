# La Chine (Namur) · direction artistique (raw-skills, phase 1)

## Cadre
Site vitrine de 4 pages (accueil, carte, maison, infos) + 404 pour un restaurant chinois familial, chaussée de Louvain 165 à Namur. Public : habitués du quartier, familles, groupes (menus à partir de 2 couverts), clients à emporter. Décision : une direction tirée d'un objet réel du lieu. Faits : `donnees.json` seulement. Pas de validation humaine possible (mode agent) : le choix est motivé ci-dessous.

## Preuves visuelles (photos/, site-actuel/, dossier.md)
### Observations
- `09-vitrine-salle.jpg` : une table ronde nappée de rouge porte un **plateau tournant en verre** (disque transparent, bord vert d'eau), devant une vitrine d'objets d'art.
- `08-salle-jour.jpg`, `02-salle-soir.jpg` : nappes rouge laque, serviettes pliées, sol de marbre gris, lanternes rouges le soir, baies sur la verdure.
- Les 8 assiettes (`04`, `05`, `10` à `15`) sont **rondes**, photographiées du dessus ou de trois quarts sur un même fond crème ; trois sont compartimentées autour d'un centre.
- `01-facade.jpg` : maison blanche à toit d'ardoise, enseigne rouge « RESTAURANT LA CHINE » et caractères chinois, mât vertical.
- `03-jardin.jpg` : étang, ponton en bambou, pavillon rouge.
- Logo (`06`, `07`) : dragon dans un cercle, « RESTAURANT » capitales espacées, « La Chine » en serif très grasse.
- `donnees.json` : la carte compte **104 plats numérotés** (n° 1 à 133 avec trous), 7 menus dont 3 « par personne, min. 2 couverts » (table de riz, fondue, anniversaire) : des repas à partager.
### Hypothèses
- Le plateau tournant sert aux menus partagés (table de riz, fondue) : non prouvé, jamais affirmé dans le texte.
- Les photos sont peut-être retouchées : elles restent la seule matière, utilisées sans légende de plat non prouvée.

## Trois directions
1. **Le plateau tournant** (objet : la table ronde à plateau de verre, `09-vitrine-salle.jpg`). Concept : la carte numérotée tourne comme le plateau de la table ronde. Système : cercle de verre qui encadre les assiettes rondes, couronne de jetons numérotés, rebord arrondi de la table comme changement de section, nappe rouge comme fond. Risque : un cercle peut faire « générique asiatique » si les numéros réels ne le portent pas.
2. **L'enseigne sur la maison d'ardoise** (objet : la façade, `01-facade.jpg`). Concept : une maison namuroise qui porte une enseigne chinoise. Système : mât vertical rouge de l'enseigne en navigation, lettrage rouge sur blanc, toit d'ardoise en bandeaux gris. Risque : une seule photo porte l'idée, la carte (104 lignes) n'y gagne rien.
3. **Le pavillon du jardin** (objet : pavillon rouge et ponton de bambou, `03-jardin.jpg`). Concept : un repas au bord de l'étang. Système : garde-corps de bambou en séparateurs, eau verte en fond. Risque : saisonnier (le jardin ne sert qu'aux beaux jours), photo possiblement retouchée, écarte la salle qui est le cœur du lieu.

Éliminée d'office : toute version « dragon + lanternes + rouge et or » sans objet, valable pour n'importe quel restaurant chinois.

## Choix sur critères écrits
| Critère | Plateau | Enseigne | Pavillon |
|---|---|---|---|
| Singularité (lié aux faits du lieu : 104 numéros, menus partagés, table ronde photographiée) | forte | moyenne | moyenne |
| Faisabilité avec les photos (assiettes rondes, salle, table) | forte : 8 assiettes rondes entrent entières dans le cercle | faible (1 photo) | faible (1 photo) |
| Lisibilité de la carte | forte : jetons numérotés = numéros réels de la carte | moyenne | faible |
| Aptitude à devenir un système de composants (R1) | 4 composants | 2 | 2 |

**Retenue : le plateau tournant.** Phrase de concept : *« À La Chine, la carte tourne comme le plateau de verre de la table ronde : 104 plats numérotés, servis à partager. »*

Objet directeur : le plateau tournant en verre de la table ronde, `data/restaurants/la-chine-namur/photos/09-vitrine-salle.jpg` (visible en entier sur l'accueil, section « La table ronde »).

## Exécution (Refero)
Refero (`referodesign/refero_skill`) n'a pas été téléchargé en phase 1 (budget de réponses) : l'exécution s'appuie sur les principes du DESIGN.md. À reprendre en phase 2 pour la finition.
