# ETAT · brasserie-126 legacy · phase 3 sur 3 (terminée) (18/12/2026)
## Fait (phase 1 + phase 2)
Phase 1 : AUDIT, DESIGN, comp, pages index/privacy/404, composants. Phase 2 : nav slab sticky 64 px + menu Popover sous 60rem (aria-expanded, fermeture au clic et au passage bureau, section courante en aria-current) ; ancres de nav préfixées par la base hors accueil (privacy, 404) ; boutons en huit états (primaire rempli Hero et Horaires, nav et menu en contour, :active, :disabled, focus-visible instantané, hover sous `(hover: hover)`) ; un reveal (settle du hero 0,6 à 1, calm, départ visible) ; signature vivante : jour courant dans le planning (heure de Bruxelles, « Aujourd'hui ») et ligne « C'est le moment : la cuisine est en non-stop » affichée du mardi au samedi entre 14 h 30 et 18 h 00 ; mobile 320 à 1920 sans débordement ; reduced-motion (1e-05s mesuré) ; sans script : tout visible ; safe-area ; hero en dvh. Build OK (dist/brasserie-126/legacy/). sloplint hero : 0 FAIL, 3 WARN 49 (faux positifs : `.btn span` est en nowrap), 1 WAIVED 81 (slot terrasse vide).
Hero review : `self` (pas d'outil Agent en session d'agent) : ship ; cadrage 1440 et 375 relus, titre et CTA lisibles, rien à corriger. Stamp : hero-review: ship · 0 findings · 0 resolved (self). Comp : c1 reproduit (Masse, Intervalle, Entrée) ; capture côte à côte non refaite (les captures complètes viennent de l'agent captures).
## Reste (phase 3)
Sweep gates § 5, revues, ligne Sweep du DESIGN.md. Photo hero 851 px : à remplacer. Contrôle visuel 768 et 1920 par l'agent captures.
## Décisions et hypothèses
- Pas de formulaire ni de switcher : l'original réservait par téléphone (`tel:`, conservé), aucune carte fournie ; points 20, 21, 23, 24 cochés « sans objet » avec raison.
- Hypothèse : la phrase « C'est le moment » ne s'affiche que du mardi au samedi (le dimanche, la maison ferme à 14 h 30 d'après les horaires) ; à confirmer avec le client.
- Nav : forme « slab » choisie car les 3 derniers logs étaient edge-aligned, masthead, floating pill.
- Transitions de couleur (120 à 220 ms) conservées sur les boutons : le thème Midnight dit « hover steps a surface one lightness up ».
## Pièges
Le skip link, au focus, recouvre le logo de la nav (voulu, éphémère). Les liens inline font 22 à 26 px au pointeur fin, 44 px en `pointer: coarse`. ALERTE du dossier inchangée : faillite de la SRL GODELFRAY (06/03/2026), activité à confirmer avant diffusion. Serveur de dev arrêté (PID 11104).

## Phase 3 (18/12/2026)
Fait : QA corrigée (script nav sur pages secondaires, cible Facebook, og:*, waive 77), sloplint 0 FAIL 0 REFLEX, build et index OK, RAPPORT.md écrit. Reste : DESIGN.md case Sweep et entrée `$LOG` non renseignées (log hallmark non écrit en test), finish review sous-agent non faite. Serveurs arrêtés.
