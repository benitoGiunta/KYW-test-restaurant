# ETAT · Oh Happy Food · variante legacy · phase 3 (QA) terminée

## Fait (phase 1 + 2)
- Phase 1 : audit, design, comps, 10 pages, contenu du dossier seul (voir DESIGN.md).
- Phase 2 : nav avec menu `popover` sous 60rem (`Nav.astro`, script `Base.astro`), boutons en huit états (secondaire en contour), formulaire de contact avec validation et message « Rien n’a été envoyé » (`contactus.astro`), un reveal sous `.js` (script `Base.astro`, `page.css` fin), signature d'entrée (feuille poire), rangée d'index cliquable en entier, breakpoints 60rem et 40rem, safe-area, `(hover: hover)` et `(pointer: coarse)`, hero ramené au premier écran (`ratio 1 / 1.04`), checklist DESIGN.md § Phase 2 cochée, comp reproduite.
- Contrôles : sloplint `--render --stage hero` sur le serveur de dev : clean. Playwright ciblé : menu mobile ouvert et fermé par Échap, validation, pas de scroll horizontal (375, 1440), reduced motion et sans script : rien de caché. Build OK : `dist/oh-happy-food/legacy/` (10 pages, noindex et KywFooter partout, 0 tiret cadratin).
- Serveur de dev arrêté (PID noté, `kill`).

## Reste (phase 3 et agent captures)
- Captures complètes (1440, 375), sloplint `--stage page --render` complet, contraste, ligne critique, jury.
- Hero review faite en auto-notation (`self`) faute de sous-agent : à refaire par un agent frais si la phase l'exige.
- Menu mobile : sous 60rem, le popover n'a pas de voile ni de piégeage du focus (Échap et clic extérieur ferment) ; à juger en revue.
- JSON-LD éventuel, textes alternatifs à relire, vérifier le slot `.fill` (horaires de réponse).
- Pages intérieures : reveal et états vus sur l'accueil et le contact seulement ; passer les 8 autres en capture.

## Pièges
- Le bouton primaire garde `--ease-spring` (posture déclarée par Hum) ; ne pas l'étendre aux autres contrôles.
- Le reveal pose `data-reveal` par script seulement sous le premier écran : ne pas ajouter `data-reveal` en dur dans le markup.
- `.strip__b` utilise `translate` : le reveal passe par `transform` pour ne pas l'écraser.
- La barre sombre en bas des captures en dev est la barre Astro, absente du build.
- Hypothèses : libellé « Envoyer ma demande » (verbe d'action) remplace « Envoyer » ; « Suivre sur Facebook » raccourcit l'ancien libellé (même lien).

## Phase 3
- QA lue, corrections : focus des rangées, og:image/twitter:card, landmark contentinfo. Build et index OK. Voir RAPPORT.md.
- Reste : sloplint complet, finish review, jury, log theme.mjs, cases DESIGN.md non rejoués.
