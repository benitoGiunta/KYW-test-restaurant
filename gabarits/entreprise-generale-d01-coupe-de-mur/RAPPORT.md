# Coupe de mur (d01) : RAPPORT

**Concept** : la maison remise en coupe montre, couche après couche, ce qui la fait tenir avant de disparaître sous l'enduit.

## QA (22/12/2026)
- Build : 13 pages. Audit : 0 FAIL, 2 WARN (robots.txt et sitemap à la racine, faux positifs sous `base`).
- Accueil : LCP 164 ms bureau et 1356 ms mobile bridé, CLS 0, 0 erreur console, pas de débordement, axe sans violation (10 contrastes à vérifier à la main), mouvement réduit complet.
- 7 pages contrôlées à 390 et 1440 : aucun débordement, aucun titre coupé, aucune cible de moins de 24 px de haut.
- Clavier sur `services` : parcours complet ; le `stuck` signalé par l'agent captures venait de six liens au libellé identique.
- Corrigé : colonnes des métiers superposées sur mobile et retrait de liste ; cadres blancs de trois photos `transformation` ; saut h1 vers h3 sur `realisations` ; meta description des fiches ; hauteur des liens ; survol de la marque.

## Placeholders
- Épaisseurs des 7 couches (pastille « épaisseur d'exemple »).
- Titres et textes des réalisations (« texte à confirmer »).
- Ligne TVA 6 % (« à vérifier »).

## Ce qui manque (à demander au client)
- Paires avant/après confirmées, étapes 1, 3 et 5 de la méthode, communes et années des chantiers, épaisseurs, droits sur les photos.

## Leçons structurelles
- Une règle mobile générique (`a > *`) est battue par la règle bureau en `.classe .enfant` : cibler avec la même spécificité.
- `capture-site.mjs` photographie pendant l'intro : pour `apercu.png`, attendre environ 6 s avant la capture.
- À reporter au socle : correctif `.skip-link` (voir ETAT.md).
