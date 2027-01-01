# Révision raw-skills · O'Poké · passe 2

Liste de REVUE-2 : 0 F0, 1 F1, 1 F2.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R2-1 (F1) | corrigé | `hh()` tolère l'espace insécable (`src/layouts/Base.astro`) | `dist/` de l'accueil : `opens` 11:30 et 17:30, `closes` 14:15 et 21:15 ; 0 valeur hors format HH:MM |
| R2-2 (F2) | corrigé | 601 à 860 px : bol isolé masqué ; sous-titre et introduction à gauche, adresse et bouton à droite, bandeau dessous ; hauteur minimale du héros levée (`src/styles/global.css`) | mesure à 601, 768, 860 px : `.scene-bol` absent, bandeau et introduction présents, `scrollWidth` = fenêtre, 0 erreur ; capture à 768 px contrôlée (avant le réglage final de la taille du sous-titre) |

Contrôle des bornes : 390 et 600 px gardent le bol seul ; 861 et 1440 px gardent le bandeau seul. Les F3 (7) ne sont pas traités (hors liste). Pas de QA complète.
