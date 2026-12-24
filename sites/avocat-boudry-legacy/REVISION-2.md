# Révision 2 · avocat-boudry legacy (REVUE-2.md : F0, F1, F2)

3 findings traités (0 F0, 1 F1, 2 F2) : 3 corrigés, 0 refusé, 0 impossible. F3 hors périmètre.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 barème à 320 px | corrigé | sous 23rem, chaque tranche est empilée (libellé, puis minimum et maximum) (`src/styles/page.css`) | Playwright : bord droit de la table et des cellules à 304 px pour 320, 344 pour 360, 374 pour 390 ; aucune cellule débordante ; corps 17 px ; capture à 320 px relue (montants entiers) |
| F2-1 honoraire complémentaire | corrigé | « déduits… seul le solde s’ajoute. L’honoraire de base reste dû » (page tarifs) | conforme à la source (« dont à déduire les montants payés à titre d’honoraire de base ») ; présent dans `dist/` |
| F2-2 texte interne, vie privée | corrigé | la référence à l’article 8 est retirée ; les trois finalités des cookies de la source sont gardées | grep `dist/` : « article 8 » absent, « n’en dépose aucun » présent |

Build OK (12 pages), 0 erreur JS sur la page tarifs ; sloplint sur `src` : 0 FAIL, 1 WARN.
