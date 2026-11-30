**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full, contenu et wiring gardés, système et composition neufs
- **Before** · sloplint 79 FAIL / 62 REFLEX / 63 WARN ; captures desktop et mobile ; voir AUDIT.md
- **Keeps** · routes /, /about-us, /our-services, /ateliers, /teambuilding, /ateliers-extrascolaires, /stages-pour-enfants, /agenda, /contactus ; philosophie en 4 phrases ; téléphone, mail, adresse ; lien Facebook Les Epicurieux ; posture calme ; formulaire de contact
- **Files** · `src/styles/{tokens,base,page}.css`, `src/data/site.ts`, `src/layouts/Base.astro`, `src/components/*`, `src/pages/*`
- **Shape** · Split Studio (draw 19d956), macrostructure 08 Photographic d'origine gardée (empreinte `Heading|Body|Divider|Button|Image|none`)
- **Theme** · Hum, dealt 1/3, seed `family-cooking-workshops-healthy-eb94·0cf1ca34·2026-11-30·r0`. Écartés : Halftone (trame et vermillon, trop imprimerie pour une cuisine douce), Werkstatt (atelier industriel, ardoise et primaires, trop dur). Hum garde le jaune-vert d'origine (poire) et la douceur ronde.
- **Chrome** · nav : pastille flottante (logo, quatre liens, « Contactez-moi ») · footer : colonnes d'index (services, site, contact)
- **Hero** · Ledge : titre « Cuisine douce, saine et gourmande » (baseline du logo, à confirmer), une phrase, deux actions ; assiette en feuille déchirée sur feuille poire
- **Signature** · l'assiette de légumes de Gwen sur une feuille poire inclinée, écho de la forme ondulée d'origine
- **Sections** · Hero · Index des services · Bande d'encre (philosophie) · Trois recettes · Agenda en schedule · Champ poire (tarifs réels) · Contact + photo
- **Material** · real : tout le dossier, 20 photos du client · pictures : photos du client seulement · absent : horaires, avis, réseaux, carte, métriques. Aucune donnée fictive hors un slot `.fill` (contact).
- **Comp** · 2 built, no key · c1 chosen (comp.md)
- **Draw swaps** · l'action « créneaux de réservation » devient « Contactez-moi » et le devis (pas de réservation en ligne) ; « la salle en plein cadre » et « la carte en Switcher midi/soir » n'existent pas : remplacés par les trois recettes et les formules en Rows ; Band et Split évités sauf bande d'encre.
- **Sweep** · phase 3

## Tokens (extrait de `src/styles/tokens.css`)
Papier `--color-paper` crème, encre bleu-noir `--color-ink`, accent poire `--color-accent`, bleu `--color-accent-2` (liens, focus), menthe `--color-mint-deep` (numéros), kraft/sable réservés. Chillax 500/600 partout, titres 600 sans italique. Rayons 24/16/14, bouton carton avec tranche de 5 px.

## Composants
- **Carte** → **Formules** en Rows : titre col. 1 à 5, note, prix à droite `tabular-nums` (`.rowlist`, F6), pas de tuiles icône ni carte dans carte.
- **Horaires** → **Agenda** en Schedule : `<dl>`, date en `dt`, titre lien et détail en `dd`, pas d'icône horloge ; horaires d'ouverture inconnus, dits une seule fois (slot `.fill` du contact).
- **Pied** : colonnes d'index, adresse, téléphone, mail, `data-credits`, puis KywFooter ; pas de newsletter.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, `loading`, hero `fetchpriority="high"`, légende = un fait.
- Nav, bouton, formulaire, reveal : base posée, motion en phase 2.

