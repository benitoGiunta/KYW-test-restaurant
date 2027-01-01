# Révision raw-skills · L'Huile sur le Feu · passe 2

Périmètre : F0, F1, F2 de REVUE-2.md (F0 : aucun, F2 : aucun).

| id | décision | ce qui a été changé | preuve |
|---|---|---|---|
| R15 (F1) | corrigé | `src/styles/global.css:216`, `.flacon__corps` : `align-items: start; padding-top: 2.5rem` (remplace `align-items: end; padding-bottom: 1rem`). Le nom de l'huile est dans le haut du flacon. | 7/7 noms visibles (`elementFromPoint` en 4 points), contenus dans le flacon, 56 px au-dessus du disque, à 360x740, 390x844, 768x1024, 1024x768, 1440x900, 1920x1080 et 390 en mouvement réduit ; scrollWidth égal à la largeur. Captures de la rangée relues à 1440 et 390. |

Build : `scripts/q.sh revision-build pnpm build:site sites/huile-sur-le-feu-raw-skills`, 5 pages, réussi.

Non traités (F3, hors périmètre) : R10, R11, R12, R13, R16, R17, R18, R19. R11 (alt « en cuisine ouverte » à confirmer) et R19 (avis tiers non vérifié) sont à confirmer avec le client avant mise en ligne réelle.

`DESIGN.md` inchangé : aucune décision de design modifiée.
