# Anti-slop : Rive Avocats, variante awwwards (avocat v1, 24/12/2026)

## Mesure Impeccable 4.13.20 (--no-config, dist/rive-avocats/awwwards/)
| | total | slop | défauts distincts |
|---|---|---|---|
| avant | 11 | 0 | 3 |
| après | 11 | 0 | 3 |
## Changements (textes de `src/`)
- « Chez Rive Avocats, chaque client est unique. » retiré ; la phrase sur l'écoute reste.
- « Un réseau psychosocial à vos côtés » : « à vos côtés » retiré.
- « Un engagement sur le terrain : ... » : chute à deux-points reformulée.
- « Écouter, comprendre, agir » (triade) : « L'écoute d'abord » ; « solutions juridiques adaptées » : « une réponse juridique ».
- « Deux avocates, l'humain au centre » (répétait le paragraphe, équipe plus large) : « L'histoire du cabinet ».
- Matières : chapeau « Sur l'autre rive ... » reformulé (obscur sur téléphone).
- Accueil : « rue Patenier » en minuscule dans la phrase.
## UI et qualité
- Ligne d'eau : la dérive de repos s'arrête après quelques secondes et repart au défilement (WCAG 2.2.2, `motion/rive.ts`).
  Forme, couleur, rideau et réaction au défilement inchangés. Vérifié au navigateur à 1440 et 390.
- Fiches de Cabinet : espace entre « Formation » et les boutons (0 px auparavant).
- Titres de page à 390 px : espace entre le h1 et le chapeau.
- Faux contenu : aucun trouvé. Grep déontologie sur `dist/` : aucune occurrence.

## Signalements gardés (faux positifs)
- `low-contrast :hover` (5) : le remplissage turquoise `.btn::before` est ignoré ; au survol : encre #0c335a sur #14b299.
- `cramped-padding <li>` (6) : arches, padding en % non lu (53,6 px mesurés à 1440).
## Gardé (identité)
- Vague, arches, pont, métaphore des deux rives (titre d'accueil, 404 « Entre deux rives »).
- « cadre serein et accessible » et « l'humain au centre » (Cabinet) : mots du cabinet.
## Contrôles
Build OK ; captures accueil, cabinet, matières à 1440 et 390 ; débordement 0 ; aucune erreur de page. Pied KYW et noindex intacts.
