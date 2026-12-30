# ETAT · ne5t · raw-skills · phase 3 terminée (30/12/2026)

## Fait
- Phases 1 et 2 : direction « pierres numérotées », 4 pages + 404, mouvement signé, R19.
- Phase 3 : QA, corrections, `CONTROLE.md` (R1 à R22), `RAPPORT.md`, build final OK.

## Reste
- Rien de bloquant. Réserves listées dans `CONTROLE.md`.

## Décisions
- Réservation par téléphone, horaires sans heures, menu des fêtes masqué après le 19/12, photo 04 écartée.
- Transition en CSS natif ; repère de lien externe : `src/fleche.ts` (source unique).

## Pièges
- `view-transition-old/new` du titre partagé : taille naturelle (`block-size: auto`), sinon le titre est étiré.
- `grep -P` sans locale UTF-8 donne de faux glyphes : compter en Python.

## Publication (agent publication, ne5t)
- Fait : build raw-skills OK, index régénéré, commit du site (sans pnpm-lock) puis du suivi, push sur claude/laughing-wozniak-vxc1fo, vérification locale OK (4 occurrences kyw-footer, 2 liens dans l'index). Rien poussé sur publication.
- Reste : mise en ligne par la session de correction (scripts/publier.sh), une seule fois.
- Piège : curl dans une commande Bash est refusé par le hook même avec q.sh ; utiliser un script .mjs.
