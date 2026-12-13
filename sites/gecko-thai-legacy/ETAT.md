# ETAT · gecko-thai-legacy · fin de la phase 2 (construction-2)

## Fait (phases 1 et 2)
- Phase 1 : audit, deal/draw, comp, DESIGN.md, 9 pages, contenu du dossier.
- Phase 2 : nav slab sticky (`.bar`, cellule « Commander » pleine à droite) ; sous 60rem bouton « Menu » et `<nav popover>` (Échap, clic sur lien, `aria-expanded`, libellé Fermer) ; boutons en huit états (hover sous `(hover: hover)`, focus, active, disabled en trois canaux) ; flèche de signature sur les cellules Namur/Grez-Doiceau (hero) ; jour courant des horaires par script (fuseau Europe/Brussels, `data-today`, « Aujourd’hui ») ; un reveal posé par script sur les blocs sous le pli (aucun masquage sans JS ni en reduced motion) ; défilement doux sous `no-preference` ; formulaire de contact avec validation blur puis input, messages en `aria-describedby`, `aria-invalid`, statut « Rien n’a été envoyé… » ; cibles 44 px ; hero : titre en haut, chapeau et bouton au pied de la photo (REFLEX 44c/79 levés).
- Hero review : sloplint `--stage hero` 0 FAIL 0 REFLEX (3 WARN : logos de pied lazy, libellés longs déjà `nowrap` en CSS). Revue `self` (pas d'outil Agent). Comp : réponses dans comp.md.
- Tests navigateur (Playwright, 6 pages x 375/768/1024/1440) : 0 débordement, 0 erreur JS, menu mobile OK, formulaire OK, reveal OK.
- Build `pnpm build:site` OK. Checklist DESIGN.md mise à jour (points 2, 6, 7, 17 à 24, 29, 30, 48, 49, 56, 58, 63, 72).

## Reste (phase 3)
- QA captures (agent « captures ») 375 / 768 / 1440, sweep/jury, RAPPORT.md, entrée de `.hallmark/log.json` (nav : slab, hero : Index).
- Vérifier visuellement : reveal sur shoot pleine page (blocs sous le pli masqués tant que non défilés ; `beforeprint` les révèle), menu mobile à 375, galerie et cartes à 375.
- Photos de salle ou façade absentes chez le client (aucun placeholder).

## Pièges
- Le reveal est posé par script : une capture pleine page sans défilement montrera des blocs invisibles ; défiler avant de capturer.
- Le jour courant dépend de la date de consultation : une capture du dimanche surligne « Dimanche ».
- Lien « Commander » de la nav pointe vers `#restaurants` (accueil) comme avant ; commande en ligne réelle dans les cellules de l'accueil.
- `.menu-btn` en casse de phrase (FAIL 67 sinon). Hero : `.hero-foot` n'existe que sur l'accueil ; les autres pages gardent le hero simple.

## Décisions et hypothèses
- Nav nommée « slab » (absente des 3 dernières entrées du journal : masthead, edge-aligned, banner).
- Pas de formulaire de réservation : l'original renvoie vers la commande en ligne / téléphone, conservés.
- Pas de switcher de carte ni de disclosure d'horaires : cartes séparées par établissement, horaires toujours dépliés.
