# Gecko Thai Kitchen · raw-skills · état après la phase 3 (01/01/2027) : terminé

- 5 pages (accueil, carte, l'esprit, adresses, 404), build OK, `verifier-livraison.mjs` OK, axe 0 violation.
- QA faite et corrections appliquées : voir RAPPORT.md et CONTROLE.md.
- Reste hors phase : `pnpm index` et commit (non faits ici) ; socle D non téléchargé hormis Emil.
- Pièges : `.plan svg` attrapait les icônes des liens (utiliser `> svg`) ; krupuk Namur au format « prix (libellé) / prix (libellé) » géré dans `src/data.js`.
- Hypothèses : Grez-Doiceau principal, Namur en carte repliable.

## Publication (01/01/2027, agent publication)
- Build de contrôle OK (5 pages, noindex et pied KYW vérifiés par build-site.mjs), index régénéré (ligne gecko-thai → raw-skills présente).
- Variante raw-skills (REVUE-2 PUBLIABLE, F0 0 / F1 0) : commit et push demandés ; vérification locale à faire.
- Hors périmètre, non commités : data/restaurants/gecko-thai/*, pnpm-lock.yaml, dist/portfolio/cdm.json, data/usage/raw-skills-3/lecons-proposees/gecko-thai.md.
