# REVISION-1 — la-cittadella portfolio

Aucun F0. Hypothèse : F2-6, F2-7 et F2-8 (refonte de titres, photos, hero) touchent la direction artistique et dépendent de visuels absents : refusés ou impossibles, à reprendre par la revue suivante si elle les maintient.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `histoire.astro` : phrase réduite à « Chiffres comptés sur la carte en ligne. » | grep « le dossier » dans dist/histoire : 0 |
| F1-2 | corrigé | `tokens.css` : `--c-corail` #e23d2b -> #f0624f (encre 5,4:1) | axe color-contrast : 0 sur accueil, livraison, histoire à 1440 et 390 |
| F2-1 | corrigé | `reservation.astro` : « Réservation en ligne via GloriaFood. » (description et lead) | grep « par téléphone » : 0 |
| F2-2 | corrigé | `index.astro`, `livraison.astro` : « 10 % de réduction. », « code promotionnel » | grep « saisir », « sur votre commande » : 0 |
| F2-3 | corrigé | `livraison.astro` : « au 2, avenue des Combattants » | grep dans dist : présent |
| F2-4 | corrigé | accueil : un seul paragraphe d'histoire (la phrase « savoir-faire unique » n'est plus que sur /histoire/) ; titre histoire « Les pizzas, de l'Italie à Namur » (fin de « dix ans de four ») | grep : 0 sur accueil, 1 sur histoire |
| F2-5 | corrigé (contentinfo) | `Footer.astro` : `<footer>` -> `<div>`, un seul contentinfo (kyw-footer) | axe landmark-no-duplicate-contentinfo : 0 ; `region` non traité |
| F2-6 | refusé | formule de titres = signature du gabarit portfolio (DESIGN.md) ; F2 | non modifié |
| F2-7 | impossible | pas d'autres photos de plat dans le dossier client | non modifié |
| F2-8 | refusé | pictos du hero font partie du système de motion ; F2, risque de casser la direction artistique | non modifié |

Bilan : 7 corrigés, 2 refusés, 1 impossible. Publiable : oui.
