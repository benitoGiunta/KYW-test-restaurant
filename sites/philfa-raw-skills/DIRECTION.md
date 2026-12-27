# PhilFa · raw-skills · direction (phase 1, 27/12/2026)

Méthode : skill `website-art-direction` (lue et appliquée à la lettre, sans étape d'approbation : mode sans question, le choix est motivé ci-dessous).

## Cadre
- Site : PhilFa, brasserie rue de Marchovelette 21/23, Namur. Pages : accueil, carte, maison, infos, 404.
- Public : clients du centre-ville (midi de semaine, soir), visiteurs qui cherchent une table et la carte avant de réserver (Barestho).
- Décision : une direction visuelle tirée d'un objet réel du lieu, qui devient le système graphique (R1).
- Preuves : `photos/` (12 photos de salle, bar, terrasse, façade ; 2 logos), `site-actuel/` (captures), `dossier.md` (visuel seulement). Faits : `donnees.json` uniquement.
- Limites : aucune photo de plat ; façade en 400 px seulement ; aucun avis chiffré vérifié (note Google nulle).

## Audit de l'existant
Observations
- Le site actuel (Duda) ouvre sur une photo de salle plein écran avec le logo et un bouton Réservation ; le texte d'accroche est gris sur photo, peu lisible (`site-actuel/desktop-haut.png`).
- Carte et menu en PDF ; aucune hiérarchie de prix à l'écran.
- L'identité est forte et cohérente : une **plaque vert olive aux coins très arrondis, posée de biais**, qui porte « Phil » en beige, « Fa » en jaune d'œuf et un **sceau rouge brique** (couverts dans une tache d'aquarelle) ; elle est reprise en enseigne sur la façade (`09-facade.jpg`, caisson vert à droite de la porte).
- La salle : murs anthracite, chaises velours ocre et rose, suspensions cuivre, longues tables claires (`01`, `03`, `04`), mur végétal (`05`), niches lumineuses colorées (`07`), cave vitrée et bar à spiritueux (`10`, `11`, `12`), terrasse à chaises cannées vertes (`08`).

Hypothèses
- Le visiteur reconnaît PhilFa d'abord par sa plaque verte (enseigne, logo, réseaux) : la reprendre rend le site immédiatement « du lieu ».
- La salle est longue et étroite (couloir) : un rythme vertical, en bandes, lui correspond mieux qu'une grille de cartes.

## Trois directions (chacune sur un objet réel nommé)
1. **La plaque et le sceau** — objet : l'enseigne/logo PhilFa (`13-logo-restaurant.png`, `09-facade.jpg`). La plaque olive arrondie et inclinée devient le fond de chaque titre ; le sceau rouge devient le marqueur des plats signatures, de l'index de carte et des actions ; le grand arrondi de la plaque devient le masque de toutes les photos. Typo d'affiche géométrique fine (lettres du logo), lecture en serif. Risque : un logo-système peut virer à la charte d'entreprise ; parade : plaques posées de biais et chevauchantes, jamais en cartouche sage.
2. **Les quatre niches** — objet : les niches lumineuses bleu, magenta, rouge, vert au-dessus d'une table (`07-table-niches-colorees.jpg`). Chaque rubrique de carte dans une niche carrée éclairée sur mur anthracite. Risque : quatre couleurs saturées contre la règle « un accent » (R9) ; la photo source n'est qu'en 1080 px et qualité 3 ; la carte a 6 rubriques, pas 4.
3. **Le guéridon à spiritueux** — objet : l'étagère ronde à plateaux de bois (`11-etagere-spiritueux.jpg`). Composition en plateaux circulaires superposés. Risque : la carte ne contient aucune boisson ; l'objet parle de bar alors que l'offre est la cuisine ; photos de bar en qualité 3 avec marques visibles.

Élimination : aucune des trois ne servirait un autre restaurant en changeant les textes (plaque et sceau propres au logo PhilFa ; niches propres à cette salle ; guéridon propre à ce bar).

## Comparaison
| Critère | 1 Plaque et sceau | 2 Niches | 3 Guéridon |
|---|---|---|---|
| Singularité | forte (marque visible en rue et en ligne) | forte | moyenne |
| Faisabilité avec les photos | bonne : logo en 1920 px détouré, 6 photos de salle en qualité 4 | faible : une photo en qualité 3 | faible : photos de bar en qualité 3 |
| Lisibilité de la carte | bonne : texte clair sur olive, serif de lecture | moyenne (texte sur couleurs saturées) | faible (formes rondes) |
| Système de composants (R1) | plaque, sceau, coin de plaque, étiquette espacée | niche, lueur | plateau |

**Choix : direction 1, « La plaque et le sceau ».** Phrase du concept : *PhilFa signe sa façade d'une plaque verte posée de biais et d'un sceau de couverts ; le site est fait de ces plaques.* Objet directeur : `photos/13-logo-restaurant.png` (et son enseigne sur `photos/09-facade.jpg`). Le sceau est extrait du logo réel (`src/assets/sceau.png`), pas redessiné.

## Exécution (Refero)
Refero n'a pas été téléchargé dans cette phase (budget de réponses) : l'exécution s'appuie sur les références internes ci-dessus et sur les règles R1 à R20. À rattraper en phase 2 si utile.

## Principes d'implémentation
- Typographie : Jost (géométrique fine, parente des lettres du logo et de « RESTAURANT » espacé) pour l'affiche ; Newsreader (serif de lecture) pour le texte et la carte.
- Couleur : olive de la plaque, anthracite des murs, papier crème ; un seul accent, le jaune de « Fa ».
- Espacement : bandes verticales (salle en couloir), plaques qui débordent sur les photos.
- Image : photos de salle masquées par le coin de plaque, sans filet ; la meilleure (03) au plus grand emplacement.
- Hiérarchie : titre sur plaque > photo > étiquette espacée > texte.
