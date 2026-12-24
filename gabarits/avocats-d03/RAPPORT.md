# Rapport avocats-d03

Concept : le barème publié par le cabinet devient l'ouverture, cinq disques pleins que la saisie du montant fait passer devant.

## QA (phase 3)
- Audit : 0 FAIL, 3 WARN (robots.txt et sitemap non vus sous base ; un titre de volet de circulation repris deux fois, texte du client).
- Captures avant correction (accueil, honoraires) : 0 erreur console, 0 violation axe sérieuse, CLS 0, LCP mobile 1,76 s et 1,05 s, 60 i/s. Ces mesures n'ont pas été refaites après correction.
- 390, 820 et 1024 px sur 11 pages : ni débordement horizontal, ni erreur console.

## Corrigé
- Portraits d'équipe réduits à une bande en mobile (`.disque__rond img`).
- Tiret demi-cadratin des horaires (toutes les pages), JSON-LD adapté.
- Phrases du dossier répétées sur les fiches matières (résumé et situations en double).
- Titre de page trop long (créances et contrats), deux meta descriptions trop courtes.

## Placeholders et manques
- Étapes et documents du rendez-vous : illustratifs, marqués « exemple ».
- Absents du dossier, donc non affichés : coût du premier rendez-vous, forfaits chiffrés, assurance RC.
- Me Colot et Me Pierard : pas de portrait.
- Le dossier dit « plus de 30 ans » dans la présentation affichée à l'accueil : à faire confirmer par le client (contradiction avec « plus de 90 années » notée au dossier).
- Les mémos du cabinet ne sont pas repris.

## Leçons structurelles
- Une image ronde dans un disque se pose en absolu (`inset: 0`, 100 % sur 100 %) : une hauteur liée à une variable de largeur en pourcentage s'écrase en mobile.
- Contrôler les portraits en 390 px après défilement : un audit sans erreur ne voit pas une image déformée.
