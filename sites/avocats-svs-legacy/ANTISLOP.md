# Anti-slop · SVS Avocats · legacy (avocat v1, 23/12/2026)

## Mesures (Impeccable 4.13.20, `dist/avocats-svs/legacy/`)
| | total | slop | quality | distincts |
| --- | --- | --- | --- | --- |
| avant | 3 | 3 | 0 | 1 |
| après | 3 | 3 | 0 | 1 |

## Changements
- Texte (2) : deux chutes à deux-points coupées en deux phrases, dans « Honoraires » (« Vérifiez votre contrat. ») et « Contact » (« Décrivez brièvement… »). Le sens de la mise en garde de confidentialité est le même.
- Qualité (1) : R10 de REVUE-2, le bouton « Menu » ouvert et survolé sous 60rem passait à 1,93:1. Fond papier ajouté ; mesuré au navigateur en carmin sur blanc (`page.css`).
- UI : aucun tell trouvé (ni capitales espacées, ni flèche, ni dégradé visible, ni boucle, ni eyebrow).
- Faux contenu : aucun. Faits : aucun modifié.

## Gardé
- `overused-font` « Lato » (3 pages, 1 défaut distinct) : police de corps de la marque, protégée par `DESIGN.md` (Keeps).
- Listes après deux-points dans les explications de matières et les libellés (« Matières : ») : énumérations, pas des chutes.
- « Pour tout renseignement ou suivi de dossier… » : voix du cabinet (R-37).
- « Les trois avocats travaillent en français. » (R7) : fait sourcé [A].
- Trait carmin tracé une fois, filets carmin : signature et mise en page.

## Hors périmètre, à reprendre à la correction
- R11 (F2, REVUE-2) : sous 60rem le trait signature tombe à environ 0,6 px. Non modifié ici (dessin de la signature).
- R8, R9, R12 (F3) : inchangés.

## Contrôles
Build exit 0. Captures 1440 et 390 (accueil, mentions, menu ouvert) : site reconnaissable, 0 débordement, 0 erreur console.
Grep déontologie sur `dist/` : seule occurrence « spécialiste » (Me Versailles, sourcé).
