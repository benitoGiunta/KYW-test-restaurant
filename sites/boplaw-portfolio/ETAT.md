# ETAT · boplaw portfolio (construction, passe 2)

## Fait
- Phase 1 : gabarit d10 (DESIGN.md), contenu `src/data/site.ts`, 17 pages + 404.
- Phase 2 : pile à 10 panneaux vérifiée (1440x900, 1280x720, 390x844), tracé des scènes, rideau, menu mobile, survols et états, reduced motion, premier écran à 9 tailles.
- Retouches : scène « réunion » (personne debout au sol, plus sur la table), cercle parasite retiré de la scène « constat », liens de prose en ligne, `public/og.jpg` composé au navigateur.
- RAPPORT.md, build, audit (0 FAIL), axe (0), contrôle métier.

## Reste
- Agent « captures » : shoot complet, puis revue.

## Pièges
- La « petite cible » signalée sur « Réalisé par » vient du paquet `packages/kyw-footer` (non modifié).
- Captures pleine page : les portraits `lazy` et le logo KYW paraissent vides sans défilement préalable (images vérifiées chargées).
- Barre basse mobile : à 320x640 elle recouvre le bouton du panneau 01 au premier écran (elle porte « Rendez-vous »).

## Décisions et hypothèses
- « La garde des enfants » (site du cabinet) écrit « hébergement », terme actuel.
- Textes périmés du cabinet (actes de commerce, sociétés civiles) non repris ; « spécialisé » non repris.
- Aide juridique : Maître Étienne seul (annuaire).
- Protection juridique : phrase générale, le site n'en dit rien.
- Tarifs : unité horaire d'après la source (« coût horaire des prestations ») ; ni TVA ni frais publiés.
- Logo bitmap non affiché dans l'en-tête (nom composé en texte).

## Phase 3 (QA, 24/12/2026) : terminée
QA faite (voir RAPPORT.md), aucune correction de code, build et contrôle métier sans ALERTE. Reste : revue. Cette section remplace « Reste » ci-dessus.
