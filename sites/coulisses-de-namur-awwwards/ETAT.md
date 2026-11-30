# ETAT : Les Coulisses awwwards, fin de la phase 2

## Fait (phase 1)
- Brief, concepts, Concept Card, système (DESIGN.md) ; 5 pages, données, photos, favicon, og.png.

## Fait (phase 2)
- `src/motion/` : `setup.ts` (appelle startIdle, startConduite, startMenu), `idle.ts`, `conduite.ts` (module pilote du voyant, transition de rideau, rideau du pied), `menu.ts` (menu mobile accessible, aria-current recalculé car l'en-tête est persistant).
- Reveals déclaratifs sur toutes les pages (h1 `data-split="lines" data-intro`, h2 `data-split`, listes `data-reveal`).
- Survols : trois traitements (DESIGN.md § Mouvement livré). `::selection` accent, lien du pied KYW souligné au survol.
- Favicon PNG 32 px et `apple-touch-icon` 180 px générés depuis `favicon.svg`, liés dans `Base.astro`.
- Build passe. Contrôle Playwright (port 4463, serveur arrêté) : 0 erreur console ou requête, 0 texte caché au-dessus de la flottaison, aucun débordement à 1440 et 390, transition et menu vérifiés, mouvement réduit propre. Captures ciblées dans le scratchpad seulement (pas de shoot complet).

## Reste (phase 3)
- Shoot complet (agent captures), axe, audit, jury, RAPPORT.md, points 9, 35, 41, 42 à 63.
- Vérifier `idleMotion` (halo des voyants : deux voyants visibles en haut de l'accueil, ~60 px de diamètre au maximum) et `hover.colorOnly` (la marque est utilitaire, couleur seule, voulu).

## Décisions et pièges
- Pas de loader, pas de GL, pas de curseur suiveur, pas de `data-magnetic` (retiré).
- L'en-tête porte `transition:persist` : son `aria-current` est recalculé dans `menu.ts` (`onPage`), sinon il resterait celui de la première page.
- Pied : clip-path posé par GSAP (jamais en CSS) ; si le pied est visible au chargement, il tombe après l'intro, sinon au défilement.
- Le libellé du rideau prend le texte du lien cliqué ; retour arrière : « Les Coulisses ».
