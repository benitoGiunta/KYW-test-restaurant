# Makimono · variante raw-skills · direction (website-art-direction)

## Cadre
- Site : Makimono, rue Saint-Loup 14, Namur. Fast-casual japonais (uramaki créatifs, poké bowls), sur place ou à emporter, commande en ligne.
- Pages : accueil, carte, la maison (esprit du lieu), infos. 404 de marque.
- Public : Namurois du midi et du soir, étudiants et actifs du centre, clients qui commandent à emporter.
- Décision : une direction ancrée dans un objet réel du lieu, qui devient le système graphique (R1).
- Limites de preuve : histoire, équipe et presse inconnues (donnees.json). Aucun outil de réservation : l'action réelle est « commander en ligne » (liens Deliverect, Ordering Club, commande du site) ou « appeler ».

## Audit (visuel seulement)
Observations
- `00-logo.jpg` : mascotte maki souriante vue de face, corps de nori gris-vert ardoise, dessus de riz blanc bosselé, tranche de saumon orangé ; nom « Makimono » en écriture manuscrite au feutre, arrondie.
- Site actuel (`site-actuel/desktop-haut.png`) : one-page Bootstrap, rose poudré + gris, Open Sans, logo carré blanc. Palette peu lisible dans la nav.
- Photos du menu 2026 (`11` à `15`) : fond très sombre, saumon et sauces orangées, assiettes noires, cuivre rose en arrière-plan ; qualité professionnelle (5/5).
- Photos de galerie (`01` à `09`) : prises au téléphone, lumière de salle, bois clair ; `09` montre la façade vitrée et l'ardoise « Freshly made with love ».
- `16` : pampas roses, vase blanc, assiette rouge : le rose du logo existe dans la salle.
Hypothèses de design
- Le rose du site actuel est un reste de l'enseigne précédente ; le saumon et le nori du logo sont plus propres à Makimono.
- La coupe d'un maki (anneau de riz, bord de nori, cœur garni) est une forme que seul un restaurant de rolls peut porter sans paraître déguisé.

## Trois directions (chacune sur un objet réel nommé)
1. **La coupe du maki** : objet `00-logo.jpg` (la mascotte : nori, riz bosselé, saumon). Le site se lit comme une tranche de roll : photos dans des coupes rondes cerclées de riz et de nori, titres enroulés dans une bande de nori, sections bordées par la lisière bosselée du riz, nombre de pièces dessiné en tranches. Fond nori sombre pour les scènes, riz crème pour la lecture, saumon pour l'action.
2. **L'ardoise de la rue Saint-Loup** : objet, l'ardoise « Freshly made with love » posée devant la façade (`09-facade-terrasse.jpg`). Site au tableau noir, écriture à la craie, carte en ardoise. Risque : ardoise = cliché de bistrot, la photo est petite (1046 px) et l'écriture de l'ardoise n'est pas lisible en grand ; peu de composants au-delà du fond.
3. **Le plateau noir et le chalumeau** : objet, l'assiette noire texturée et la flamme du chalumeau des nigiri (`13-nigiri-saumon-flambe.jpg`, `01`). Direction nocturne, lumière rasante, incandescence. Risque : pourrait servir à n'importe quel japonais haut de gamme ; contredit le ton « fast-casual, prix doux » et la mascotte.

Élimination : la direction 3 est transposable à un autre restaurant japonais (refusée par R1). La direction 2 dépend d'une photo de qualité 4 en petit format.

## Choix : 1, « La coupe du maki »
| Critère | 1 Coupe | 2 Ardoise | 3 Plateau noir |
|---|---|---|---|
| Singularité (propre à Makimono) | forte : la mascotte est l'enseigne | moyenne | faible |
| Faisabilité avec les photos | forte : 6 photos pro sombres entrent dans des coupes rondes | faible | forte |
| Lisibilité de la carte | forte : fond riz crème, nori en titres | moyenne (craie sur noir en texte long) | faible (texte clair long) |
| Système de composants (R1) | 4 composants directs | 1 ou 2 | 2 |

Concept en une phrase : **« Chaque page est une tranche de roll : le nori enroule, le riz borde, le saumon appelle. »** (fait du lieu : la baseline « Creative uramaki made with love » et la mascotte maki de l'enseigne.)

Objet directeur : la mascotte maki du logo, `data/restaurants/makimono/photos/00-logo.jpg`, visible en entier dans l'en-tête (logo réel) et sur la 404.

## Principes d'implémentation
- Typographie : voix d'affiche manuscrite au feutre (Kalam 700), justifiée par le lettrage du logo ; voix de lecture grotesque nette (Figtree 400 à 700). Prix en Figtree, jamais plus grands que le nom.
- Couleur : nori ardoise (fond des scènes), riz crème (fond de lecture), rose pampas (bandeau clair, `16`), saumon (unique accent, boutons pleins).
- Espacement : tranches rondes et bandes de nori comme repères ; généreux autour des coupes.
- Imagerie : photos pro sombres dans des coupes rondes ou des bandes de nori ; photos de téléphone en petit, traitement commun (étalonnage chaud, contraste relevé).
- Hiérarchie : un h1 manuscrit dominant par page, la coupe comme point focal.
- Exécution (Refero) : non téléchargé dans cette passe (sobriété) ; l'exécution s'appuie sur les skills du harnais.
