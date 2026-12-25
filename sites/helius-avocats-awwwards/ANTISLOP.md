# Anti-slop : Helius Avocats, awwwards (25/12/2026)

## Mesures Impeccable 4.13.20 (total / slop / défauts distincts)
Avant : 5 / 1 / 3. Après : 2 / 1 / 2. Contrôle métier après le build final : 0 ALERTE.

## Textes réécrits
| fichier | avant (mot pour mot) | après |
|---|---|---|
| src/pages/honoraires.astro | De quelle manière déterminons-nous nos honoraires ? | Comment nous déterminons nos honoraires. |

## UI et mouvement
- `src/motion/ombre.ts` : dérive de repos ramenée de 5 s à 2 s. Avec l'intro (1,6 s) et l'attente (1,2 s), le mouvement lancé au chargement durait 7,8 s ; il finit maintenant sous 5 s (`--sx` identique à 5,3 s et 7,3 s sur 3 pages, à 1440 et 390). `DESIGN.md` suit.
- `src/styles/site.css` : `.faits > div` reçoit `padding-block: 0.35rem` (texte collé au filet sur la page Le cabinet).
- Boucles : seul le `gsap.ticker` du pilote d'ombre (arrêté comme ci-dessus), de Lenis et du loader inutilisé ; aucun `repeat: -1`, `wrap` ni `setInterval`.
- Faux contenu : aucun.

## Fichiers de src touchés
`src/pages/honoraires.astro`, `src/motion/ombre.ts`, `src/styles/site.css` (hors src : `DESIGN.md`).

## Signalements gardés
- `tight-leading` 1,04 (`.entretien__phrase`) : phrase en corps d'affichage, interlignage de titre.
- `flat-type-hierarchy` (accueil) : faux positif, le détecteur lit le `h1` à 17 px et le `h2` masqué ; les tailles visibles sont portées par `.hero__mot` et `.display`.

## Gardé (identité ou voix du cabinet)
Ombres dures, soleils et « Helius » géant (concept), « Six matières, sous le même soleil » (signature du Cadran), devise et textes repris du site du cabinet.

## Contrôles
Captures 1440 et 390 de l'accueil, Le cabinet et Honoraires : site inchangé à l'œil, `scrollWidth` égal à la fenêtre. Rien n'est commité.
