# ETAT · bord-o-wepion · variante legacy · phase 2 terminée (17/12/2026)

## Fait (phase 1 + 2)
Phase 1 : audit, deal Solstice, comps, DESIGN.md, 5 pages, build.
Phase 2 : nav mobile en popover (`<nav popover>` dans la pastille, bouton Menu/Fermer synchronisé, Escape et clic extérieur natifs, repli crossfade), boutons à huit états et `(hover: hover)`, focus or clair sur les bandes brunes, cibles 44 px (nav, pied, liens en `pointer: coarse`), jour courant des horaires (script, Europe/Brussels, phrase « Aujourd’hui, … » dans `[data-now]`), un seul reveal (six rangées de l’accueil, visible sans script et en reduced motion), scroll doux hors reduced motion, hero review (self), reproduction de la comp (comp.md), plaque alignée sur le conteneur à 1920, build OK (`dist/bord-o-wepion/legacy/`), noindex + KywFooter + mention vérifiés sur les 5 routes. Aucun débordement horizontal à 1280, 375, 320 sur 4 routes ; zéro erreur console.

## Reste (phase 3)
sloplint --render sur toutes les pages (FAIL 34 et 50 statiques tenus par duplication dans page.css, à confirmer), finish review, shoot complet par l'agent captures, RAPPORT.md, leçons.

## Décisions et hypothèses
- Pas de formulaire : l’original renvoie vers aurorarestaurant.pro (primaire) et seat-flex (alternatif, à confirmer) ; ces liens sont la réservation.
- Pas de signature animée ni de pattern de scroll (posture restrained, hero = LCP) ; écart assumé, noté dans DESIGN.md.
- Hero review faite en auto-notation (`self`) : pas d’outil Agent en session d’agent.
- Reste de phase 1 inchangé : boissons à relire (deux groupes ambigus), texte de Semih à vérifier, photos 24 et 25 non utilisées.

## Pièges
- Serveur de dev arrêté en fin de phase ; en relancer un si besoin (`KYW_BASE=/bord-o-wepion/legacy/ pnpm exec astro dev --root sites/bord-o-wepion-legacy --port 4321`).
- Seule cible sous 44 px : « Réalisé par » du paquet KywFooter (24 px), non modifiable.
- Lien « Réserver » de la nav va vers `/reservation/` ; les boutons de page vont vers le service externe.
- `.hallmark/shots/` et `comp-vs-build-1280x800.png` sont locaux (gitignorés).
