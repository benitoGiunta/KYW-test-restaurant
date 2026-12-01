# ETAT · O-Poké · variante legacy · phase 2 (construction-2), 01/12/2026

## Fait (phase 2)
- Nav : popover sous 60rem (burger 48px, `aria-expanded` suivi, Échap, fermeture sur lien), CTA « Commander » dans la barre, repli sans Popover ; desktop inchangé (slab 72px).
- Boutons huit états (`:active`, `:disabled`, focus instantané), hovers sous `(hover: hover)`, cibles 44px sous `(pointer: coarse)`.
- Horaires : jour courant (heure de Namur) marqué par script (« Aujourd’hui », `aria-current="date"`).
- Signature d'état : tuile d'index qui s'éclaircit au survol ; arrivée par l'index = titre de section souligné pêche (`:target`). Défilement doux sous `no-preference`, reduced-motion couvert par base.css.
- /review : tuile « 5 étoiles sur 276 avis » en carte chaude + 2 avis en trois colonnes (REFLEX 77 levé) ; pied avec 120px de respiration (REFLEX 59 levé) ; sauces : dernière tuile pleine largeur (orphelin F20).
- Bugs de phase 1 corrigés : (1) le bandeau n'était jamais rendu (prop `slot` de Photo lue par Astro comme nom de slot : renommée `emplacement`) ; (2) au téléphone la photo des piments (position static) couvrait la fenêtre ; (3) « Commanderen ligne » (espace perdu).
- Hero review : auto-notation `self` (pas d'outil Agent) : `hero-review: ship (self) · 2 findings · 2 resolved` (bandeau rendu, piments mobile). Comp : écart restant = la comp n'avait pas de bandeau sous le fold, ici il entre dans le premier écran à 1280x800 (waive 44c gardé).
- sloplint hero : 0 FAIL ; index et /review : 0 FAIL, 0 REFLEX ; reste WARN F19 (4 graisses, 400 vient du paquet KYW/pied), WARN 77 sur /review (4 sections, page courte). Build passe, 5 pages. Tests Playwright ciblés (375 : 0 débordement sur 4 pages, menu ouvre/ferme, burger 48x48 ; desktop : focus, hover, :target).
- Reveal : non fait volontairement (Squeeze § Motion : pas de reveal), waive 22 noté dans DESIGN.md.

## Reste (phase 3 et agent captures)
- Shoot complet desktop/mobile et lecture des planches ; jury ; vérifier fold 1280x800 (hero finit à 600px, bandeau entre dans l'écran).
- Entrée `log` finale du journal (sections, shape) ; `pnpm index`, commit des dist et push selon le workflow (non faits ici).
- Photos : remplacer le bandeau générique et le placeholder piments dès que le client fournit les siennes.
- Contenu à faire confirmer : téléphone, avis, note 276 avis (inchangé).

## Pièges
- Le premier chargement de `astro dev` recharge la page (Vite) : attendre 1,5 s avant `evaluate`.
- Dépôt partagé : d'autres sites (awwwards) modifient `dist/` et `data/` ; ne committer que `sites/o-poke-legacy/**` et `dist/o-poke/legacy/`.
- Un `.hallmark/shots/p2-*.png` (captures ciblées de phase 2) est gitignoré.

## Phase 3 (QA, 01/12)
- Sloplint 0 FAIL / 0 REFLEX, build 5 pages OK, RAPPORT.md écrit. Seul écart : contraste de la note du pied KYW sur 404 (paquet partagé, non modifié). Entrée log hallmark finale laissée au workflow.

## Revue 1 (relecteur-site, 01/12)
- REVUE-1.md écrit : A_CORRIGER, 0 F0, 0 F1, 3 F2 (€ orphelin mobile, double contentinfo, JSON-LD/OG absents), 7 F3. Mesures maison (QA-revue1 absent, shoot en échec) ; serveur 4821 arrêté (PID 792).

## Révision 1 (reviseur-site, 01/12)
- F2-1, F2-2, F2-3 corrigés et vérifiés ; bonus F3-1, F3-2, F3-3, F3-4. Voir REVISION-1.md. Build 5 pages OK, `pnpm index` fait. Non traités : F3-5, F3-6, F3-7.
