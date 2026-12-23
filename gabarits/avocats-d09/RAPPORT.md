# Rapport avocats-d09

Concept : un cabinet, deux portes ; les matières communes se cousent d'un côté à l'autre.

## QA (phase 3)
Audit : 0 FAIL (47 WARN : phrases du dossier répétées, titres de pages matière longs, sitemap et robots sous `base`).
Axe (serious, critical) sur 11 pages à 1440 et 390 : 0. Console : 0. Débordement : 0. CLS : 0. LCP mobile : 1,1 s
(mesure de la passe de captures, avant corrections). Clavier vérifié sur la couture (flèches, Entrée).
Corrigé : contraste des initiales d'équipe, puces de la grille d'équipe, nom accessible de la marque, cible « L'autre
porte » (44 px), tirets des horaires, titre d'accueil raccourci.

## Exemples affichés (à remplacer)
Conditions d'abonnement, langues, visio, assurance RC, étapes et documents du premier rendez-vous.

## Manque
Portraits de certains membres (initiales), confirmation des données d'exemple par le cabinet. Formulaire en mailto,
sans envoi serveur.

## Leçons structurelles
- Le socle ne neutralise pas les listes : toute grille en `ul` doit poser `list-style: none; padding: 0`.
- Une règle `.grille span` écrase la couleur et le `display` d'un bloc d'initiales : cibler `.grille .sans-photo`.
