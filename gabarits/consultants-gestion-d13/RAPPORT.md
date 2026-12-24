# Rapport QA · consultants-gestion-d13

Concept : une question en très grand pour le repreneur, une bande d'encre pour l'e-mail qui monte et mène à la page acquisition.

## Contrôle (essai 1, étape heros, 24/12, après la révision du héros)
`controle-gabarit` : 15 pages, **0 FAIL**, 9 WARN (`qa/controle-heros.json`). `capture-gabarit` : 600 captures, 60 planches, 0 erreur (`qa/captures/`).

## WARN justifiés
- `page-pauvre` (5) : fiches peu documentées, courtes par décision du cahier (pas de remplissage).
- `phrases-copiees-accueil` (2) : titres du registre repris sur /etudes-de-cas (registre complet) et sur la fiche acquisition, destination de la signature.
- `canonical-404` (1) : vient du socle.
- `erreur-controle` (1, accueil) : le test d'envoi de l'inscription change de page pendant la mesure (comportement voulu).

## Regard sur les planches
Planches regardées après la révision : accueil (fenêtres ; pleine page en mouvement réduit), fiche acquisition (pleine page), études de cas, contact, 404 (fenêtres) : aucune composition cassée vue de 360 à 1440, bande d'encre et boutons lisibles. Les autres pages sont couvertes par le contrôle automatique (et, avant la révision, par les planches de l'étape build).
La mention « Chiffre déclaré par le cabinet » (/cabinet) est imposée par le cahier.

## Non fait
Planche à deux avec l'étalon orbit.

## Leçons
Rien de neuf : les pièges (bande reprise en pied, `erreur-controle` de l'inscription) sont déjà dans `agents/lecons/portfolio-gabarit.md`.
