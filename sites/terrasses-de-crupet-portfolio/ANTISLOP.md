# Anti-slop : Les Terrasses de Crupet, portfolio (23/12/2026)

## Mesures (impeccable 4.13.20)
| | total | slop | distincts |
|---|---|---|---|
| avant | 94 | 61 | 30 |
| après | 45 | 21 | 21 |

## Changements
- Texte (12) : « au cœur de » retiré hors accroche du client, « la part belle », « une vraie carte » et chute à deux-points réécrits, 404, bouton « La maison » précisé, métas.
- UI : surtitres retirés (La maison, Le menu, Horaires, Erreur 404), libellés en casse de phrase, bandeau d'état fixe (état seul en mobile), flottement limité à un cycle, pastille liée au défilement, rebonds gardés sur le héros et les boutons seulement.
- Faux contenu : la citation maison sous « Avis » devient « Aucun avis de client… » (plus une citation) ; le formulaire dit qu'il ne transmet rien.
- Qualité : `--t-xs` 12 → 13 px, interlignage des avis 1,3.

## Gardés
- `italic-serif-display` (italique d'accent du gabarit), `cream-palette` (palette protégée).
- `bounce-easing` sur `.btn` et `bounce.out` du héros : « verbe de motion » du DESIGN.md guinguette.
- `cramped-padding` : sections pleine largeur (marge portée par `.wrap`) et mot « À table ! » rogné.
- `low-contrast` survol : remplissage cuivre en `::before` (vérifié au navigateur). 2,2:1 : aucun texte lin sur cuivre au repos ni au survol des boutons. 1,5:1 : mot décoratif « Avis » (aria-hidden).
- « au cœur du village » (slogan, repris de l'accroche du client) ; « Un lieu où il fera bon… » (voix du client) ; pastille « attrapez-moi » (signature).

## Faits
Aucun fait corrigé.

## Hors périmètre (déjà présent avant)
- À 390 px, le « ! » de « À table ! » est coupé à droite.
