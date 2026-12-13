# ETAT · Bos Taurus legacy · construction-3 (phase 3 sur 3, terminée)

Phase 3 : QA faite (favicon, og:image, twitter:card, hover logo), build et pnpm index OK, RAPPORT.md écrit. Reste : publication par la session de correction. Sloplint complet et finish review non relancés.


## Fait (phases 1 et 2)
- Phase 1 : voir DESIGN.md (Picks, Approche, Thème, Composants), `src/data/site.ts`, one-page + 404, polices et photos locales.
- Phase 2 :
  - Boutons : huit états (`:active` 1 px, `:disabled`, focus décalé), `transition` listée, 48 px (nav 44), `@media (hover: hover)`.
  - Nav pilule 60 px : sous 60rem bouton Menu + `<nav popover id="menu">` (se ferme au clic sur un lien, lien « Appeler » en plus), `Réserver` toujours visible. Skip link premier arrêt de tabulation.
  - Reveal unique calme (opacité + 14 px, 520 ms), `.js` seulement, état final sous mouvement réduit et à l'impression ; signature : filet rose tiré sous le prix au kilo.
  - Horaires : jour courant (`is-today`, étiquette « Aujourd'hui ») et ligne d'état (« Ouvert, jusqu'à 22 h 00 », « Fermé aujourd'hui, réouverture mardi dès 18 h 00 ») calculées depuis les horaires, fuseau Europe/Bruxelles ; sans script la liste reste complète.
  - Corrections de rendu : puits du kilo qui débordait de 33 px à 375 (FAIL 34, grille `minmax(0,1fr)` + chiffre en 12vw), texte du hero recentré verticalement (REFLEX 44c), marge haute mobile du hero.
  - Finitions : safe-area dans `--gutter`, `accent-color`, `.lien` 44 px en `pointer: coarse`, impression.
- Mesures : `scrollWidth` = `clientWidth` à 320, 360, 390, 768, 1024, 1440 ; sloplint hero 0 FAIL 0 REFLEX (WARN 23 conservé, signature Spore) ; build OK ; noindex, mention KYW, 0 tiret dans `dist/bos-taurus/legacy/{index,404}.html`.

## Reste (phase 3)
- Sweep jury et captures complètes (agent « captures ») ; contrastes mesurés ; `RAPPORT.md` ; crédits photo ; `pnpm index` et publication par la session de correction.
- Comps c1/c2 jamais construits (stamp : `comp: none built`).
- `cote-frites` toujours inutilisée ; la barre de réservation fixe mobile n'a pas été faite (la pilule porte déjà `Réserver`).

## Décisions et pièges
- Pas de formulaire : la réservation est le lien Zenchef de l'original, conservé. Pas de switcher (une seule carte), ni vidéo, ni tooltip, ni boucle.
- Hero review faite en auto-notation (`self`) : pas d'outil Agent dans cette session.
- Un 404 de ressource apparaît une fois en console à 320 px en dev (probablement favicon du serveur de dev), non reproduit en build ; à contrôler par l'agent captures.
- Serveur de dev arrêté (PID 9429 et son fils). Aucune publication. `gabarits/` et `agents/` non touchés.
