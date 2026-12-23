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
