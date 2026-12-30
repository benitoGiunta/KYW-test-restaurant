# Revue raw-skills · Pizzeria Roma · passe 1

Verdict : **A_CORRIGER** (F0 : 0, F1 : 4, F2 : 6, F3 : 5)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la pizzeria du Colisée, où l'arcade romaine sert de système (photos en arches, frises, tailles 33 et 50 cm en « arène »).

## Scores /10

- Design : 6,5. L'arcade tient les cinq pages, mais le titre et le surtitre mordent sur la photo d'ouverture et « À l'affiche » laisse un grand vide à droite.
- Usabilité : 8. Téléphone partout, recherche et ancres de la carte fonctionnent ; « œuf » ne trouve rien et le menu mobile se confond avec la page.
- Créativité : 6,5. L'arène à deux tailles est propre à ce lieu ; surtitres, chiffres I, II, III et liste de slogans restent génériques.
- Contenu : 6,5. 94 plats et prix sans écart de prix constaté, mais des fautes dans la carte, une promesse de livraison inexacte et un récit complété.
- Technique : 9. 0 erreur console, 0 lien interne mort, axe 0 violation (5 pages à 1440 et 390), CLS 0, LCP 1,0 à 1,5 s en CPU x4 et réseau lent.

## Méthode

QA-revue1.md et planche d'accueil, puis scripts ciblés pour les pages non capturées (maison, infos, 404.html réel) à 1440, 1024, 768, 390 et 320 px, interactions à 1440 et 390. Carte comparée à `donnees.json` par script.

## Findings

### F1 majeurs

**F1-1. Surtitre illisible sur la photo aux petits téléphones.**
Preuve : à 375 × 667, photo jusqu'à y=376, surtitre « PIZZERIA · RUE GÉNÉRAL MICHEL » à y=344 ; à 360 × 640, 360 contre 322. Texte ocre posé sur la pizza et le granit (capture ciblée). Invisible à 390 × 844, taille du QA.
Où : `src/styles/site.css:86-88` et la règle mobile de `.scene__arche`.
Correction : réduire la hauteur de l'arche selon `svh` ou laisser la grille pousser le texte ; aucun recouvrement à 360 × 640 et 375 × 667.

**F1-2. Promesse de livraison inexacte sur l'accueil.**
Preuve : « Livrée gratuitement dès 2 plats » suivi de « 16 quartiers et communes desservis » (`src/pages/index.astro:76-77`). Naninne, Dave, Wépion Loyers et Émines demandent 3 plats (dossier, ligne 26 ; page infos du site).
Correction : « 12 quartiers dès 2 plats, 4 communes de plus dès 3 plats ». Vérifier aussi la description meta de l'accueil.

**F1-3. Fautes d'orthographe visibles dans la carte.**
Preuve (grep sur `dist/.../carte/index.html`) : « moyonnaise » (mayonnaise), « copaux » (copeaux), « pinon de pin » (pignons), « Pates » (pâtes), « mais » quatre fois (maïs), « sauce sucré piquante » (sucrée), « boeuf » et « oeuf » (bœuf, œuf), « Hawai » (Hawaï, si le nom n'est pas voulu). Recopiées des PDF du client ; le dossier signale déjà « moyonnaise ».
Où : `data/restaurants/pizzeria-roma/donnees.json:241, 265, 452, 546` ; corriger à la copie dans `src/lib/donnees.mjs`.
Correction : corriger l'orthographe sans toucher aux noms ni aux prix.

**F1-4. Chapitre III de « La maison » non prouvé.**
Preuve : « Une pause, et la reprise » et « la livraison et l'emporter continuent de faire vivre la maison » (`src/pages/maison.astro:13`). La source dit seulement « Ce service a été interrompu pendant la crise du Covid. Vingt ans plus tard, nous sommes toujours présent. » Ni la reprise de la salle ni la phrase sur la livraison n'y figurent. Aucun marquage illustratif.
Correction : s'en tenir à la source, ou faire confirmer la reprise (la page « Sur place » du site actuel la suggère sans la dater) et retirer la phrase ajoutée.

### F2 mineurs

**F2-1. Titre d'ouverture posé sur le produit.** À 1440 × 900 et 1024 × 768, h1, surtitre et chapeau recouvrent 112 px de la photo (image jusqu'à x=612, texte dès x=500 à 1440) : le flyer et le tiers droit de la pizza disparaissent sous le voile et les lettres. `site.css:88` (`margin-left: -7rem`) et `:356`. Correction : réduire le recouvrement ou cadrer la photo pour que la pizza reste entière.

