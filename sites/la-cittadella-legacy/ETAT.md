# ETAT · la-cittadella-legacy · phase 3 sur 3 (QA faite)

Phase 3 : corrections QA (nom accessible du logo, cibles .link), axe 0 violation hors 404 (pied KYW), RAPPORT.md écrit. Non fait : sweep sloplint complet, gates jugées, revue finish par sous-agent (QA seule demandée). Build final OK.


## Fait (phase 2)
- Nav : menu en popover sous 60rem (bouton carré, barres CSS animées en `transform`, libellé et `aria-expanded` synchronisés, Échap et clic extérieur natifs) ; « Réserver une table » en bouton au bureau, dans le menu sous 40rem ; « Commander » dans le menu sous 22,4rem. Test 320 à 1920 : aucun débordement, aucun bouton replié.
- Boutons : huit états (survol sous `hover: hover`, focus, `:active`, `:disabled`), `nowrap`, 48 px ; focus or sur la bande brune.
- Reveal unique (opacité + 12 px, une fois, IntersectionObserver) sur les rangées de la carte, l'histoire, le tableau de livraison, le ticket, les horaires ; visible sans script et en mouvement réduit ; un saut de scroll ne laisse aucun bloc masqué.
- Rangées de la carte (accueil) = liens vers `/la-carte/#catégorie`, survol : fond sur la rangée entière.
- Horaires : jour courant (fuseau de Namur) en `aria-current="date"` avec « Aujourd’hui » ; tables de livraison et d'horaires restackées sous 40rem.
- Code ECO-10 : bouton « Copier le code » (caché sans script, libellé « Code copié » 2,5 s, région `role="status"`), sur la bande de l'accueil et /offres-speciales/.
- Formulaire de contact : validation au blur puis à la saisie, aide réservée (`1lh`), `aria-invalid`, jamais de faux envoi, message « Rien n’a été envoyé : ce formulaire n’est pas encore relié. »
- Hero : titre agrandi (8,4 vw), photo 38 dvh ; hero review self : `ship`. Comp : réponses dans comp.md.
- Build OK, noindex et pied KYW vérifiés par grep sur 8 pages, 0 tiret cadratin. Code : `src/scripts/page.ts`, `src/components/{Nav,Copier}.astro`, `src/styles/page.css`.

## Reste (phase 3 et captures)
- Agent captures : shoot complet (375/768/1440/1920), sloplint `--render` stage page, axe, clavier.
- Phase 3 : sweep, gates jugées, RAPPORT.md, revues.

## Pièges et hypothèses
- Pas d'outil Agent en session : la revue hero est une auto-notation (`self`).
- Pas de switcher de carte : /la-carte/ garde un bloc par catégorie avec ancres (le switcher cacherait 87 lignes, rien ne l'impose).
- Les `[data-reveal]` restent à `opacity: 0` tant qu'ils n'ont pas croisé l'écran : une capture pleine page sans défilement les montre vides ; défiler d'abord.
- Les tables en `display: grid/block` sous 40rem peuvent perdre leur sémantique de table (à vérifier à l'axe).
- Faux positifs sloplint : FAIL 34 (règle dans `base.css`), WARN 49 (nowrap dans `.btn`), WARN F15 (trois écarts de colonnes voulus).
- Horaires toujours à confirmer (trois sources divergent). Le jour courant est calculé à l'exécution : aucune date en dur.
