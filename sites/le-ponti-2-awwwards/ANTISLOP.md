# ANTISLOP · le-ponti-2 · awwwards (23/12/2026)

Impeccable 4.13.20 (total / slop / distincts) : avant 12 / 2 / 7 · après 9 / 2 / 6.

## Changements
- Texte (9 réécritures) : chute à deux-points du menu 40 €, chapeau de la carte, « le cœur de la maison », accroche des entrées, histoire (2), terrasse et « À table » (réservation), méta « La maison ».
- UI : eyebrows « Trois arches, une carte » et « Passer à table » retirés.
- UI : boutons, « Menu », libellés du pied et nom du menu en casse de phrase (plus de capitales espacées).
- Qualité : `--t-xs` 12 → 13 px ; interligne 1,3 sur les noms de plats et le texte sous le prix du menu.
- Faux contenu : aucun trouvé. Faits corrigés : aucun.

## Signalements gardés
- `italic-serif-display` (2 h2) : italique d'accent or en Boska, système de titres de la DA (héros, pied, menu).
- `low-contrast` au survol des `.cta` (5) : faux positif, fond en `::before` ; vérifié au navigateur (lisible).
- `low-contrast` `a.lien` : faux positif, le « gradient » est un filet de 1 px.
- `tight-leading` 1,20 : note du pied KYW (`packages/kyw-footer`), hors périmètre.
- « Le pont est levé », « De l'autre côté, on vous attend », « trois arches » dans le h2 : concept déclaré.
- Glissement lent du tablier (boucle) : signature (DESIGN.md, points 24 et 36), coupé en mouvement réduit ; pas de bouton pause.

## À signaler
- Chemins de polices codés en dur (`/le-ponti-2/awwwards/fonts/`) dans `tokens.css`.
