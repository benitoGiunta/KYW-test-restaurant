# ANTISLOP : proesmans-avocat awwwards (24/12/2026)

## Mesures (Impeccable 4.13.20)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 1 | 0 | 1 | 1 |
| Après | 0 | 0 | 0 | 0 |

## Texte (7 textes réécrits, faits inchangés)
- Entreprise : « partenaire au quotidien… missions sont multiples » -> « Les missions du cabinet auprès des entreprises. »
- Formation continue : redondances retirées (« en est conscient et porte une attention particulière »).
- Médiation : « machine judiciaire… remises au goût du jour » -> définition générale (solution à un conflit hors du tribunal).
- Chapô des matières : quatre « vie… » -> « Des matières pour les particuliers et pour les entreprises. »
- Liens de l'accueil : « Tout le domaine : … » -> « Voir les missions pour l'entreprise », « Voir les matières familiales ».
- Honoraires : chute à deux-points remplacée par une phrase.

## Qualité
- `.grandes li` : interlignage 1,12 -> 1,3.

## Contrôles
- Boucles : `gsap.ticker` du pilote (`seuil.ts`) et de Lenis, aucun `repeat: -1` ni `setInterval`. Au navigateur, `--marge` fixe et aucune
  animation en cours après 6 s sans interaction (accueil, matières, honoraires ; 1440 et 390). Aucun débordement, 0 erreur console.
- Contrôle métier : aucune ligne ALERTE. Aucune question à une personne en difficulté, aucune note de travail, aucun montant.
- Palette, polices, mise en page, signature « avant / après », pied KYW et `noindex` inchangés. OG inchangée (hero non modifié).

## Gardés
- « après ! » blanc dans la marge et « avant » géant : signature (DESIGN.md), phrase publiée par le cabinet.
- « relations claires, saines et positives », « Confiez-nous vos impayés » : voix du cabinet.
- Nom du cabinet au-dessus du h1 de l'accueil (identification, pas un surtitre) ; « Erreur 404 ».
