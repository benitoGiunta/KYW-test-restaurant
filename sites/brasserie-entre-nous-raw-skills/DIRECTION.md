# Brasserie Entre Nous · raw-skills · direction (phase 1, 01/01/2027)

Skill appliquée : `website-art-direction` (audit, 3 directions, choix motivé). Faits : `donnees.json` seulement.

## Audit

### Observations (preuves visuelles)
- `carte-img/*.png` (6 fichiers) : la carte du lieu est écrite à la main. Chaque rubrique est une **vignette blanche coiffée d'un bandeau gris anthracite** (#3f3f3f relevé) portant son titre en **script rouge vif** (#ff0000 relevé). Chaque ligne est manuscrite, le nom du plat est relié au prix par des **points de suite** (« ……… »). Sous les viandes, une ligne soulignée à la main (« Tous nos plats sont accompagnés de : »).
- `site-actuel/desktop-haut.png` : fond noir, boutons rouges, nom en écriture manuscrite, photo de banque d'images (viande grillée fumante).
- `photos/index.json` : une seule image, `hero-stock.jpg` (2000 × 1333, banque d'images, qualité 2) ; aucune photo de la salle, de la façade ou des plats réels.
- `donnees.json` : 46 lignes de carte sur 6 rubriques, 45 prix, un prix absent (tagliatelles au pesto). Horaires différents selon les jours, dimanche fermé. Google 4,4 sur 301 avis.

### Hypothèses
- La carte manuscrite est la voix réelle du lieu (écrite par la maison, pas par la plateforme) : c'est l'objet le plus singulier disponible.
- Le public est de quartier (centre historique, service dès 9 h en semaine) : la carte doit se lire vite, sur téléphone.

## Trois directions, chacune bâtie sur un objet réel

| | Objet réel nommé | Fichier | Idée |
|---|---|---|---|
| A | **La vignette de carte manuscrite** : bandeau anthracite, titre au script rouge, lignes à points de suite | `carte-img/le-coin-du-boucher.png` (et les 5 autres) | Le site entier s'écrit comme la carte : chaque section est une vignette, chaque donnée (plat, jour, service) est reliée à sa valeur par des points de suite. |
| B | La planche du coin du boucher (poids « +/- 250 gr », « +/- 400 gr » écrits à la main) | `carte-img/le-coin-du-boucher.png` | Un site « boucherie » : étiquettes de poids, papier kraft. |
| C | La fumée de la photo d'accueil du site actuel | `photos/hero-stock.jpg` | Ambiance grill sombre, fumée en voile sur chaque page. |

Éliminations :
- **C** est éliminée : l'image est une photo de banque d'images, elle pourrait servir à n'importe quel grill ; la fumée n'est pas un objet du lieu.
- **B** est trop étroite : elle ne parle qu'à une rubrique sur six (pâtes, salades, poissons y perdent leur place) et le papier kraft n'est pas observé.

## Choix : A, la vignette de carte manuscrite

Concept en une phrase (R1) : **« Entre nous, tout s'écrit à la main : le site se lit comme la carte de la maison, un bandeau, un titre au script rouge, et des points de suite jusqu'au prix. »**

| Critère | A | B | C |
|---|---|---|---|
| Singularité (propre à ce lieu) | forte : écriture et mise en page de la carte réelle | moyenne | nulle |
| Faisabilité avec les photos | forte : l'objet est typographique, il ne dépend pas des photos absentes | moyenne | faible (une image de stock) |
| Lisibilité de la carte | forte : la forme « nom … prix » est la carte elle-même | moyenne | faible |
| Système de composants (R1) | bandeau de rubrique, points de suite, vignette, trait souligné | étiquette de poids | voile |

Exécution (Refero non téléchargé dans cette passe, voir ETAT.md) : références internes à la carte elle-même, pas de site tiers copié.

Objet directeur : `data/restaurants/brasserie-entre-nous/carte-img/le-coin-du-boucher.png`.
