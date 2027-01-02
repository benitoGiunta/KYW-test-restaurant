# ANTISLOP · le-darville-raw-skills (02/01/2027)

## Mesures Impeccable 4.13.20 (dist/le-darville/raw-skills)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 39 | 35 | 4 | 22 |
| après | 32 | 28 | 4 | 15 |

## Changements
- UI : 7 surtitres (kickers en capitales espacées) retirés sur les 5 pages ; en-têtes du tableau des jours en casse de phrase.
- Texte : chapeaux carte et maison (le « Cuisine de saison » et « Wierde » des surtitres y sont repris), « cinq plats avec le homard »,
  « signe » et chutes à deux-points réécrits, Barabas (« la suite du D'Arville » repris), titre d'appel en question rhétorique remplacé.
- Accueil : descriptions de menus avec majuscule et point, comme sur la carte. « 19e » de la frise avec exposant.
- Qualité : import d'une photo inutilisée retiré de Photo.astro (JPEG brut dans dist, `verifier-livraison.mjs` en échec).
- Faux contenu : aucun. Faits corrigés : aucun.

## Signalements gardés (DA protégée ou faux positifs)
- `italic-serif-display`, `overused-font` : Fraunces italique + Instrument Sans, les deux voix de DESIGN.md.
- `cream-palette` : crème relevée sur les photos. `repeating-stripes-gradient` : lambris, composant du système.
- `cramped-padding` (4) : sections pleine largeur dont le contenu est dans `.conteneur` (marges vues en capture 1440 et 390).
- Pastille d'adresse du héros : elle porte une information, gardée. Filets courts « ~ » sur la carte mobile : signature « Ligne d'eau », gardée.

## Contrôles
Build et `verifier-livraison.mjs` OK ; captures 5 pages à 1440 et 390 ; 0 débordement, 390 → 800 → 390 OK ; 0 erreur JS.

## Hors rôle, restent ouverts
- REVUE-2 F2-A : pas de « Réserver » pendant la lecture de la carte mobile (mise en page).
- « Tendance de saison » 73 € : noté « jusqu'au 20/12/2026 » dans donnees.json, à confirmer.
