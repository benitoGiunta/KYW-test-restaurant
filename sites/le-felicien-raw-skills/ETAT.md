# ETAT · le-felicien-raw-skills · fin de phase 3 (01/01/2027)

## Fait
- Phases 1 et 2 : direction (couverture de la carte d'automne 2026), DESIGN.md, plan, 5 pages, mouvement, filtre de carte.
- Phase 3 : QA, corrections (mobile accueil, carte, maison, infos, corps >= 15 px, deux affirmations non prouvées retirées), CONTROLE.md, RAPPORT.md.
- Build final OK, verifier-livraison.mjs OK.

## Reste (hors de cette passe)
- `pnpm index`, commit et publication : à la clôture du workflow.
- Audit et survols à remesurer en revue.

## Pièges
- `.appel p` colore aussi le Bandeau (un `p`) : garder `:not(.bandeau)`.
- Carte mobile à 5 979 px : peu de marge sous 6 000.

## Publication (2027-01-01)
- Build raw-skills OK, footer présent, lien dans dist/index.html. Poussé sur la branche de travail ; non publié sur `publication` (réservé à la session de correction).
- Pièges : dist/index.html en conflit à chaque rebase (régénérer avec `scripts/q.sh index node scripts/index.mjs`) ; dist/suivi, cdm.json et data/suivi.html modifiés par d autres sessions.
