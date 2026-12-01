# RAPPORT QA — pizzeria-roma / portfolio (phase 3)

## Résultat
- Captures de l'agent « captures » (home, carte, 404) lues par planche ; audit 0 FAIL, 12 WARN (doublons d'horaires, robots/sitemap : faux positifs connus). Console 0 erreur, axe serious 0 sur home et carte, aucun débordement X, FPS 60.
- Axe 404 (contraste `.kyw-footer__note`, 4,36:1) : artefact de la 404 brute de `serve.mjs`. Mesure sur `404.html` du site : texte `#55646a` / `#314044`, opacité 1 → conforme, rien corrigé.

## Corrections (vérifiées par capture ciblée 1440 et 390)
1. Section « Livré » : le mot géant était masqué par les cartes ; remonté au-dessus des cartes (`.avis__mot` en haut de section, `clamp(5rem,12vw,10rem)`, mobile `22vw`), `margin-top` sur `.avis__cartes`. Lisible, flou → net conservé.
2. Finale « Buon appetito ! » du pied : coupée en bas et débordant à droite. Corps `clamp(3.2rem,11vw,11rem)` (mobile `14vw`), hauteur `1.2em` : texte entier, descendantes des « p » visibles, bande KYW intacte.
- Build : `pnpm build:site sites/pizzeria-roma-portfolio` OK, `dist/pizzeria-roma/portfolio/` régénéré. Rien publié.

## Placeholders
- Aucun avis, aucune équipe, pas de terrasse (non prouvés : non rendus). `geo: null` (pas de coordonnées au dossier). Plats : champ `placeholder` par plat dans `carte.json` (prix absents → `null`). Mention « Maquette KYW… » et noindex présents.

## Points ouverts
- Pages histoire, livraison, reservation non capturées par l'agent captures (mêmes composants, mesures navigateur phase 2 sans débordement).
- Signature « La table » desktop : titre en partie recouvert par les tirages (comportement du gabarit), non modifié.
- `pnpm index` et la ligne `gabarits/UTILISATION.md` restent à faire par la session mère.
