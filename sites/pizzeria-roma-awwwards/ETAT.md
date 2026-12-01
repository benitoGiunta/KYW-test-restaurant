# ETAT : Pizzeria Roma, awwwards, construction-3 (phase 3 sur 3) terminée

## Fait (phase 1)
Concept « La tournée », DESIGN.md, scaffold, contenu, 5 pages, build. Voir DESIGN.md.

## Fait (phase 2)
- `src/motion/idle.ts` (entrée de repos), `src/motion/tournee.ts` (module pilote : camionnette en orbite au ticker, points allumés à son passage, survol d'un quartier allume son point, dessin du cadran du centre vers l'extérieur, compteurs 12 et 4 synchronisés aux points), `src/motion/setup.ts` (transition en disque depuis le clic, retour sur le « 23 » ; aplat rayonnant des boutons ; compteurs 16 et 45 ; menu mobile).
- `Header.astro` : bouton « Menu » + `<dialog id="menu-plein">` sous 641 px (liens de nav masqués), logo sans aria-label (texte sr-only).
- Reveals `data-split` / `data-reveal` / `data-intro` sur les 5 pages ; `.display .split-line` garde les accents des capitales.
- `site.css` bloc « Phase 2 » : survols sous `(hover: hover)`, `:focus-visible`, `:active`, menu, mouvement réduit.
- Build OK ; contrôle Playwright (`.logs/roma-aw2-check.log`) : 0 erreur console, `scrollWidth` 1440 et 390 sur 5 pages, menu (focus piégé, Échap, retour du focus), réduit sans texte caché, navigation avec rideau.

## Reste (phase 3)
- Shoot complet (agent captures), jury, points 35, 36, 45 et 42 à 63, RAPPORT.md, `pnpm index`.
- À regarder : intro du hero sans voile avant le boot (le cadran est visible un instant avant d'être masqué par les `from`), premier focus du menu sur « Fermer » (choix assumé).

## Pièges
- `background:` en raccourci sur `.btn--plein` (surtout `.tone-bitume .btn--plein`, plus spécifique) efface le `background-image` de l'aplat rayonnant : `background-color` seulement.
- Serveur de contrôle : `exec node serve.mjs dist --port 4417` en tâche de fond, tué par son PID (ss).

## Fait (phase 3)
Cibles tactiles du pied corrigées, rebuild OK, captures ciblées OK, RAPPORT.md écrit. Reste : jury indépendant (Agent requis), OG.
