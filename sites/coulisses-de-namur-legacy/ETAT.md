# ETAT · coulisses-de-namur · legacy · construction-3 (2026-11-30)

## Phase 3 (QA, 2026-11-30)
- Sloplint --render 7 URL : 0 FAIL, 0 REFLEX ouvert (16 waived), build OK, index régénéré. Légendes photo corrigées, favicon ajouté (404 console), RAPPORT.md écrit. `--kept` non lancé (before.json absent). Serveur arrêté (PID 16904).
- Reste : photos, carte des boissons, prix des formules, polices ttf vers woff2.

## Fait (phase 2)
- Hero : sloplint `--render --stage hero` clean (0 FAIL, 0 REFLEX, 0 WARN) à 1280, 1440, 1920, 375. Revue hero faite en auto-notation `self` (pas d'outil Agent) : 3 findings (44c, 44a, 79) tous résolus par un titre à 6,5 rem au maximum, un comptoir plus grand, paddings 3xl / 2xl.
- Nav : masthead sticky (73 px), trois liens / marque / trois liens / Réserver ; sous 78rem menu en `popover` (bouton Menu, Échap, focus rendu au bouton, `aria-expanded` posé par script, fond voilé sous la nav) ; bouton réduit à l'icône sous 26rem (320 px sans débordement). Skip link, `scroll-padding-top` selon `--nav-h`.
- Boutons : paire pill rose / cerclée, 44 à 48 px, hover sous `(hover: hover)`, active, focus-visible, disabled (trois canaux, sans usage).
- Carte : index d'ancres collant sous la nav (60rem et plus) avec rubrique en cours (`aria-current`, IntersectionObserver), entêtes de rubrique collantes (`align-self: start` corrigé : elles ne collaient pas en phase 1).
- Motion (calme) : comptoir qui se dresse au chargement (filet en scaleX, heures posées), pastille « Ouvert aujourd'hui » qui veille, un seul reveal (`.js [data-reveal]`), jour courant dans Horaires. Reduced motion : tout éteint (mesuré : 0 animation, opacité 1) ; sans JS : opacité 1.
- Mobile : aucun débordement horizontal (320, 375, 820, 1280 sur 8 pages), liens isolés à 44 px sous `(pointer: coarse)`, boutons du hero pleine largeur à 375.
- Build OK (`dist/coulisses-de-namur/legacy/`), noindex, KywFooter et popover présents sur les 7 routes ; 0 tiret cadratin ; aucun `transition: all`, `vh`, `100vw`.

## Reste (phase 3 et captures)
- Shoot complet par l'agent captures (non fait ici). Vérifier à l'œil : comptoir à 1280 (heures sur deux lignes), deux pills roses côte à côte (Réserver nav + « Réserver une table » hero, même recette et destination).
- Sloplint `--before` et tier render complet sur les autres pages (seul le hero a été rendu).
- Logo calligraphique `photos/logo5-01.png` non essayé (rouge sur fond sombre) ; visuels Noël (`noel/`) non intégrés ; carte des boissons et prix des formules toujours en `.fill`.
- Passe de sweep Hallmark (phase 3) et RAPPORT.md.

## Décisions et pièges
- Comps : `skipped (no key)`, trois questions de reproduction écrites dans comp.md.
- Seuil du menu à 78rem (pas 60rem) : trois liens de chaque côté d'une marque centrée ne tiennent pas plus bas.
- « Ouvert aujourd'hui » est calculé sur le jour de la semaine (heure de Bruxelles) seulement ; les jours fériés (soir seulement) ne sont pas connus : hypothèse acceptée, à vérifier.
- Sloplint FAIL 50 sur un mot `{resto.adresse.ligne}` dans un h2 : la longueur d'une expression de gabarit est comptée comme un mot ; passer par une variable courte.
- Dépôt partagé : un rebase d'un agent frère a vidé `src/` quelques secondes pendant la session ; les fichiers sont revenus (autostash). Commiter tôt.
- Serveur de dev arrêté en fin de passe (PID noté 10487).

## Publication (agent publication, test-3)
- Build de contrôle OK ; noindex, pied KYW et mention « Maquette KYW » présents sur toutes les pages ; `pnpm index` relancé.
- Aucun F0/F1 restant dans REVUE-2 : variante prête pour la mise en ligne par la session de correction (non faite ici : publication = `scripts/publier.sh`, pas dans ce rôle).
- Reste : F2/F3 de REVUE-2 (portfolio et awwwards), rien pour legacy.
