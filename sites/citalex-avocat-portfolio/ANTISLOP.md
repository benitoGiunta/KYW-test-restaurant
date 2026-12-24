# ANTISLOP · citalex-avocat · portfolio (avocat-v1, 24/12/2026)

## Mesure Impeccable 4.13.20 (`--no-config`, 21 pages)
| | total | slop | défauts distincts |
|---|---|---|---|
| avant | 63 | 63 | 23 |
| après | 63 | 63 | 23 |

Aucune baisse : tous les signalements portent sur la DA protégée. Les tells traités ne sont pas détectés par l'outil.

## Texte
- Surtitre au-dessus du h1 d'accueil retiré ; « CITALEX, cabinet d'avocats » passe devant l'adresse.
- « Le premier rendez-vous, faire connaissance » devient « Faire connaissance au premier rendez-vous ».
- « Le § 3 en entier » devient « Tous les honoraires et frais » ; « Voir sur le plan » devient « Ouvrir le plan sur OpenStreetMap ».
- Question rhétorique en marge des fiches et chute à deux-points de l'index des matières réécrites.
- Deux-points d'annonce retirés de trois résumés (droit civil, biens, immobilier) et de la méta des honoraires ; faits inchangés.

## UI
- Flèches décoratives retirées des registres et du renvoi « § 6 » (le trait plein au repos signale déjà le lien).
- Feuille de transition : référence passée en casse de phrase, sans espacement de lettres.

## Signalements gardés
- `cream-palette` (21) : papier du DESIGN.md.
- `repeating-stripes-gradient` (21) : réglure du papier, concept « dossier annoté ».
- `italic-serif-display` (21) : h1 en Boska italique, typographie du gabarit.

## Contrôles
Build OK ; accueil, index des matières et « droit familial » capturés à 1440 et 390 : 0 erreur console, 0 débordement.
Grep déontologie § 9 : seuls restent des intitulés de matières et « garantir le résultat » en négation. Pas de commit.
