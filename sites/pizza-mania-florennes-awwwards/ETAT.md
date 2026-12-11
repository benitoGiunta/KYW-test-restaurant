# ETAT : Pizza Mania awwwards, fin de phase 2
## Fait (phase 1)
Concept « Quarante », DESIGN.md, site.ts, moteur, 5 pages, favicon, og.png, apple-touch, build.
## Fait (phase 2, 11/12/2026)
- Pilote `src/motion/quarante.ts` (numéro choisi, compteur du rail, ticket de comptoir au curseur sur la carte, tampon d'encre du 40 et du 404 au repos), `src/motion/menu.ts` (menu plein écran du téléphone), `setup.ts` (transition couvercle + tampon 40).
- Reveals SplitText sur titres, `data-reveal` sur blocs sans lien ; trois traitements de survol (remplissage, filet, soulignement) sous `(hover: hover)` + `:focus-visible` + `:active` ; `::selection` tomate ; lien KYW souligné au survol.
- Corrections : accolade orpheline dans site.css (après les familles mobile) ; 404 : le grand nombre était écrasé à 24 px par `.e404 p` (rétabli, plafonné 40svh) ; en-tête à 320 px (débordait de 25 px) ; trou de hero au téléphone (min-height retirée sous 44 rem) ; pied du site passé de `<footer>` à `<section aria-label>` (le paquet KYW porte le footer).
- Contrôles Playwright (`.qa-root/pm-aw2-test.mjs`, serveur propre port 4487) : 0 erreur console ou requête, encre en mouvement, ticket et compteur justes, transition ok, menu (focus, piège, Échap, retour), aucun débordement à 320/360/390 sur 5 pages, réduit : 0 texte caché.
- Build OK : `scripts/q.sh build pnpm build:site sites/pizza-mania-florennes-awwwards`.
## Reste (phase 3)
Shoot complet et jury (captures), points 35, 36, 44, 45 à prouver par `report.json` ; vérifier que `idleMotion` voit l'encre (opacité 0,2 : si non vu, monter à 0,28 ou le rayon) ; OG à refaire proprement ; RAPPORT.md final ; `pnpm index`.
## Décisions
Aucun loader, aucun GL, aucun curseur follower (le ticket en tient lieu sur la carte). Le repos n'est plus l'immobilité : tampon d'encre tournant (DESIGN.md). Ticket à gauche du curseur pour ne pas couvrir les prix.
