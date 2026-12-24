# ETAT : avocat-brion awwwards (après phase 2)

## Fait
- Phase 1 : DESIGN.md, `src/data/site.ts`, 6 pages, engine (sans GL ni loader), polices, favicon, og.png.
- Phase 2 : module pilote `src/motion/accord.ts` (paraphe des cases, fil qui descend, re-paraphe au survol, case du visiteur au pied paraphée au survol/focus de « Prendre rendez-vous », plume qui bat dans les cases vides, transition « trait d'encre »), `src/motion/setup.ts`, menu mobile plein écran (`src/motion/menu.ts`, repris d'atelier-de-bossime), reveals `data-split`/`data-reveal`/`data-intro` sur toutes les pages, survols sous `(hover: hover)` + `:focus-visible`, `::selection` accent, `.split-line` élargi pour les accents, lien du pied KYW souligné au survol. Build OK.
- Contrôle Playwright ciblé (scratchpad `brion-aww2-check.mjs`) : 0 erreur console ; accueil 1440 : h1 visible, 3 cases paraphées, `scrollWidth` 1440 ; nav par clic vers /matieres/ : rideau joué puis caché, h1 visible ; cabinet : fil paraphé après défilement ; 390 : aucune page en débordement, menu ouvert/focus piégé/Échap/focus rendu ; mouvement réduit : ni `motion` ni Lenis, 0 élément caché.
- Grep déontologie sur `dist/avocat-brion/awwwards/` : seules occurrences « 3% » et « 63% » = URL encodée de l'itinéraire (faux positif).

## Reste (phase 3)
- Shoot complet par l'agent captures, puis `report.json` : `hover.noHoverChange`, contraste AA (point 45), `idleMotion` (false attendu, immobilité décidée), cibles, clavier.
- `audit.mjs` (phrases du fil, de la protection juridique et du territoire reprises sur deux pages : WARN possible), RAPPORT.md, logo du pied KYW (vide sur la capture pleine page de phase 1, sans doute chargement différé).
- Vérifier à l'œil le rideau en fin de course (case paraphée au centre) et la case du pied paraphée au survol.

## Décisions et hypothèses
- Adresse : Chaussée de Charleroi 63/002 (BCE, depuis le 01/03/2025) ; le site actuel donne Rue des Quatre Maisons 1. À confirmer par le cabinet.
- Aucune « spécialisation » : « domaines de prédilection ».
- Pas de page honoraires ; seule la protection juridique est mentionnée.
- Photo de Namur : auteur et licence inconnus, à vérifier avant mise en ligne réelle.
- Pas de loader, pas de GL, pas de follower de curseur (natif seul) : `#curtain` est le seul élément persistant.
- Repos : immobilité décidée pour tout ce qui est validé ; seule la case vide du visiteur (pied, 404) a une plume qui bat.
- Menu mobile : « Accueil » ajouté dans l'overlay seulement ; adresse et appel en bas de l'overlay.
- Port 4400 occupé par un autre agent : serveur sur 4473.
