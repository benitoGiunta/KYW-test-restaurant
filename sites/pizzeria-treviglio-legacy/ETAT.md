# ETAT pizzeria-treviglio · legacy · phase 3/3 terminée (17/12/2026)

## Phase 3 (fait)
Sweep sloplint (0 FAIL réel, 0 REFLEX), QA lue, correction about mobile (`page.css:146`), rebuild, grep pied/noindex/mention sur 5 pages, `pnpm index`, log enrichi, DESIGN.md et RAPPORT.md écrits. Non publié (non demandé). Serveur de dev tué.

---

## Fait (phase 1, inchangé)
Audit, Vellum oxblood, 2 comps (c1), `DESIGN.md`, 5 pages statiques, contenu réel (carte 68 plats, horaires, 2 téléphones, 3 avis du site), journal `.hallmark/log.json`.

## Fait (phase 2)
- Nav : masthead au-dessus de 60rem ; en dessous, bouton « Menu » + `<nav popover>` plein cadre (focus sur « Fermer », Échap, `aria-expanded`), repli sans popover. « Commander » et la barre de réservation en contour : un seul primaire plein par écran.
- Carte : barre de chapitres collante (`.jumpbar`) avec chapitre courant (`aria-current`), scroll horizontal au téléphone.
- Horaires : jour courant marqué par script (filet or, « Aujourd’hui »), fuseau Europe/Brussels.
- Formulaire `/contact/` : `novalidate`, validation blur puis input, aides `1lh`, `aria-invalid`/`aria-describedby`, résumé `role="status"`, message « Rien n’a été envoyé : ce formulaire n’est pas encore relié. », placeholders = formats. Testé en navigateur (envoi vide : 6 champs, focus sur le premier ; email faux ; envoi valide).
- Motion : caractère still (Vellum) ; aucun reveal ni parallax ; transitions limitées à opacity, transform, background-color, color. Reduced motion : durées à 0,01 ms (`base.css`).
- Mobile et finitions : états `:active`/`:disabled`, autofill thémé, `hover: hover` et `pointer: coarse`, safe-area (`viewport-fit=cover`), `theme-color`, feuille d'impression, jetons `--color-scrim`/`--color-print-*`, couleur d'erreur éclaircie.
- Hero review : auto-notation `self` (pas d'outil Agent) : ship, aucun finding bloquant ; comp : trois questions répondues (`comp.md` § Phase 2), reproduite à 1280x800.
- Mesures : aucun débordement horizontal à 320, 375, 1280, 1920 (4 pages) ; menu testé à 320 et 375 (ouverture, focus, Échap) ; 0 erreur JS.
- Build OK (`dist/pizzeria-treviglio/legacy/`, 5 pages), noindex, pied KYW et mention Maquette KYW présents sur les 5 pages. Sloplint statique : 1 FAIL (34, faux positif connu : `@import`), 2 WARN (labels longs, `.btn` est en `nowrap` dans le CSS).

## Reste (phase 3 et captures)
- Agent captures : shoot complet 375/1280/1920, contraste de l'or sur lie-de-vin, filtre sépia des photos, axe, clavier (tab dans le panneau de menu, retour du focus sur « Menu »).
- Phase 3 : sweep, RAPPORT.md, ligne Sweep du Picks, `pnpm index`, publication (non demandée ici).
- À regarder : à 320 px le bouton « Menu » passe sous la marque (flex-wrap) ; hero 1280 : 197 px de vide waivé (79).

## Pièges et hypothèses
- Le popover `nav` sert aussi de barre desktop : neutralisé par `.mast__nav[popover], …:not(:popover-open) { position: static; display: flex }` puis rétabli sous 60rem.
- `sloplint --render --stage hero` écrit ses captures dans `sites/<site>/.hallmark/shots/`, pas dans `$ROOT/.hallmark/`.
- Hypothèse : « Commander » garde son `tel:` d'origine (wiring) ; la page ne propose pas de lien Waze ni de coordonnées GPS confirmées (cf. phase 1).
- Serveur de dev lancé en phase 2 (PID 10201 puis enfants) arrêté ; aucun processus astro restant.
