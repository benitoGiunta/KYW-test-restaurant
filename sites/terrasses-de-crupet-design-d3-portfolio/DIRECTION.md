# Direction artistique : Les Terrasses de Crupet (site D3)

Méthode : skill `website-art-direction` (@13498c1). L'étape « stop for approval » est remplacée par un choix motivé sur critères écrits (consigne D3).

## Cadre et limites des preuves

- Site : vitrine de 4 pages (accueil, carte, esprit, infos pratiques), 390 et 1440 px.
- Public : familles et groupes d'amis qui cherchent une table à Crupet ; visiteurs de passage dans le village.
- Décision à prendre : le parti pris visuel du site entier.
- Preuves visuelles : `photos/` (22 photos + logo), `site-actuel/` (captures, carte PDF), `dossier.md` (lu seulement pour le visuel).
- Faits : uniquement `donnees.json`.
- Limites : pas d'histoire, pas d'équipe, pas d'avis, pas de coordonnées GPS. Photos de 675 à 1 200 px de large : **aucune photo ne peut tenir à fond perdu à 1 440 px** (largeur d'affichage max = native / 1,2, soit 1 000 px au mieux). Le logo existe seulement en PNG 300 px sur fond noir.

## Audit de l'existant

### Observations
- Logo : médaillon cuivré « T » (texture de cuivre martelé) + capitales minces « LES TERRASSES » + script « de Crupet », sur noir (`00-logo.png`).
- Le médaillon se répète dans le lieu : appliques murales rondes en cuivre et pastilles « T » sur la porte (`03-enseigne-entree.jpg`), grand disque « T » au mur du bar (`10-bar-carrelage-vert.jpg`), couverture de la carte (`22-carte-menu-sur-table.jpg`).
- **La carte imprimée** : chemise noire mate, médaillon cuivré, logo en cuivre (`22-carte-menu-sur-table.jpg`). Pages intérieures blanches, texte cuivré en machine à écrire, capitales, points de conduite jusqu'au prix, en-têtes centrés, bandeau cuivre en pied de page (`site-actuel/carte.pdf`).
- Intérieur : papier peint sarcelle à motif de feuillage, miroirs ronds, banquette velours sarcelle, fauteuils cuivre et orange, pierre et brique, sets de table ovales en cuir (`06`, `07`, `11`, `09`).
- Bar : carrelage hexagonal vert sarcelle, verres suspendus (`10`).
- Façade : pierre grise, menuiseries bois, enseigne en lettres cuivrées éclairées (`01`, `03`).
- Site actuel : héros photo + bulle verte organique + vague bleu nuit, Montserrat, carte en flipbook PDF illisible (`site-actuel/desktop-haut.png`).
- Photos : série professionnelle, lumière blanche forte, saturation élevée, blancs parfois brûlés (`05`, `08`), quelques photos de nuit chaudes (`12`, `16`).

### Hypothèses de design
- L'objet le plus singulier et le plus utile est la carte elle-même : c'est ce que le client vient lire, et sa typographie (machine à écrire cuivrée, points de conduite) n'appartient qu'à cette maison.
- Le noir de la chemise et le cuivre du médaillon suffisent comme palette ; le sarcelle vient déjà des photos, inutile de le peindre en aplats.
- Les photos sont petites : elles doivent être posées comme des planches (« plates ») sur une page, pas étirées en fond.
- La bulle verte et la vague du site actuel n'ont pas d'équivalent dans le lieu : à abandonner.

## Trois directions

### 1. « Le médaillon de cuivre »
- **Objet** : le disque cuivré « T » (`00-logo.png`, `03-enseigne-entree.jpg`, `10-bar-carrelage-vert.jpg`).
- **Concept** : le cercle de cuivre comme signe unique ; les photos recadrées en hublots ronds, rappelant aussi les miroirs ronds (`06`, `11`).
- **Système** : fond pierre gris clair (façade), cuivre martelé en dégradé radial, capitales minces du logo, photos rondes ou à angle arrondi.
- **Risques** : les recadrages ronds perdent 21 % de chaque photo (déjà petites) ; les cercles deviennent vite un ornement ; la carte n'y gagne rien en lisibilité.
- **Implications** : typo = capitales minces ; couleur = cuivre + pierre ; imagerie = hublots ; hiérarchie = disque en point focal.

