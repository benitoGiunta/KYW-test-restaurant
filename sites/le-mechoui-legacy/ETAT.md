# ETAT · Le Méchoui legacy · fin de la phase 2 (construction-2)

**Fait (phase 1)** : audit, deal/draw/scaffold (thème Ink), comps, DESIGN.md, 5 pages, données, switcher.

**Fait (phase 2)** : nav edge-aligned avec menu Popover sous 60rem (testé à 375 : ouverture, Escape) ; bouton « Commander » de nav en contour, un seul primaire rempli (hero) ; états des boutons (hover gardé par `(hover: hover)`, active, focus-visible, disabled) ; switcher : fondu de panneau, clic sur un prix du comptoir qui ouvre la catégorie et défile, ligne du comptoir `aria-current` ; hero resserré (REFLEX 79 résolu), neutres teintés (REFLEX 22 résolu) ; responsive 375 (aucun débordement : 375/375) ; reduced motion ; cibles tactiles 44 px (coarse) ; sans JS les 7 panneaux sont visibles. Build `pnpm build:site sites/le-mechoui-legacy` OK, 4 pages vérifiées (noindex, pied KYW, bouton de menu). Hero review en auto-notation (pas d'outil Agent). sloplint --render --url : 0 REFLEX, FAIL 34 faux positif, WARN F4 écartée par `dismissed`.

**Décisions** : Ink interdit le reveal et le scroll : aucun reveal ni chorégraphie, seuls les états bougent ; libellé de nav « La carte » (le bouton mobile s'appelle « Menu ») ; pas de formulaire (l'original n'en avait pas, la commande reste le lien Takeaway.com) ; pas de disclosure d'horaires (horaires inconnus, slot `.fill`).

**Reste (phase 3 et captures)** : shoot complet par l'agent captures ; sweep des gates jugées ; RAPPORT.md ; confirmer fixe 081 73 96 06, horaires, e-mail, avis 5/5 sur 752 ; photo du restaurant à remplacer (stand-in tajines, placeholder).

**Pièges** : sloplint exige `waive <gate> · <quoi> · <pourquoi>` (trois parties) et refuse `answered` sur un REFLEX ; q.sh et le hook refusent `curl -o` et `cat` des fichiers longs ; le script de test est dans le scratchpad (`mechoui-p2-test.mjs`) ; serveur de dev arrêté en fin de phase.
