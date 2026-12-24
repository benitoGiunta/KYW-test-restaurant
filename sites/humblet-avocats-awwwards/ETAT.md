# État après la phase 2 (construction-2, 24/12/2026)

## Fait
- Phase 1 : DESIGN.md, scaffold, engine, 7 pages (voir l'historique git).
- Phase 2 : pilote `src/motion/chaises.ts` (place choisie : voiles des deux autres places au survol d'un nom ou de la photo, clic sur la photo vers la fiche ; `data-pose` mot à mot ; chaises au trait dessinées puis posées), `src/motion/menu.ts` (menu téléphone plein écran, focus piégé, Échap, retour du focus, chaise dessinée), `src/motion/setup.ts` (rideau noir qui descend, chaise d'or tracée, -�� 1 s par sens).
- Hovers par rôle sous `(hover: hover)` + `:focus-visible`, `:active` qui pose le CTA ; lien du pied KYW souligné au survol.
- Téléphone : marque + « Menu » en ligne 1, numéro en pleine largeur en ligne 2 ; « Appeler » du héros masqué sous 40rem (doublon).
- Favicon chaise d'or (`public/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`).
- Contrôle Playwright (1440, 390, réduit) : 0 erreur console, 0 débordement sur 7 pages, 0 texte caché, menu conforme, signature conforme. Build OK.

## Reste (phase 3)
- Shoot complet (agent captures), audit, jury, RAPPORT.md, points 35, 45 et 42 à 63 de DESIGN.md.
- Détail connu de la phase 1 : les noms sous la photo passent sous la flottaison à 1440×900.

## Décisions
- Pas de loader, pas de GL, pas de suiveur de curseur, aucun épinglage ; immobilité au repos (écrite).
- Les reveals de l'engine (`data-split`, `data-reveal`, qui montent) ne sont pas utilisés : `data-pose` du pilote fait descendre, dans le verbe « prendre place ».
