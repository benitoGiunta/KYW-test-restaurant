# REVISION-1 : gabarits/avocats-d07 (« Roue des situations »)

Entrée : JURY-1.md (0 F0, 1 F1, 7 F2, 3 F3). Build final OK :
`scripts/q.sh rev-d07-build node scripts/build-site.mjs gabarits/avocats-d07` → `dist/gabarits/avocats-d07/` (40 pages).
Vérifications : `scratchpad/d07r/verif.mjs` (Playwright, serveur `serve.mjs --port 4573`), journal `.logs/rev-d07-verif.log`,
captures `scratchpad/d07r/c5/` (planches `p4.png`, `p5.png`). 0 erreur console sur toutes les pages visitées.

| # | Correction | Statut | Preuve |
|---|---|---|---|
| 1 | F1 · grille de Contact sans gouttière | **fait** | Cause : `.cartes { margin: 0 }` annulait `margin-inline: auto` de `.wrap` (classe posée avec). Remplacé par `margin-block: 0`. Cartes x = 96 / 523 / 950, h1 x = 96 à 1440 ; x = 16 (h1 16) à 390 ; débord 0 ; hauteur de page inchangée (2396 à 1440). |
| 2 | F2 · hero de la roue (crans, coupe, hauteur) | **fait** | Dans le système (même arc, même rotation, mêmes tons) : angle non linéaire (13° pour le voisin, puis 4° par cran) et rayon porté à 40,5 rem, donc 4 crans visibles de chaque côté en dégradé (opacité 0,75 / 0,56 / 0,38 / 0,2) ; voisins sur une ligne avec points de suspension, largeur compensée de la réduction ; fondu haut/bas par masque (8 %) au lieu d'une coupe nette ; crans décalés à 4,5 rem : x minimal 7 px (avant -5 px), aucune étiquette rognée. Roue `clamp(28rem, 100svh - 23.5rem, 44rem)` (524 px à 900 de haut, scène 813 px + en-tête : boutons visibles sans défiler) ; panneau centré verticalement sur le repère. Phrases > 95 car. un cran plus petites (pas de chevauchement, `crans-longue`). Captures `c5/d-hero.png`, `d-roue-4.png`, `d-roue-longue.png`. |
| 3 | F2 · valeurs brutes (statut, publications, méthode, biographies) | **fait** | Statuts : « Avocat associé », 4 × « Avocate collaboratrice » (`statut()` dans `situations.ts`). Publications : « Me Grégory de Fauconval · Droit de la circulation routière · 2021 », « Me Marie-Luce Bayet · Responsabilité médicale ». « Mode de calcul : Au temps passé, combiné selon le dossier à une part proportionnelle à l’enjeu ou à un forfait. » Biographies en liste `.parcours` (5, 5, 5, 3, 3 lignes). |
| 4 | F2 · molette capturée par la roue | **fait** | La molette verticale fait défiler la page ; seule la molette horizontale (pavé tactile) tourne la roue ; glisser, flèches, boutons et clic inchangés. Mesure : 4 crans de molette au-dessus de la roue → scrollY 459, compteur reste 1/23 (avant : 4/23 → 8/23, scrollY 0). |
| 5 | F2 · conseil « pro justitia » hors sujet | **fait** | `textes.rappel` neutre (« Notez la date à laquelle vous avez reçu un courrier, une convocation ou un acte… ») sur l'accueil, Rendez-vous et les situations ; version pénale (`rappelPour`) seulement pour circulation et pénal. Vérifié sur `/situations/separation/`. L'étape d'exemple 3 (« Venir avec les documents reçus ») ne cite plus le pro justitia. |
| 6 | F2 · forfait sans montant sous le barème | **fait** | Titre propre « Forfaits possibles (montant non publié) » au-dessus de la ligne (h2 relevé dans le journal). |
| 7 | F2 · navigation mobile coupée | **fait** | Libellés courts en ≤ 800 px (« Cabinet », « Honoraires »), gap 0,75 rem, fondu de bord 1 rem. 390 : 5 liens visibles, défilement 0 (Contact à x = 357). 360 : 13 px de défilement, signalé par le fondu. Le nom accessible suit le libellé visible (l'autre est en `display: none`). |
| 8 | F2 · « Qui vous répond » en mur de 6 colonnes | **fait** | 5 avocats en 5 colonnes (1440) sur une rangée, statut + 3 matières principales sans parenthèses ; assistantes séparées en ligne « Au secrétariat » (pastilles). 2 colonnes en ≤ 800 px. Hauteur de l'accueil à 390 : 5207 px. Capture `c5/d-equipe.png`. |
| 9 | F3 · transition portant la phrase | non fait | Coûte plus d'une ligne (texte et couleur de destination à transmettre au volet) ; à reprendre si la passe 2 le redemande. |
| 10 | F3 · survols logo, nav active, lien | **fait** (3 lignes) | Remplissage inversé commun (encre, texte blanc, `box-shadow` sans décalage de mise en page) sur `.link`, `.nav a`, `.header__brand`. Logo : fond `rgba(0,0,0,0)` → `rgb(28,28,28)` au survol. |
| 11 | F3 · premier rendez-vous non publié | **fait** | Ligne « Premier rendez-vous : Le cabinet ne publie ni la durée ni le coût… demandez-les à l’appel » sur Honoraires, et la même phrase sur Rendez-vous. |

## Non vérifié ici (pour la passe de jury 2)
- CLS : les réglages qui ne valent qu'avec JS (masque, alignement) sont en CSS statique sous `:where(.js)` + media query, pas sur `.est-tournante` ; pas de mesure LCP/CLS refaite.
- Ressenti du glisser avec le nouvel espacement des crans (mesuré seulement aux boutons et au clavier).
- Une tentative de poser les boutons de la roue sur le bas de l'arc masquait les crans : abandonnée, boutons sous la roue.
