# Anti-slop · Proesmans Avocats · legacy (24/12/2026, avocat-v2)

## Mesures (Impeccable 4.13.20, dist/, 2 pages + 404)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 6 | 3 | 3 | 2 |
| Après | 6 | 3 | 3 | 2 |

## Texte (6 réécritures, faits inchangés)
- Entreprise : « partenaire au quotidien » et « Ses missions sont multiples » deviennent « L’avocat accompagne votre entreprise au quotidien. Ses missions comprennent ».
- Le cabinet : trois phrases resserrées (triade « vie familiale, vie professionnelle, vie privée », « Le droit belge évolue constamment », « porte une attention particulière »).
- Honoraires : « relations claires, saines et positives avec sa clientèle » devient « relations claires avec ses clients ».
- Méta-description : suite à deux-points remplacée par deux phrases, « Cabinet d’avocats » au lieu de « Avocats » (un seul avocat présenté) ; la famille reste non attribuée.

## UI et mouvement
- Aucun changement : ni capitales espacées, ni flèche, ni 01/02/03, ni boucle (grep ticker, repeat, wrap, setInterval, infinite : rien).
- Seul mouvement : le surligneur de la devise, une fois, terminé en moins de 2 s, coupé en mouvement réduit.

## Signalements gardés
- `cream-palette` (3) : fond papier de la palette protégée (DESIGN.md).
- `cramped-padding` sur « nav » (3) : filet bas de l’en-tête, liens centrés dans leur cible ; rien de collé à la capture.

## Gardé volontairement
- Devise « avant / après » (signature, mots du cabinet), intitulé « Les solutions du cabinet », « Confiez-nous vos impayés » (voix du cabinet, adressée aux entreprises, sans question).

## Contrôles
- Build, contrôle métier sans ALERTE (liens avocats.be en 200, aucune police tierce), captures 1440 et 390 (accueil, Mentions) : 0 débordement, 0 erreur JS.
- Premier écran inchangé : `og.jpg` reste à jour.
