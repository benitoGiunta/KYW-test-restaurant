**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 4 routes conservées (`/`, `/menu/`, `/about/`, `/contact/`) + 404
- **Before** · Floor 226 FAIL · Reflex 46 · verre blanc sur photo floutée, rouge unique, capitales espacées ; la carte avec prix, les horaires et la devise restent
- **Keeps** · 4 routes, `tel:` fixe et mobile, `mailto:`, Facebook, Instagram, Google Maps, politique de confidentialité et mentions légales (liens vers le site d'origine, textes non repris), les 68 plats et leurs prix, les 6 champs et le consentement du formulaire, le texte de À propos, la devise, le logo
- **Files** · create : `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/**`, `public/photos/**` · edit : aucun fichier hors de ce dossier · delete : none
- **Shape** · Index-First (accueil, carte) avec Letter (à propos) · genre editorial · job: book, action dans le hero et dans la barre de réservation collante
- **Theme** · Vellum, dealt 1/3, seed `restaurant-namur-italian-pizzeria-7223·6033fde7·2026-12-17·r0`, colourway **oxblood, reversed** (fond lie-de-vin, encre parchemin, pigment or). Matière : l'original est rouge sur crème, avec des serifs gras ; Vellum garde le serif de caractère (gothique allégé), la chaleur du rouge en fond (jamais en pigment, règle du thème) et une seule pointe d'or. Écartés : Ink (grotesque noir et vert-bleu, froid pour une table familiale), Atelier (calcaire et ardoise, trop galerie).
- **Chrome** · nav : masthead aligné à l'arête (marque, quatre liens, « Commander » en tel) sous un double filet ; échange nommé : le tirage proposait une barre « search-led », sans objet pour 4 pages. Footer : mast (le nom en Grenze Gotisch géant, quatre colonnes, `data-credits`).
- **Hero** · Index (tiré au sort) : le titre à gauche sur cinq colonnes, l'index de la carte à droite sur six, chaque ligne un chapitre avec nombre de plats et « dès » prix. 7 colonnes de pages intérieures : titre + une phrase.
- **Signature** · la carte comme index sur le premier écran, numérotée en or.
- **Sections** · Hero (index) · Pâte et four (statement + tirage) · À la carte (6 plats en Rows) · Avis (3 en trois colonnes) · Venez nous voir (horaires Schedule, adresse, réservation, tirage) · Pied. Barre de réservation collante en bas de `main`.
- **Material** · real : carte, prix, horaires, adresse, deux téléphones, avis du site, histoire du site · pictures : 8 photographies du client (300 px, agrandies à 720 px, tirages à 440 px), logo · absent : histoire datée, nom du chef, desserts et boissons, nombre d'avis, note Google
- **Comp** · 2 construites sans clé, c1 retenue (`comp.md`)
- **Sweep** · phase 3 : sloplint 0 FAIL réel (1 faux positif gate 34 : `@import`), 0 REFLEX ouvert (44c, 59, 77, 79 waivés), render tourné sur 4 routes ; finish review `self` (pas d'outil Agent) ; QA : une correction (about mobile)

## Approche conservée

- **Macrostructure** : 13 Index-First, empreinte `court en tête de page | liste de rangées | filets doubles puis simples | les liens sont les boutons | un tirage par section | aucun reveal`. La carte de 68 plats et le visiteur qui feuillette (comme l'original, onglets) la justifient ; à propos passe en Letter (colonne de titres, texte long).
- **Posture** : mêmes routes ; hero Index (la carte ouvre) ; calme, sans scroll story ; la réservation reste dans la nav (Commander), le hero et une barre collante.
- **Dérogations** : avertissement « sans JavaScript » retiré (le site statique s'affiche entièrement) ; bandeau cookies retiré (aucun traceur sur la maquette) ; vidéo « Signature Treviglio » non reprise (fichier absent du dossier) ; galerie de 8 images ramenée à 5 tirages (limite d'un tiers de photos, 83) ; carte Leaflet remplacée par le lien Itinéraire ; lien Waze non repris (pas d'adresse du lien dans le HTML sauvegardé) ; envoi du formulaire : `data-endpoint=""` (70).
- **Test miroir** : une autre pizzeria du lot aurait un hero photo plein cadre et un bouton « Réserver ». Ici le premier écran est un index typographique de la carte sur fond lie-de-vin, choisi parce que les photos du client (300 px) interdisent le plein cadre ; la combinaison ne se retrouve pas ailleurs.

## Tokens (lus dans `src/styles/tokens.css`)

Ground `--color-paper` oklch(27% 0.09 20), bandes `--color-paper-2` 23 % et `--color-paper-3` 19 %, encre `--color-ink` oklch(94% 0.02 80), muted 76 %, filet `--color-rule` 44 %, pigment `--color-accent` or oklch(84% 0.11 85) (primaire, chiffres d'index, focus). Polices : Grenze Gotisch 600 (h1, h2, marque, ≥ 30 px), Grenze 400 (statement, sous-titres italiens), Hanken Grotesk 400/500/600 (tout ce qui se lit). Rayon 2 px, aucune ombre. Échelle d'espacement et de texte du scaffold ; conteneur 1440 px, gouttière 64, 24, 16 px.

## Composants

- **Carte** : Rows (titre en Hanken 600 à gauche, description en muted, prix à droite `tabular-nums`), sous un double filet, filets simples entre lignes, survol en `--color-accent-soft` ; nom et prix visibles à 375 px ; second nom italien en Grenze (« Insalate », « Antipasti ») ; pas de pastilles d'ingrédients (capitales espacées de l'original, doublon de la description). Index de chapitres en liens-boutons à plat.
- **Horaires** : Schedule en `<dl>` avec `<time>`, lundi en `--color-muted` jamais barré, dits une seule fois par page (Visit) et à la fin ; pas d'icône horloge ; jour courant : phase 2.
- **Pied** : mast, nom en gothique à l'échelle `--text-display`, adresse, deux téléphones, e-mail, pages, réseaux, mentions externes, `data-credits`, puis `KywFooter` ; jamais « Tous droits réservés » ni newsletter.
- **Photo** : `<figure>` avec `<div data-slot data-alt>`, `width`/`height`, `sizes`, lazy sauf hero (aucune photo dans le hero), légende = un fait tiré de `photos/index.json`, filtre chaud du thème.
- **Réservation** : barre collante en bas de `main` (texte + Réserver + Appeler) ; formulaire sur `/contact/` avec `data-endpoint=""`.

## Sur-utilisation (Hallmark)

- [x] 1. `hallmark audit` lancé · preuve : `AUDIT.md`, `.hallmark/before.txt` (226 FAIL, 46 REFLEX)
- [x] 2. Floor lu en entier · preuve : `.claude/skills/hallmark/SKILL.md`
- [x] 3. Redesign lu (§ Depth, § Before, § After) · preuve : `redesign.md`
- [x] 4. Macrostructure et posture nommées · preuve : § Approche conservée
- [x] 5. `deal` (3 thèmes) · `draw` · `scaffold` · preuve : `src/styles/tokens.css`, `base.css`, `.logs/legacy-deal.log`, `legacy-draw.log`
- [x] 6. Stamp en première ligne et waivers au format à trois champs · preuve : `src/styles/page.css:1`
- [x] 7. Comp avant build, 2 comps, choix écrit · preuve : `comp.md`, `.hallmark/comps/c1.html`, `c2.html`
- [x] 8. Aucune étiquette en capitales espacées, aucun eyebrow, aucun tiret cadratin · preuve : `grep` du dossier `src/` (0 occurrence), sloplint 0 FAIL
- [x] 9. Sloplint `--render` sur les 4 pages · preuve : `.logs/legacy-lint.log` (0 FAIL, REFLEX 44c/59/77/79 waivés)
- [x] 10. Données réelles uniquement ; avis repris mot pour mot, listés à vérifier · preuve : `src/data/site.ts`
- [x] 11. Les trois questions de reproduction (comp.md) · preuve : `comp.md` § Phase 2, `.hallmark/shots/p2-comp-vs.png`
- [x] 12. Revue du hero (auto-notation `self`, pas d'outil Agent en session d'agent) : `hero-review: self · ship · 0 finding bloquant`, preuve : `.hallmark/shots/p2-hero-planche.png`
- [x] 12b. QA navigateur (agent captures) et sweep · preuve : `QA-build.md`, `.logs/ptl-sloplint2.log`, `RAPPORT.md`

### Phase 2 : interactions, états, mouvement

- **Caractère de motion** : still (Vellum). Ne bougent que : le lavis des liens-boutons (`--dur-micro`), le primaire qui s'assombrit, le panneau du menu mobile (opacity et transform, `--dur-short`, `--ease-out`), le message d'aide qui apparaît. **Aucun reveal, aucun parallax, aucune boucle** : le thème l'interdit, la page se lit entière sans script.
- **Nav** : masthead aligné à l'arête sur 60rem et plus ; en dessous, bouton « Menu » (`popovertarget`) et `<nav popover>` en panneau plein cadre (52 px par lien, « Fermer » reçoit le focus, Échap et clic extérieur referment, `aria-expanded` suivi par le script). Repli `@supports not selector(:popover-open)` : barre en ligne. Le rouge de remplissage n'existe que sur un bouton par écran : « Commander » et la barre de réservation passent en contour (or ou encre), le primaire plein reste celui du hero, de Venez nous voir et du formulaire.
- **Carte** : barre de chapitres collante (`.jumpbar`, seul sticky `top: 0`, au-dessus de la barre de réservation qui est collante en bas), chapitre en cours signalé par `aria-current="true"` (IntersectionObserver), défilement horizontal sur téléphone. Pas de switcher d'onglets : les 68 plats restent tous dans la page.
- **Horaires** : le jour courant (fuseau de Namur) est marqué par le script : filet or, `aria-current="date"`, « Aujourd’hui ».
- **Formulaire** : `novalidate`, validation au blur puis à l'input, aide `min-height: 1lh`, `aria-invalid` + `aria-describedby`, anneau de focus en outline inset, bordure constante, erreur en `--color-error` éclaircie (76 %) pour tenir 4,5:1 sur lie-de-vin, deux canaux (bordure et texte), résumé « n champs à corriger » dans `role="status"`, jamais de faux succès : « Rien n’a été envoyé : ce formulaire n’est pas encore relié. » ; placeholders = formats (`0470 00 00 00`, `nom@exemple.be`, exemple de message).
- **Mobile** : deux breakpoints en rem (60rem, 40rem) plus 30rem pour la marque ; `@media (hover: hover)` pour tous les survols, `(pointer: coarse)` 44 px pour liens de pied et de coordonnées ; gouttière et barre de réservation avec `env(safe-area-inset-*)` (`viewport-fit=cover`) ; `theme-color`. Mesuré : aucun débordement horizontal à 320, 375, 1280 et 1920 sur les 4 pages.
- **Finitions** : survol retiré des lignes de carte (non interactives, 11) ; états `:active` et `:disabled` (couleur, tiret, curseur) ; autofill thémé ; feuille d'impression (carte et horaires, sans barres) ; jetons `--color-scrim`, `--color-print-*`.

- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : `page.css` (grep `transition: all` : 0 ; seuls opacity, transform, background-color, color)
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `base.css:6`, `page.css` § formulaire (outline or sur lie-de-vin)
- [x] 7. Fallback reduced motion sur chaque animation ; contenu visible sans script (27, 62) · preuve : `base.css:25` (durées à 0,01 ms), aucun contenu masqué au repos, menu en barre sans `popover`
- [x] 17. Hero en `dvh` (6a) · preuve : `page.css:42`
- [x] 19. Sticky non superposés (56) · preuve : un seul `top: 0` (`.jumpbar`), la barre de réservation est en `bottom: 0` ; mesuré : `jumpbar` à y 0 après défilement
- [x] 20. Radios-onglets gardés (53) · non applicable : aucun onglet, la carte entière est dans la page
- [x] 21. Vidéo de fond (28a, 28b) · non applicable : aucune vidéo (retirée en phase 1)
- [x] 22. Reveal sous `.js` seulement (62) · non applicable : aucun reveal (thème still)
- [x] 23. États d'input (39a) · preuve : `page.css` § formulaire (repos, focus, invalide, disabled à trois canaux, autofill)
- [x] 24. Tooltip et auto-rotation (17, 18) · non applicable : aucun
- [x] 29. Aucun faux envoi (70) · preuve : `src/scripts/site.ts` (message « Rien n’a été envoyé »), essai navigateur : statut lu après envoi valide
- [x] 30. SVG décoratifs `aria-hidden` (33) · aucun `<svg>` ni `<canvas>` dans `src/`
- [x] 48. Hover : un signal, sur le conteneur, pas sur non-interactif, pas de rebond, pas de toast (11, 12, 16) · preuve : `page.css` § phase 2 (hover réservé aux liens, boutons et lignes d'index) ; seul easing : `--ease-out`
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `page.css` § phase 2 ; boutons 48 px, menu 44 px, liens de menu 52 px
- [x] 56. Un primaire rempli par écran (F4) · preuve : captures `p2-hero-planche.png`
- [x] 58. Une recette de conteneur ; un seul pattern de scroll : aucun (F7, F8)
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css:5` (selection), `base.css:4` (caret), `base.css:3`
- [x] 72. Responsive (breakpoints rem, capacités, `dvh`, safe-area) · preuve : `page.css` fin de fichier ; scrollWidth mesuré à 320, 375, 1280, 1920
- Sloplint statique après finitions : 1 FAIL (34 sur `Base.astro`) = faux positif connu (`sloplint src` ne suit pas l'`@import` : `html, body { overflow-x: clip }` est dans `base.css:2`, `scrollWidth` mesuré sans débordement).

### Phase 3 : QA, sweep, rapport (17/12/2026)

- [x] 16. `sloplint --render` : 0 FAIL réel, 0 REFLEX ouvert, render tourné · preuve : `.logs/ptl-sloplint2.log` (34 = faux positif `@import` : `base.css:2` porte `html, body { overflow-x: clip }`)
- [x] 26. Aucune image cassée ; 0 requête en échec · preuve : `QA-build.md` (0 erreur console, 0 requête en échec)
- [x] 25. Contraste · preuve : axe 0 violation sur accueil et carte ; la violation de la « 404 » (4,36:1) vient de la page brute de `serve.mjs`, pas de `404.html` (leçon commune)
- [x] 67. Rien de caché à 375 ; mise en page à propos corrigée · preuve : `.letter .body:not(.body--statement)` ajouté au bloc responsive (`page.css:146`), corps à 343 px à 375 et 720 px à 768 (mesure Playwright, capture `about` 375)
- [x] 62. Pied KYW, noindex et mention sur les 5 pages · preuve : `grep -L` vide sur `dist/pizzeria-treviglio/legacy/`
- Finish review : `finish-review: self · 1 finding · 1 resolved 0 unresolved · gap: aucun écart stamp/page relevé` (auto-notation, pas d'outil Agent)
