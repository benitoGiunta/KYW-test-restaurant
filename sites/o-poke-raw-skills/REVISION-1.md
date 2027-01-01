# Révision 1 · O'Poké raw-skills (REVUE-1 : 0 F0, 4 F1, 11 F2)

14 findings corrigés, 1 non reproduit (F2-10), 0 refusé, 0 impossible. F3 non traités. Vérification ciblée : Playwright sur 5 pages aux largeurs 320, 360, 390, 768, 861, 1024, 1180, 1440, 1920, captures en mouvement réduit, grep de `dist/`.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | liens en `nowrap`, logo et écarts réduits sous 400 et 340 px (`global.css`) | navigation sur une ligne à 320, 360, 390 |
| F1-2 | corrigé | heures insécables, plage qui passe à la ligne entre ouverture et fermeture ; numéro en `cqi` (`data.js`, `global.css`) | aucun texte hors écran ni débordement sur Infos |
| F1-3 | corrigé | entre 861 et 1180 px, colonne de titre de 24 rem et sous-titre réduit ; bouton sur une ligne | sous-titre sur 2 lignes ; bas du bouton à 738 px pour 768 à 1024 |
| F1-4 | corrigé | bloc « plan » et coordonnées supprimés (`infos.astro`) | `50,4627` absent de `dist/` |
| F2-1 | corrigé | « Photo d'illustration » visible sous les bols (accueil, carte, sauces) | captures |
| F2-2 | corrigé | grille tablette 601–860 px avec introduction, bol à droite et bandeau | capture 768 |
| F2-3 | corrigé | formules de remplissage et jargon « le O » retirés | grep de `dist/` vide |
| F2-4 | corrigé | promesse « du plus doux au plus piquant » et bloc répété retirés (`esprit.astro`) | grep |
| F2-5 | corrigé | « prix à confirmer » sur les deux lignes Arizona ; point ajouté au RAPPORT | 2 occurrences sur la carte |
| F2-6 | corrigé | « à emporter et en livraison » remplacé par la commande sur Takeaway.com ; RAPPORT | grep vide |
| F2-7 | corrigé | jours et heures sous l'adresse du hero | capture |
| F2-8 | corrigé | bento en troisième anneau ; note « 5 étoiles sur 276 avis » sourcée et datée (dossier) | capture 768 |
| F2-9 | corrigé | onglets à 44 px ; liens du pied, des sauces et de la 404 agrandis | aucun lien du site sous 24 px à 320, 360, 390 |
| F2-10 | non reproduit | pas de correctif dédié | aucun décalage en 2 passes à 1440×900, serveur local sans bridage |
| F2-11 | corrigé | heures insécables et jointure U+2060 autour du tiret (`data.js`) | plages insécables par construction |

En plus : débordement à 320 px corrigé sur la carte et l'avis de l'accueil.
