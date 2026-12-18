# ETAT · les-grignoux · legacy · construction-3 (phase 3, QA)

## Fait
- Corrections QA (contraste .today, aria-label brand, twitter:card, cibles tactiles), build et index OK, RAPPORT.md écrit.

## Reste
- Sweep sloplint final, finish review, DESIGN.md 72 cases, ligne $LOG, OG image, contraste kyw-footer (paquet partagé).

# ETAT · les-grignoux · variante legacy · construction-2 (phase 2 sur 3)

## Fait (phase 2)
- Nav : popover sous 60rem (bouton Menu, Fermer, Échap, fondu `@starting-style`), `aria-expanded` synchronisé, lien courant ; testé en navigateur (ouverture, Échap).
- Boutons : huit états, un seul primaire rempli (Itinéraire passé en secondaire), filet vermillon en `scaleX` au survol, hover sous `(hover: hover)`, 44 px tactile sous `(pointer: coarse)`.
- Motion calme (aucun reveal) : fondu entre pages en CSS (`@view-transition`), reduced motion respecté. Jour courant dans le tableau d'horaires (script additif).
- Mobile : masthead 78 px, tableau d'horaires restacké sous 40rem, scrollWidth = 375 sur les 4 pages.
- Hero : titre agrandi (8,2 vw, colonne 8/5, plus de `max-width: 9ch` qui coupait « Sauvenièr/e »), hero recentré (REFLEX 44a résolu). sloplint rendu stage hero : 0 FAIL, 0 WARN, 0 REFLEX. Base.astro porte `overflow-x: clip` (FAIL 34 résolu), waiver 62 retiré (non levable).
- Comp : capture c1 1280x800 côte à côte (`.shots/lg-legacy2/comp-vs-build.png`). Masse : titre ~85 % de la comp, placé plus haut (la comp le posait bas, sans nav). Intervalle : le build est plus dense (nav, lead, boutons, index de quatre lignes). Entrée : l'œil atterrit sur le titre dans les deux. Plus grand écart : l'index à quatre lignes avec descriptions, plus lourd que les trois lignes de la comp ; gardé, car la comp sous-estimait la longueur du texte (prix du client).
- Build OK (`dist/les-grignoux/legacy/`, 5 pages : noindex, 1 `kyw-signature`, mention KYW, 0 tiret long) ; `pnpm index` relancé.

## Reste (phase 3 et captures)
- Shoot complet par l'agent captures ; sloplint stage final et audit ; RAPPORT.md ; OG image absente ; contraste du texte sur bande brune à mesurer ; focus clavier à vérifier par capture.
- Ligne `$LOG` (.hallmark/log.json) : nav « masthead + popover sous 60rem », à compléter en phase 3.
- Hero-review : pas d'outil Agent en session d'agent, donc auto-notation (`self`), `review-hero.md` non ouvert ; deux findings propres (titre coupé, hero bas) résolus.

## Pièges
- Dev server : lancer par `nohup pnpm exec astro dev` crée un enfant node, tuer le PID du pnpm ET de l'enfant. Le serveur de cette passe est arrêté.
- Format du waiver : `/* Hallmark · waive <gate> · raison · conséquence */` (trois champs), sinon « malformed ».
- sloplint F4 compte tout `background: var(--color-…)` sur un sélecteur `btn` : un pseudo-élément de soulignement doit utiliser `border-top`.
- Le bandeau sombre en bas des captures dev est la barre de l'outil de dev Astro, pas le site.