**F2-2. « Cinq pizzas à l'affiche » illustré sans pizza.** Les deux arches montrent une planche de charcuterie et des pâtes (`index.astro:68-70`), petites, avec un grand vide dessous à 1440 (capture pleine page). Correction : au moins une photo de pizza (05 ou 10).

**F2-3. Vignette « À la carte » avec un plat absent de la carte.** La carte ouvre sur une assiette de carpaccio de bœuf, qui renvoie aux salades (`carte.astro:12`). « Carpaccio » n'existe qu'en pizza. Correction : photo et libellé « Salades » cohérents, ou retirer la vignette.

**F2-4. La recherche « œuf » rend 0 résultat.** Mesure : « oeuf » donne 10 plats, « œuf » donne « 0 plat trouvé » (1440 et 390). La normalisation NFD ne décompose pas la ligature (`carte.astro:98`). Correction : remplacer `œ` par `oe` dans `norm` ; indispensable après F1-3.

**F2-5. Menu mobile sans limite visible.** Le panneau a le même fond que l'ouverture et `::backdrop` est transparent (`site.css:277-281`) : sous les quatre liens, la photo tronquée, le titre et le bouton restent au même niveau et semblent faire partie du menu (capture 390, menu ouvert). Correction : panneau plein écran, ou voile et bord.

**F2-6. Ouverture plus haute que l'écran sur portable.** À 1366 × 650, la section finit à y=880 et le titre commence à y=304 : le bas de l'ouverture est hors écran. L'arche de 30rem impose la hauteur (`site.css:87`). Correction : borner l'arche par `svh`.

### F3 finitions

- **F3-1.** Titre et paragraphe collés (« Une pizza pour soi… » puis « Chaque pizza existe… ») ; même chose entre le texte et le bouton de « Votre choix est fait ? » (planches 390 et 1440).
- **F3-2.** Tics génériques : surtitre espacé au-dessus de presque chaque titre, I, II, III décoratifs, bloc « Ce que la maison promet » réduit à quatre slogans.
- **F3-3.** « Nouveauté » sur la Salsiccia : le dossier cite une nouveauté datée du 09 au 22/11/2026. À faire confirmer par le client.
- **F3-4.** Infos : les cercles concentriques à côté de l'adresse ressemblent à une carte non chargée ; le tableau des horaires n'occupe que la moitié de la largeur à 1440.
- **F3-5.** Sur ordinateur, les rubriques ouvertes de la carte portent un « × » qui se lit comme une suppression ; préférer « − ».

## Constats du QA écartés

- Contraste 4,36:1 sur la 404 : non reproduit sur `404.html` (axe 0 violation) ; la mesure portait sur la 404 brute du serveur.
- Absence de sitemap : `sitemap-index.xml` est présent dans `dist/`.
- Tirets signalés par l'audit : ce sont les plages horaires, pas des tirets de ponctuation.

## Ce qui est bien (à ne pas casser)

1. Carte complète en HTML : recherche avec compteur, ancres par rubrique, rubriques repliées au mobile, double prix lisible.
2. L'arène 33 et 50 cm : prix justes au clic (Mortadella, Colosseo, Burrata à l'huile de truffe vérifiés), accessible au clavier.
3. Socle : mention et logo KYW, `noindex` sur les cinq pages, JSON-LD avec horaires, aucun débordement de page de 320 à 1440, 185 à 243 Ko par page mesurée au mobile.
