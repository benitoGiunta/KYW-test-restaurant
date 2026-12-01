# ETAT · pho-bo legacy · phase 3 (construction-3) terminée : QA faite, RAPPORT.md écrit

## Fait (phases 1 et 2)
Phase 1 : audit, deal/draw, scaffold, comp, contenu, pages `/`, `/carte/`, `404`, photos, build.
Phase 2 : nav sticky + menu popover natif sous 60rem (bouton Menu, Commander en contour) ; skip link + `main tabindex=-1` ; mouvement calme (trame qui se pose, bol qui se place) ; un seul reveal `data-reveal` sous `.js` (IntersectionObserver, retiré si non supporté) ; horaires : jour courant (`is-today`, pastille « Aujourd’hui ») et ligne d’état ouvert/fermé calculée en Europe/Brussels ; états :active partout, hover sous `(hover: hover)`, `(pointer: coarse)` 44 px ; focus visible corrigé sur bande et pied ; sticky de la carte décalé sous la nav ; reduced-motion ; waive 8 reformulé (sloplint accepté) ; overflow-x clip aussi en `<style is:global>` (FAIL 34 faux positif éteint). Comp : trois questions écrites dans `comp.md`, capture 1280x800 côte à côte. Hero review : auto-notation `self` (pas d'outil sous-agent), ship. sloplint hero rendu : 0 FAIL, 2 WARN 28a (faux positifs : logo du pied et photo de rayon sous le pli), 1 NOTE 58. Mesures navigateur : pas de débordement horizontal à 375/768/1440, menu ouvre/ferme, sticky 115 px, ancre 96 px, contenu visible sans JS et en reduced-motion. Build OK (`dist/pho-bo/legacy/`), noindex et pied KYW sur les 3 pages.

## Phase 3
QA-build.md absent : captures ciblées refaites ici. Corrections : index mobile (titre/prix), bande de la carte (photo), écarts de la carte, waive 44c carte. sloplint 0 FAIL, 0 REFLEX. Build et `pnpm index` passés, serveur arrêté. Voir RAPPORT.md.

## Reste
Rien de bloquant. Photo manquante : le lieu (façade ou comptoir). Menu mobile : voile sur la barre, bouton Menu non inversé (accepté).

## Passe 2 (relecteur-site)
REVUE-2.md écrit : A_CORRIGER (0 F0, 0 F1, 2 F2, 6 F3). R1-1 à R1-4 confirmés ; R1-5 partiel (og:image et canonical relatifs). Nouveau F2 : logo d'en-tête écrasé sous 390 px (70 px à 360, 30 px à 320). F3 de la passe 1 non traités (fourchette de prix, nbsp, phrase de livraison répétée, crédit photo) + tirets et coquilles du client dans la carte. Serveur 4761 arrêté.
