**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 8 routes : /, /menu/, /pizzeria-roma/, /sur-place/, /livraison/, /a-emporter/, /contactez-nous/, 404
- **Before** · Floor 55 FAIL (dont 3 de rendu : jQuery absent hors ligne, logo, h2 sous un bouton), Reflex 14 · hero noir et orange sur photo sombre, vignettes de 400 px, bandeau cookies plein bas, carte en PDF seulement ; la baseline, les deux actions et les quatre slogans restent
- **Keeps** · routes, `tel:`, liens Facebook et Instagram, « Je réserve » vers le formulaire de contact, « Je commande au 081 73 49 38 », texte client (sauf coquilles), horaires, zones de livraison, les 94 plats et prix de la carte
- **Files** · create : tout `sites/pizzeria-roma-legacy/` · edit : aucun fichier hors du paquet · delete : aucun
- **Shape** · Photographic (08, macrostructure d'origine : hero photo, boutons, vignettes), empreinte `Heading Gotisch|Body Hanken|Divider double rule|Button pigment+ghost|Image 4:5 puis plein cadre|Reveal none` ; le tirage proposait Bento Grid, écarté (aucun contenu de type bento)
- **Theme** · Vellum, dealt 1/3, seed `restaurant-namur-italian-pizzeria-c7ba·dc2ce477·2026-12-01·r0` ; écartés : Squeeze (vert, déjà pris par Bayti dans la rotation) et Ink (teal sans matière) ; Vellum porte le « Rome, Ville éternelle » du nom et les vingt ans de métier
- **Chrome** · nav : masthead sticky (nom en Grenze Gotisch à gauche, liens au centre, « Je réserve » et téléphone à droite, double filet dessous) ; footer : colophon block (identité, heures, société) puis KywFooter
- **Hero** · Counter : titre et deux actions en colonnes 1 à 6, la Capricciosa en portrait en colonnes 7 à 12, 640 px au plus, dans le premier écran
- **Signature** · la Capricciosa photographiée de près, à côté d'un titre qui donne les deux façons de passer : réserver ou commander au 081 73 49 38
- **Sections** · Hero · Rows (quatre slogans du client) · photo pleine largeur sans titre (comptoir) · Table en livre de caisse (nouveautés, prix d'appel) · Index (sur place, à emporter, livraison) · bande pigment (réservation) · pied (heures, adresse)
- **Material** · real : tout `donnees.json`, 8 photos du client sur 11 · absent : avis, équipe, chiffres, presse · écartées : carpaccio (verre gravé d'une autre enseigne), logo (blanc sur noir), mosaïque (qualité 2)
- **Comp** · 2 built, no key · c1 chosen · reproduced (checked at 1280x800)
- **Hero review** · self (pas de sous-agent disponible) : ship · 1 finding (REFLEX 44c, texte à 268 px de la photo) · 1 resolved
- **Nav** · masthead ; menu mobile en Popover (`<nav popover>` + bouton `popovertarget`), « La carte » remplace « Menu » pour ne pas doubler le bouton (même route)
- **Sweep** · phase 3

## Approche
Site E-net multipage, calme, sans animation au scroll : on garde les 7 routes, l'ordre hero, slogans, spécialités, contact, et la posture calme. Dérogations : carrousel de vignettes supprimé (3 images de 400 px) ; `vh` jamais utilisé ; faux envoi : `data-endpoint=""`. Test miroir : une autre pizzeria obtiendrait-elle le gothique sur parchemin ? Non ; la décision distinctive est l'encre et la double règle d'imprimerie contre le noir et orange générique.

## Système
Genre : editorial · Shape : Photographic · Theme : Vellum (parchment) · Axes : light/blackletter/cool · posture : committed

## Tokens
Source : `src/styles/tokens.css` (scaffold Vellum). Papier `oklch(94% 0.024 82)`, encre `oklch(23% 0.025 55)`, un seul pigment ultramarine `oklch(43% 0.17 268)`. Grenze Gotisch 600 pour h1 et h2 (30 px et plus), Grenze 400 pour les chiffres, Hanken Grotesk pour tout ce qui se lit. Rayon 2 px, aucune ombre, filets 1 px et double filet 4 px.

## Composants
- **Carte** : table « livre de caisse » sous double filet, nom en Hanken 600 et ingrédients dessous, prix à droite en chiffres tabulaires, deux colonnes 33 cm et maxi 50 cm pour les pizzas ; barre d'ancres sticky ; nom et prix visibles à 375 px · réf. layout.md § 5, patterns Table
- **Horaires** : Schedule `<dl>` avec `<time>`, dimanche en `--color-muted` sans barré, jour courant par un fond `--color-paper-3` posé par script (`aria-current="date"`), dits une fois, dans le pied de chaque page
- **Pied** : colophon block, adresse, téléphone, réseaux, société et TVA, crédit photos, ni « Tous droits réservés » ni newsletter ; puis `<KywFooter />`
- **Photo** : `<figure>` avec `data-slot`, `data-alt`, `data-credits`, `width`/`height`, hero `fetchpriority="high"`, autres `lazy`, légende = un fait

## Sur-utilisation
- [x] 1. SKILL, redesign.md, gates, flow, anatomy § book lus · preuve : AUDIT.md
- [x] 2. deal, draw, scaffold dans le journal partagé · preuve : `.hallmark/log.json` (deal r0, draw 491658)
- [x] 3. stamp et critique en tête de `src/styles/page.css` · preuve : page.css:1-9
- [x] 4. sloplint `src` : 0 FAIL · preuve : `.logs/sloplint.log`
- [x] 5. noindex, mention KYW et pied sur les 8 pages · preuve : grep de `dist/pizzeria-roma/legacy/**/index.html` et 404.html
- [x] 6. sloplint `--render --stage hero` : 0 FAIL, 0 REFLEX (11 WARN 49 = faux positifs : `.btn` porte `white-space: nowrap`, page.css) · preuve : `.logs/pr-l2-sloplint.log` ; audit navigateur complet : phase 3 (agent captures)
- [x] 7. thème immobile : aucune animation ni `@keyframes`, hover et focus par `transition` de couleur seulement · preuve : page.css (grep `animation` : 0)
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : grep 0 dans `src/styles/`
- [x] 6b. `:focus-visible` partout, instantané, 3:1 : global base.css:6, champs en ring inset page.css (`.field ... :focus-visible`), lignes de `.index--links` par `li:has(a:focus-visible)`
- [x] 7b. Fallback reduced motion sur chaque transition (base.css:22) ; tout le contenu est visible sans script (le script ne pose que `aria-current`, l'état des champs et le surlignage de la rubrique de la carte)
- [x] 17. Hero en `dvh` (`min(640px, calc(100dvh - 160px))`), aucun `vh`
- [x] 19. Un seul sticky pleine largeur : nav `--z-sticky-nav` (300) top 0 ; barre d'ancres de la carte `--z-sticky` (200) à `top: calc(var(--nav-h) - 4px)` ; `scroll-padding-top` et `scroll-margin-top` calculés sur `--nav-h` et `--jump-h`
- [x] 20, 21, 22, 24. Sans objet : aucun onglet, vidéo, reveal (Reveal none), tooltip ni auto-rotation
- [x] 23. États d'input : repos, hover (`@media (hover: hover)`), focus (ring inset), erreur (outline + texte + `aria-invalid`), disabled (opacité, pointillé, curseur) · preuve : page.css bloc `.field`
- [x] 29. Aucun faux envoi : « Rien n’a été envoyé : ce formulaire n’est pas encore relié. Pour réserver, appelez le 081 73 49 38. » · preuve : contactez-nous.astro (script), vérifié en navigateur
- [x] 30. Aucun SVG ni canvas décoratif dans les pages
- [x] 48. Hover : un signal sur le conteneur (lignes `.index--links` en lavis, lien étiré), plus aucun hover sur les lignes de la carte (non interactives), aucun rebond, aucun toast
- [x] 49. `:active` sur `.btn`, variantes `--inv` et `--ghost-inv`, bouton Menu ; `:disabled` défini ; contrôles 44 à 52 px (mesurés à 1280 et 375, aucune cible interactive < 44 px hors pied KYW 24 px et radios 24 px entourés d'un label de 44 px)
- [x] 56. Un seul primaire rempli (pigment) par recette ; le secondaire est outlined
- [x] 58. Une recette de conteneur (filet), aucun pattern de scroll (thème immobile)
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (base.css:3-5) ; `accent-color` des radios
- [x] 72. Responsive : breakpoints 60rem et 40rem en `rem`, `(hover: hover)`, `(pointer: coarse)`, carte restackée (prix à droite conservé), barre d'ancres en défilement horizontal au téléphone, gouttière 16 px, `scrollWidth` = 375 sur les 7 pages

## Checklist phase 3 (01/12/2026) : points restants, preuve chacun
- [x] Floor 1, 18 : `grep -c "#[0-9a-f]{3,6}\|rgb("` page.css et base.css = 0 (couleurs dans tokens.css)
- [x] 4 : `html, body { overflow-x: clip }` base.css:2 ; mesuré sans débordement à 1280 et 375 (phase 2)
- [x] 9, 10, 28 : aucun eyebrow ni capitale trackée, aucun tiret cadratin dans les pages (grep 0), aucun « Tous droits réservés » (grep 0)
- [x] 12, 13, 34, 42 : hero titre + phrase + deux actions ; sloplint --render 7 pages : 44c et 79 levés (waivers en tête de page.css, preuve capture 1440x900)
- [x] 16 : sloplint --render, 7 URL : 0 FAIL, 0 REFLEX, 20 waived, 14 WARN (49 faux positifs `.btn` nowrap, F4 `.btn--inv` sur bande sombre)
- [x] 26 : photo tagliere recadrée (bandes blanches du fichier source retirées, 722x616) ; aucune image cassée
- [x] 35, 36 : waive 8 (forme gardée du site d'origine) ; 59 corrigé (carte : écarts `--section-gap`)
- [x] 44 : 77 livraison corrigé en section pleine largeur (h2 au-dessus, deux listes), waive 77 pour la hauteur de liste
- [x] 55, 57 : tabulaires sur prix et horaires ; guillemets typographiques
- [x] 66 : `lang`, `<title>`, description sur 8 routes ; noindex, mention et kyw-signature sur 8 routes (grep)
- [x] 68-71 : gabarits de type, OKLCH, un axe, photos du client uniquement, hero `fetchpriority`
- Non jugé ici faute d'outil sous-agent : finish review sous-agent (auto-notation `self` en phase 2), jury.
