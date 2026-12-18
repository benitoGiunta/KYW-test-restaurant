# ETAT · Le D'Arville · legacy · fin de la phase 2 (construction-2)

## Fait
- Phase 1 (9ae38074) : thème Hedgerow, 9 pages statiques. Elle n'avait laissé ni DESIGN.md ni ETAT.md : DESIGN.md recréé (Picks, composants, comp, hero review, checklist).
- Phase 2 : nav banner bar sticky une ligne (73 px) + menu `<nav popover>` plein écran sous 60rem (Menu, Fermer, Échap, « Réserver une table ») ; huit états des boutons (hover sous `(hover: hover)`, focus-visible, active, disabled) ; liens de texte à un seul signal (soulignement) ; switcher des menus au clavier (flèches, Home, End, tabindex itinérant), sans script les trois panneaux s'empilent ; hero en `svh` ; cibles 44 px en `(pointer: coarse)` ; safe-area ; surfaces thémées ; reduced motion global.
- Motion : **still** (thème Hedgerow). Aucun reveal, aucune entrée : décision écrite dans DESIGN.md (`waive`).
- Réservation : lien Zenchef conservé (c'est la réservation), aucun formulaire.
- Mesures Playwright : pas de débordement horizontal sur 9 pages x 5 largeurs (1440, 1024, 768, 375, 320) ; barre 73 px ; menu mobile ouvre/ferme ; sloplint hero 0 FAIL 0 REFLEX.
- Build : `pnpm build:site sites/le-darville-legacy` passe ; pied KYW et noindex sur les 9 pages.

## Reste (agent captures puis phase 3)
- Shoot complet non fait (rôle de l'agent captures). Vérifier visuellement : menu mobile ouvert (375), onglets (flèches), bande crème « Barabas », page 404.
- Phase 3 : gates jugées (6b, 8, 9, 23, 29, 44, 54, 58, 63, 66, 69, 77-85), RAPPORT.md, entrée du journal `.hallmark/log.json` (absente de la phase 1 : à vérifier), sloplint complet.
- NOTE sloplint 58 : 85 mots sur un écran (section Barabas) ; à alléger si la revue le demande.
- Heures exactes des services : slot `.fill` conservé (placeholder déclaré).

## Pièges
- Revue hero faite en `self` (pas d'outil Agent en session).
- Poste partagé : un agent frère a lancé `git pull --rebase --autostash` pendant mon travail ; le dossier du site a disparu le temps du rebase (mes modifications étaient dans l'autostash, revenues à la fin). Commiter tôt.
- `.btn { display: inline-flex }` écrase un `display: none` de même spécificité défini avant : préfixer `.bar .menu-book`.
