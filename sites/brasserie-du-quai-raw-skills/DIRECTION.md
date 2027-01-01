# DIRECTION.md · La Brasserie du Quai · raw-skills

Skill appliquée : `website-art-direction` (copiée dans `~/.claude/skills/`). Étape 6 (« stop for approval ») : en mode agent sans question, le choix est fait sur les critères écrits ci-dessous.

## Cadre
- Site : vitrine de 4 pages + 404 (accueil, carte, maison, infos). Public : Namurois et visiteurs qui cherchent une table au bord de la Meuse, un plateau de fruits de mer, une brasserie classique.
- Décision : l'objet réel du lieu qui devient le système graphique (R1).
- Preuves visuelles : `data/restaurants/brasserie-du-quai/photos/` (24 photos + logo), `site-actuel/` (captures), `dossier.md`. Faits : `donnees.json` uniquement.
- Manques : aucune photo de façade de jour (17 est au crépuscule, qualité 3), pas de photo de dessert, aucune année d'ouverture.

## Audit du site actuel
Observations
- Fonds sombres, blanc et or (#B3813B, #A18155 dans le logo BQ) ; sans empattement (Raleway probable), capitales espacées dans le logo.
- Une page d'accueil en héros plein écran avec le logo, l'accroche « Une expérience au fil de l'eau », un bloc Restauration et le flux Instagram.
- Carte sans desserts ni boissons ; banc d'écailler sur une page à part.
- Photos d'intérieur professionnelles (série galerie 1500 px), plats en 640–870 px.

Hypothèses de design
- Le site actuel ne montre ni le mobilier ni la matière du lieu : l'or du logo et le noir sont génériques « brasserie chic ».
- Ce qui rend le lieu reconnaissable sur les photos n'est pas l'or mais le **chêne clair sur bleu nuit** : casiers du bar, niches décoratives, cave, passe de la cuisine ouverte.

## Trois directions, chacune sur un objet réel
1. **Le casier** (objet : les casiers de chêne clair sur fond bleu nuit du bar, `11-bar.jpg`, `12-bar-bouteilles.jpg`, repris dans la niche de la machine à écrire `16-deco-machine-a-ecrire.jpg`, la cave `13-cave-a-vins.jpg` et la passe `09-salle-cuisine-ouverte.jpg`). Concept : « À la Brasserie du Quai, tout est rangé dans des casiers de chêne sur fond bleu nuit ; le site range la Meuse, le banc d'écailler et la carte dans ces casiers. » Système : rayonnage (grille à montants de chêne), casier (cadre-niche avec profondeur), tablette (séparateur), étiquette (plaque laiton du logo). Risque : effet « meuble » trop littéral si tout est encadré ; on limite le cadre aux photos et aux rubriques.
2. **La baie sur la Meuse** (objet : les grandes baies vitrées à meneaux noirs, `07-salle-baies-vitrees.jpg`, `04-terrasse-couverte.jpg`). Concept : chaque page vue à travers une baie, meneaux comme grille, reflets. Risque : toute brasserie de bord d'eau peut l'utiliser ; les meneaux fins rendent mal à 390 px ; la carte s'y range mal.
3. **Le plateau de l'écailler** (objet : le plateau rond en métal sur glace, `01-huitres.jpg`). Concept : masques ronds, bords de plateau, glace pilée en matière. Risque : réduit la brasserie à la marée (la moitié de la carte est viande) ; un seul plateau photographié, en 720 px : trop petit pour porter les grands formats.

Élimination : la direction 2 pourrait servir à n'importe quel restaurant vitré en bord d'eau ; elle est écartée comme objet directeur, mais la Meuse reste le sujet du héros.

## Choix motivé
| Critère | Casier | Baie | Plateau |
|---|---|---|---|
| Singularité (propre à ce lieu) | forte : 5 photos montrent le même meuble | faible | moyenne |
| Faisabilité avec les photos | forte : les photos 1500 px tiennent dans des casiers ≤ 1000 px (règle source/1,5) | moyenne : elle appelle des pleins cadres que les sources ne tiennent pas | faible (720 px) |
| Lisibilité de la carte | forte : une famille = un casier étiqueté | faible | moyenne |
| Système de composants (R1) | 4 composants naturels | 2 | 2 |

**Retenu : le casier.** Objet directeur : le rayonnage de chêne clair sur fond bleu nuit du bar, fichier `11-bar.jpg` (vue d'ensemble) et `16-deco-machine-a-ecrire.jpg` (une niche vue de face, l'objet entier). La Meuse entre dans ce meuble : la meilleure photo du lieu (`05-terrasse-meuse.jpg`) occupe le grand casier de la scène d'accueil.

## Refero (exécution)
Socle D non téléchargé dans cette phase (budget de 40 réponses) : l'exécution s'appuie sur les références internes du harnais. À reprendre en phase 2 si le budget le permet (hypothèse notée dans ETAT.md).
