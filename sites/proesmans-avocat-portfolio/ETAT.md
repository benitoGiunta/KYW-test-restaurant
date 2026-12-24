# ETAT, proesmans-avocat portfolio (phase 3 sur 3 terminée, 24/12/2026)

## Fait
- Phase 1 : gabarit avocats-d09 adapté (DESIGN.md), contenu dans `src/data/site.ts`, 9 pages.
- Phase 2 : couture vérifiée (clic, flèches, Échap, glisser, clics rapides, annonce, mouvement réduit, sans JS) ;
  portes survolées tenues dans 36 % de 900 à 1440 ; rangée visée par « Voir » marquée et dégagée de l'en-tête ;
  menu fermé par Échap ou appui à côté ; états du formulaire (survol, focus, désactivé, message après préparation,
  sans envoi) ; en-tête sur une ligne à 320 px et sur les pages de parcours ; seuils empilés au téléphone ;
  `ul` de la couture et des rangées sans retrait ; CSS et code morts du gabarit retirés ; `og.jpg` recomposé.
- Build OK, contrôle métier sans ALERTE, grep § 9 : seuls des pourcentages CSS / URL, aucune erreur console,
  aucun débordement à 320 et 1024 sur toutes les pages.

## Phase 3 (QA)
- Pages restantes capturées, titre h1/h3 et 404 corrigés, build et contrôle métier OK, `RAPPORT.md` écrit.

## Reste
- Rien de bloquant ; points ouverts dans `RAPPORT.md`. Publication par l'agent dédié.

## Décisions et hypothèses
- Téléphone 0497/38.34.85 seul (le 081 de l'annuaire n'est pas sur le site actuel).
- Barreau « Namur-Dinant » (annuaire). Aide juridique : annuaire. Matières préférentielles : terme de l'annuaire.
- Mentions : les deux numéros BCE (personne physique et SRL, BCE). À vérifier : quelle structure est responsable.
- Justin Ronvaux (ancienne page) et « depuis 1976 » non repris. Version néerlandaise non reproduite.
- Texte périmé sur la réorganisation judiciaire (loi de 2009) non repris : phrase reformulée à partir de la liste des
  missions. Phrase générale sur la protection juridique (déontologie § 5).
- Licence de la photo de Luc Viatour non précisée par le site (crédit seul).
- Bascule de public dans l'en-tête à partir de 1440 px seulement (doublon de la navigation en dessous).

## Pièges
- Playwright : après un clic sur `tel:`, les clics suivants de la page échouent (faux « raté » sur le bouton d'en-tête).
