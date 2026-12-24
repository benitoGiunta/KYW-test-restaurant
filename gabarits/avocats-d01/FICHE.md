# Fiche · avocats-d01 « Fardes tirées »

## Pour qui
Cabinet d'avocats (associés ou association) qui publie beaucoup de questions et réponses à destination des particuliers et des PME. Gamme : sur mesure. Parcours : reconnaître sa question dans le tiroir, lire la réponse, exposer sa situation (formulaire prérempli par matière et question) ou appeler.

## Sections et pages
- Accueil : tiroir d'une matière (changement par les 9 cotes), registre des autres titres, le cabinet, qui répond, honoraires.
- Mémos (43 réponses), matières (liste et 9 pages), avocats (liste et 5 fiches), honoraires, exposer, contact, mentions, 404.

## Composants
Tiroir (signature, 3D CSS en desktop, liste à plat sous 768 px et en mouvement réduit), Registre, Portraits (initiales si pas de photo), Header et barre basse mobile, pied de page KYW.

## Données exigées
Titres de questions classés par matière avec cotes et couleurs, réponses courtes et URL source, avocats (photo facultative), honoraires, coordonnées, horaires. Fichiers : `src/data/site.ts`, `memos.ts`, `dossiers.ts`.

## Limites
- Sans un corpus de questions (au moins une vingtaine par matière principale), le tiroir paraît vide : changer de gabarit.
- Au plus 20 dossiers dessinés par tiroir ; le reste passe au registre.
- Formulaire de démonstration : validation native du navigateur, aucun envoi réel.
- Pas de transition partagée onglet vers mémo (voir RAPPORT).
