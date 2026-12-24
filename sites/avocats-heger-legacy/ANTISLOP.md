# Anti-slop · avocats-heger legacy (2026-12-24, avocat-v1)

## Mesures Impeccable 4.13.20 (`--no-config`, dist/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 0 | 0 | 0 | 0 |
| après | 0 | 0 | 0 | 0 |

## Changements (4 textes, sources `src/pages/`)
- Cabinet, chapô : « défend avec rigueur et probité les causes… » (formule creuse) remplacé par « En procédure pénale comme civile, le cabinet établit avec vous une stratégie de défense. » (source : site-actuel du cabinet).
- Cabinet, formation : ouverture « Le droit évolue sans cesse… » retirée.
- Accueil : titre « Namur, et au-delà » devient « Où le cabinet intervient ».
- Accueil : lien « Découvrir le cabinet » devient « Lire la présentation du cabinet ».

UI, faux contenu, qualité : aucun changement. Passe manuelle : aucune capitale forcée dans `main`, aucune flèche, boucle ni halo.

## Gardés
- Registre et citations à la première personne : signature déclarée, mots du cabinet.
- Honoraires et « Le mandat se matérialise… » : texte du cabinet (R-37).
- Mention et « Réalisé par » à 12 px : paquet `packages/kyw-footer`, hors périmètre.
- Dégradé `[data-slot]` et `--shadow-card` dans les styles : hérités du scaffold, aucun usage vu dans les pages.
- Grep déontologie : « expert » = « expertise » (sens médical ou judiciaire), « 5 ans » = conservation des données (RGPD).

## Contrôles
Build OK ; 8 pages à 1440 et 390 : aucun débordement, aucune erreur JS. Captures accueil et cabinet : DA inchangée. Faits : aucun modifié.
