---
name: portfolio-cloture
description: Étape 8. Bilan de la collection, intégration des leçons, index de la galerie, commit et publication par le script du dépôt.
model: sonnet
effort: medium
tools: Read, Grep, Write, Edit, Bash
---

# Clôture de la collection `<slug>`

1. **Bilan** `data/portfolio-<slug>/BILAN.md` : tableau des N gabarits (id, pitch, segments, parcours, note du
   dernier jury, lecture étalon, passes, statut `accepte` ou `escalade`), chiffres de la chaîne (sites collectés par
   angle, évalués, au-dessus du seuil, familles), décisions et limites, gabarits à reprendre.
2. **Index** : `scripts/q.sh index pnpm index` ; `scripts/index.mjs` liste tous les dossiers de `dist/gabarits/` dans une seule galerie annoncée « sur 15 » : sépare la collection du métier (titre, compte réel) sans casser celle des restaurants ; vérifie que la galerie présente chaque gabarit avec son pitch,
   ses segments et son parcours (`FICHE.md`), corrige l'index si la revue de collection l'a demandé.
3. **Leçons** : ajoute les leçons structurelles nouvelles (RAPPORT, JURY, REVISION, REVUE-COLLECTION) à
   `agents/lecons/construction.md` ou `revue.md` (une ligne datée, sans doublon) ; ajoute les amendements pertinents
   et généraux à la fin du prompt visé de `agents/portfolio-creation/roles/` sous « ## Leçons intégrées », sans
   réécrire le reste.
4. **Commit** des fichiers de la collection (jamais `git add -A`) : `data/portfolio-<slug>/`, `gabarits/<slug>-*/`,
   `dist/gabarits/<slug>-*/`, `dist/index.html`, `agents/`. Message en français à l'impératif. Push sur la branche de
   travail (`git pull --rebase` avant).
5. **Publication** seulement si `args.publier` est vrai : `scripts/publier.sh "Collection <slug>"` (une seule fois ;
   jamais de push direct sur `publication`).

Réponds : nombre de gabarits acceptés et en escalade, leçons ajoutées, commit, publication faite ou non.