## Sur-utilisation
- [x] 1. Hallmark lu et lancé : audit, deal, draw, scaffold · preuve : `.hallmark/before.txt`, `.logs/legacy-deal.log`, `.logs/legacy-draw.log`
- [x] 2. Stamp en ligne 1 de page.css · preuve : `src/styles/page.css:1`
- [x] 3. Comp avant build · preuve : `.hallmark/comps/planche.png`, comp.md
- [x] 4. Aucun tiret cadratin, apostrophes typographiques · preuve : balayage Python de `src/` (0 occurrence)
- [x] 5. noindex + KywFooter sur les 10 pages · preuve : grep de `dist/oh-happy-food/legacy`
- [x] 6. Données du dossier seulement · preuve : `src/data/site.ts` (tarifs 75 €, 65 €, 25 € du site d'origine)
- [ ] 7. sloplint --render propre · phase 3 (le lint statique sur `dist` ne voit pas le CSS externe : FAIL 26a/34/20/48 sont des faux positifs de méthode et du paquet KYW)

### Phase 2 (construction-2)
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : grep `src/` (0), sloplint hero `clean`
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `src/styles/base.css:7`, `.btn`, `.nav__toggle`, champs en `outline` inset (`page.css`, sections boutons, nav, formulaire), capture menu ouvert
- [x] 7. Fallback reduced motion sur chaque animation, contenu visible sans script (27, 62) · preuve : `page.css` fin (`@media (prefers-reduced-motion: reduce)`), mesure Playwright : 0 élément sous opacité 1 en reduced-motion, 0 sans JavaScript
- [x] 17. Hero en `dvh`/`svh` (6a) · preuve : aucune hauteur `vh` ; hero en flux (`.hero`), menu mobile `max-height: calc(100dvh - …)`
- [x] 19. Sticky non superposés (56) · preuve : un seul élément fixe, `.nav` à `--z-sticky-nav` ; `scroll-padding-top: 96px` (`base.css:4`) pour 76 px de nav
- [x] 20. Radios-onglets gardés (53) · sans objet : aucun switcher de carte (pas de carte, `DESIGN.md` § Composants)
- [x] 21. Vidéo de fond (28a, 28b) · sans objet : aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : `.js [data-reveal]` (`page.css`), attribut posé par le script de `Base.astro` sur ce qui est sous le premier écran ; 19 éléments à 375 px, tous visibles sans script
- [x] 23. États d'input (39a) · preuve : bordure constante 1 px, ring `outline` inset, invalide = bordure + fond + message, disabled = tirets + gris + curseur (`page.css`, `.form`)
- [x] 24. Tooltip et auto-rotation (17, 18) · sans objet : ni tooltip ni boucle
- [x] 29. Aucun faux envoi (70) · preuve : `contactus.astro` script ; message « Rien n’a été envoyé : ce formulaire n’est pas encore relié. » vérifié en navigateur ; `data-endpoint=""`, `novalidate`
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : aucun SVG inline ; la feuille poire est un `span aria-hidden`
- [x] 48. Hover un signal, conteneur, pas de rebond hors primaire, pas de toast (11, 12, 16) · preuve : `.index__row:hover` (fond), `@media (hover: hover)` ; ressort sur le primaire seulement, posture déclarée par Hum (`themes/hum.md` § Motion)
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn:active/:disabled/[aria-busy]`, `min-height: 52px`, liens de nav 44 px, `(pointer: coarse)` 44 px
- [x] 56. Un primaire rempli (F4) · preuve : sloplint hero `0 WARN` ; secondaire en contour encré
- [x] 58. Une recette de conteneur ; un seul pattern de scroll (F7, F8) · preuve : reveal unique, pas de scroll-driven
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css:4-6`
- [x] 72. Responsive (breakpoints rem 60rem et 40rem, capacités, `dvh`, safe-area) · preuve : `page.css`, `@media (hover: hover)`, `(pointer: coarse)`, `env(safe-area-inset-*)` sur `.nav`, scrollWidth 375 = 375 et 1440 = 1440 mesurés (home, contact)

### Phase 2 : décisions
- Nav : forme « pastille flottante » gardée ; sous 60rem le bouton « Menu » ouvre un `<nav popover>` (Échap et clic extérieur natifs, `aria-expanded` et libellé « Fermer » par le script de `Base.astro`). Skip link et `main tabindex="-1"` en place.
- Motion (caractère calme) : signature d'entrée unique, la feuille poire se pose sous l'assiette (720 ms, `--ease-out`, une fois) ; un reveal de 14 px et 420 ms, une fois, décalé de 60 ms. Aucun hover sur l'image.
- Bouton : secondaire passé en contour encré (F4) ; hover seulement avec `(hover: hover)`.
- Formulaire : label au-dessus, placeholder = format, validation au blur puis à l'input, aide `min-height: 1lh`, résumé « n champs sont à corriger » et focus sur le premier champ invalide.
- Hero review : `hero-review: self · sloplint --stage hero clean (0 FAIL, 0 REFLEX, 0 WARN) · aucun sous-agent disponible, auto-notation`. Findings traités : feuille poire de 29 px hors écran à 375 (resolved, inset mobile), assiette trop haute pour 800 px (resolved, ratio 1 / 1.04).
- Comp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`.

