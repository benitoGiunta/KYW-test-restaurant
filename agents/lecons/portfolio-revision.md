# Leçons · portfolio-revision

Dédoublonné le 23/12/2026 pour la v2 (anciennes « Leçons intégrées » du rôle 08 et entrées de ce fichier fusionnées ;
les pièges de CSS et de GSAP communs aux constructeurs sont dans `portfolio-gabarit.md`).

- Toute correction de composition se mesure après la passe : hauteur des colonnes, y des lignes d'une rangée, hauteur de page à 390 (hausse > 15 % sans contenu neuf = à reprendre).
- Une correction de signature animée se vérifie par deux captures du même écran, mouvement normal (après la pose) et réduit : si elles diffèrent, un état d'animation survit sur des nœuds déplacés.
- Une transition ou un geste se prouve par le geste du visiteur (clic sur l'élément porteur), capturé en vol puis à l'arrivée ; un rideau qui suit un geste part après lui (~0,35 s).
- `transition:name` jamais dans le balisage d'éléments répétés : le poser à la demande sur l'élément cliqué.
- Resserrer un espace vide : vérifier dans l'état extrême de l'interaction (l'espace sert souvent de réserve) ; si la réserve est nécessaire, l'occuper au repos.
- Phrase répétée signalée : compter les phrases de plus de 40 caractères répétées dans tout le HTML de `dist/` avant et après ; la source citée n'est souvent pas la seule.
- Un compteur faux vient presque toujours d'un doublon de slug : dédoublonner la source, pas le chiffre affiché.
- Chevauchement de marques sur une carte : le prouver par la mesure (écart minimal entre boîtes ≥ 0 à 1440 et 390) ; si l'information ne tient pas en mobile, numéroter plutôt que descendre sous 12 px.
- Écran à moitié vide pendant un scrub épinglé : un second ScrollTrigger sans pin écrit déjà une partie du contenu pendant l'entrée du chapitre.
- Objet de signature plus large que sa piste de grille : élargir la piste symétriquement autour du même centre et mesurer le x de l'objet lui-même.
- Image à hauteur fixe bridée par `max-width` en grille étroite : `height: auto` + `max-height`, sinon une boîte vide plus haute que l'image.
- Carte SVG : étiquettes avec halo (`paint-order: stroke`), 0 chevauchement, 0 étiquette hors du SVG ; à 390, liste lisible à côté.
- Réviseurs en parallèle : sous-dossier du scratchpad et port propres au gabarit ; confirmer un piège clavier par au moins 40 Tab.
- Quand le jury demande une forme que le cahier interdit ou une donnée `null`, garder l'intention dans le système sans rien inventer et écrire pourquoi dans REVISION.
- Fond de page au repos accordé à une matière alors que survol, focus ou bande tactile retintent `body` : poser le défaut en `body:where(:has(…))` (spécificité nulle), sinon `body[data-teinte-active]` (0,1,1) perd contre lui.
- Sortir une photo du premier écran d'une bande horizontale : mesurer le x de chaque vue à 1440 et 390 ; une vue coupée au bord droit compte encore. Remettre dans l'ordre ne suffit pas : ajuster la hauteur de la bande pour que les vues gardées remplissent la largeur.
- Héros « photo pleine » avec une photo à `largeur_max` < largeur d'écran : borner la boîte à `min(<largeur_max>px, 100% - jauge)` collée à un bord et sa hauteur à `largeur_max × ratio` (cover sans agrandir) ; en 390, une photo paysage sur toute la hauteur rend ~2,5× la largeur et ne montre plus le sujet : la poser au bas de l'écran (hauteur ≤ ~135vw).
- Changer l'état par défaut d'un accueil (onglet, partie, panneau) rend visible un texte jusque-là en `display: none` : les pages qui n'excluaient que leurs propres photos reprennent les légendes de l'accueil (phrases-copiees-accueil) ; exclure aussi celles du nouvel état visible et recontrôler.
- Photo d'ouverture d'une rangée de portraits de même taille : `planche-heros.mjs` trie par part visible avec un tri stable, donc à part égale la première du DOM l'emporte ; changer l'ordre de la source (pas le CSS `order`, qui ne change pas le DOM) suffit, prouvé par la même mesure à 1440 et 390.
- Correction de diversité « changer l'aplat d'accent » : repérer tous les usages dérivés (teinte claire des textes discrets, boutons inversés, calque de signature, action d'en-tête, bouton plein de la même couleur que le nouvel aplat) et prouver par la part d'accent mesurée avec l'algorithme de `scripts/planche-heros.mjs` sur la capture du premier écran (avant/après).
- Fond `evolutif` ouvert sur un autre état : la section d'ouverture est souvent plus courte que le premier écran (575/900) ; étendre le ton à la section suivante (ou la hauteur) sinon la vignette redevient moitié/moitié.
- Défilement vers une ligne après un FLIP : calculer la cible par la somme des `offsetTop` (ignore les translations en cours) moins la hauteur de l'en-tête, puis recaler après coup (en mouvement réduit, la ligne fermée peut encore perdre sa hauteur ~90 ms après le clic).
- Aperçu absolu dans une section en `display: grid` : le bloc conteneur devient la zone de grille de l'élément (un `grid-column: 3` hérité crée une piste implicite de 0 px, largeur 0) ; lui donner `grid-area` sur une vraie piste et mesurer sa largeur.
- Avant de corriger un « texte manquant » du jury, vérifier dans dist/ : les captures du jury peuvent précéder la dernière phase (cas « Bouclage », consultants-gestion-d02, 24/12/2026).
- Clé d'objet comparée à un libellé passé par `fr()` (espaces insécables autour des guillemets, des deux-points) : la recherche échoue en silence et laisse une cellule vide ; chercher par rang ou normaliser les espaces des deux côtés.
- Retirer un texte visible répété (index en pastilles, légendes empilées) fait tomber les fiches courtes sous 100 mots (FAIL page-pauvre) : compter les mots avant de retirer et compenser par une donnée réelle déjà au dossier (résumé du service lié, liste des sujets des photos).
- Anneau ou colonne rendu collant pour suivre une lecture : jamais sous 900 px (FAIL chevauchement-texte du contrôle) et textes SVG ≥ 12 px une fois l'échelle appliquée (u × largeur/viewBox) ; retirer un bloc commun répété peut faire tomber une fiche sous la moitié du minimum de mots (FAIL page-pauvre) : recompter avant de supprimer.
