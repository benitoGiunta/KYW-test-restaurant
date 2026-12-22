# Rapport : Carnet de chantier (d11)

Concept : le site est un carnet de planches ; un cadre rouge se trace pour désigner ce que montre chaque photo réelle.

## Placeholders
- Aide TVA 6 % marquée « (exemple) ».
- Formulaire de devis de démonstration (signalé à l'écran).

## Ce qui manque
- Accord du client pour les photos ; une camionnette au numéro visible (terrasse-07) à confirmer ou flouter.
- Aucune date de chantier connue (pas de section « récemment terminé »), ni citation du fondateur, ni méthode, ni FAQ.

## QA (phase 3)
- Audit : 0 FAIL, 2 WARN (contre 4 avant). axe sans violation sur 11 pages (390 et 1440, mouvement réduit), 0 erreur console, pas de débordement, lien d'évitement en premier.
- Corrigé : CLS mobile 0,18 à 0,27 ramené sous 0,035 (index dépliant fermé dans le HTML, ouvert en bureau) ; bouton « Devis » illisible sur la page Devis ; description de /albums/ ; titres de Le patron.
- Reste : léger décalage (0,03) à l'arrivée de la police Martian Mono.

## Leçons structurelles
- Un `<details open>` refermé par script en mobile provoque un fort CLS : le livrer fermé et l'ouvrir en bureau.
- Un soulignement `background-image` appliqué à un lien-bouton courant couvre tout le bouton : exclure `.btn`.
