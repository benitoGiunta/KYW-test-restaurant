# ETAT : pho-bo-raw-skills (phase 3 terminée, 01/01/2027)

## Fait
Phases 1 et 2 (historique git), puis QA : `CONTROLE.md` (R1 à R22), `RAPPORT.md`, corrections, build final OK.

## Reste
- Session de correction : `pnpm index`, publication.
- Optionnel : lint de DESIGN.md, détecteur Impeccable ; « Phobo spécial petite » est le libellé des données (laissé tel quel).

## Piège
Une classe passée à `Couvercle` ne reçoit pas le style scopé de la page : utiliser `.parent > :global(.classe)`.
