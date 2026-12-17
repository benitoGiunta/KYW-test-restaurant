# comp.md · Pizzeria Treviglio · variante legacy (phase 1)

Pas de clé TOGETHER_API_KEY : comps HTML du premier écran, sans image générée.

- Fichiers : `.hallmark/comps/c1.html`, `c2.html` (tokens.css + base.css), captures `.hallmark/comps/*.png` (desktop).
- Axe varié : le poids gauche/droite (c1 : titre et actions à gauche, index de la carte à droite ; c2 : l'inverse).
- Choix : **c1**. Le titre se lit d'abord (sens de lecture), l'index de la carte, plus large en hauteur, fait contrepoids à droite et touche le bord de la fenêtre côté pouce sur desktop ; c2 pousse le titre dans le coin mort.
- Inventaire des médiums : titre, index, boutons = `code` ; photographies du client (300 px, agrandies à 720 px) = `raster`, réservées aux tirages sous le hero (jamais en tête, la résolution ne le permet pas) ; logo tricolore = `raster` (fichier du client).
- Région non soutenue par la copie : aucune photographie plein cadre (pas de matière assez grande), donc pas de hero Poster ni de bande photo « salle sans titre » du tirage.
- Stamp : `comp: 2 built, no key · c1 chosen`.

## Phase 2 : reproduction de c1 (capture 1280x800 côte à côte, `.hallmark/shots/p2-comp-vs.png`)

- **Masse** : oui. Le titre à gauche sur cinq colonnes (357 px de large, 168 px de haut) et l'index à droite sur six colonnes (560 x 442 px) font le même contrepoids que dans c1 ; la barre de nav ajoute 84 px au-dessus.
- **Intervalle** : oui. Titre et index partent de la même ligne haute (y 207), 235 px de blanc entre les deux colonnes ; c1 avait le même blanc central, l'index de 6 lignes remplace les 3 de la comp, donc la colonne droite est plus haute que le titre (écart voulu : la carte est la signature).
- **Entrée** : oui. Premier mot lu : le titre en gothique (la plus forte masse noire sur lie-de-vin), puis les deux boutons (primaire or + Appeler), puis l'index numéroté en or. La barre de réservation en bas fait office de pied de fenêtre.
- **Plus grand écart** : la comp posait le contenu en haut de fenêtre (y 64) sans nav ni barre ; le site centre verticalement le hero (`min-height` en dvh) sous le masthead et ajoute la barre collante. Conservé : ajout d'une nav et d'une barre exigés par la tâche de réservation. Le titre de la comp était en repli Times (police non chargée) ; sur le site, Grenze Gotisch.
- Stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`.
