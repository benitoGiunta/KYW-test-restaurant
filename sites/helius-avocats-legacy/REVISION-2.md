# Révision legacy · Helius Avocats · passe 2

Liste traitée : F0 (aucun), F1-1, F2 (aucun). Les six F3 ne font pas partie de cette révision ciblée.

| Finding | Décision | Ce qui a été changé | Preuve |
|---|---|---|---|
| F1-1 bouton Menu sur le téléphone et l'adresse (353 à 378 px) | corrigé | `src/styles/page.css` : le seuil « téléphone et adresse sous le logo » passe de 22rem à 24rem ; `DESIGN.md` mis à jour. La césure du numéro proposée par la revue n'est pas retenue : le numéro reste sur une ligne | intersection des rectangles (téléphone, adresse / Menu, logo), `elementFromPoint` au bout du numéro et `scrollWidth` : 0 écart sur 9 pages à 320, 344, 353, 356, 360, 370, 375, 379, 384, 385 et 390 px ; en-tête 131 px jusqu'à 384, 105 px ensuite ; capture de l'accueil à 360 relue |

Contrôles : build exit 0 ; contrôle métier : seules les 7 ALERTE « titre en question » (questions neutres, permises, comme en revues 1 et 2) ; sloplint sur l'accueil : 0 FAIL. Texte du premier écran inchangé : `og.jpg` non régénérée.