### 2. « La carte noire » (retenue)
- **Objet** : la chemise de carte noire au médaillon cuivré et ses pages intérieures en machine à écrire cuivrée (`22-carte-menu-sur-table.jpg` ; `site-actuel/carte.pdf` pour la mise en page).
- **Concept** : le site se feuillette comme la carte posée sur la table. Chaque page s'ouvre sur une « couverture » noire (logo, titre en capitales minces cuivrées) à côté d'une planche photo ; dessous, des pages blanches où le contenu est composé comme la carte : capitales machine à écrire, points de conduite, prix alignés.
- **Système** : noir mat `#141414` (couverture), blanc (page), encre presque noire, cuivre en deux teintes (sur blanc / sur noir) ; Jost (capitales du logo) + Courier Prime (machine à écrire de la carte) ; filets fins cuivrés ; photos en planches 3:2 et 4:5.
- **Audience** : la carte devient le contenu principal, lisible sans PDF ; le geste (ouvrir une carte) est familier pour une brasserie familiale.
- **Risques** : trop de noir (empreinte « dark mode ») ; capitales machine à écrire fatigantes en long texte. Parades : le noir limité aux couvertures et au dos (≤ 30 % de la page), la prose en Jost bas de casse, la machine à écrire réservée aux noms de plats, prix, horaires.
- **Implications** : typo = deux familles aux rôles fixes ; couleur = noir/blanc/cuivre ; espacement = pages aérées, listes serrées ; imagerie = planches posées sur la page ; hiérarchie = couverture → page.

### 3. « Le comptoir sarcelle »
- **Objet** : le comptoir en carreaux hexagonaux sarcelle et le papier peint feuillage (`10-bar-carrelage-vert.jpg`, `06-salle-banquette-miroirs.jpg`).
- **Concept** : surfaces sarcelle profondes, trame hexagonale comme substitut graphique, cuivre en accent.
- **Système** : sarcelle `#173A3E` en aplats, trame hexagonale SVG, sans géométrique, photos en grands formats.
- **Risques** : la trame hexagonale devient ornement ; un fond sarcelle uniforme ressemble à n'importe quel bar à cocktails ; ne dit rien de la cuisine ni de la carte.
- **Implications** : typo = sans géométrique ; couleur = sarcelle dominant ; imagerie = photos sur sarcelle.

## Comparaison et choix

Critères écrits (notés de 1 à 3) :

| Critère | 1. Médaillon | 2. Carte noire | 3. Comptoir sarcelle |
|---|---|---|---|
| Singularité (ne servirait pas à un autre restaurant) | 2 : un disque cuivré reste un motif courant | 3 : la typographie exacte de leur carte | 2 : carreaux hexagonaux répandus dans les bars |
| Faisabilité avec les photos (petites, saturées) | 1 : recadrages ronds = perte de matière | 3 : planches posées, aucune photo agrandie | 2 : grands formats impossibles à 1 440 px |
| Lisibilité de la carte | 2 | 3 : la carte EST le système | 1 |
| **Total** | 5 | **9** | 5 |

**Recommandation (séparée des observations)** : direction 2, « La carte noire ». Le médaillon (direction 1) y survit comme seul signe : il est déjà sur la couverture de la carte. Le sarcelle (direction 3) est laissé aux photos.

**Directions éliminées** :
- « Le médaillon de cuivre » : recadrages ronds incompatibles avec des photos de 675 à 1 200 px ; le cercle seul risquait de devenir un ornement.
- « Le comptoir sarcelle » : la trame hexagonale serait décorative, et un aplat sarcelle pourrait servir à n'importe quel bar.

## Références d'exécution (Refero, après le choix)

Refero sans MCP (pas d'abonnement) : références embarquées de la skill (`typography.md`, `anti-ai-slop.md`, `craft-details.md`) et références d'exécution connues, utilisées seulement pour exécuter la carte noire :
- cartes imprimées de brasserie à points de conduite (composition en colonnes, prix alignés à droite, catégories en capitales espacées) ;
- sites de restaurants qui publient la carte en HTML pleine page plutôt qu'en PDF (lecture continue, ancres par catégorie) ;
- mises en page éditoriales « couverture + planche » : un aplat de couleur pleine hauteur à côté d'une image à taille native, sans texte sur l'image.

Évité volontairement (anti-slop) : crème + serif + mot en italique coloré, sur-titres en capitales au-dessus de chaque titre, numérotation « 01 · », rangées de trois cartes, fond sombre partout.
