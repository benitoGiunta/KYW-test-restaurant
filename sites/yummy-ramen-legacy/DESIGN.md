# Design : Yummy Ramen (variante legacy KYW)

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 1 page (/) plus 404
- **Before** · Floor 18 FAIL · Reflex 7 · 4 WARN : un gabarit Colorlib à défilement horizontal, titres faibles, capitales espacées ; la photo de ramen, le noir et le jaune d'or restent
- **Keeps** · liens : `bestellen/` (commande), `f1/menu_2024.jpg` (carte imprimée), `tel:+3281435006`, ancres ; la copie du site (shoyu, miso, tonkotsu, chefs, ingrédients frais, vegan friendly, boissons) ; les prix de la carte 2024
- **Files** · edit/create : `sites/yummy-ramen-legacy/*` seulement · delete : none · dropped : slider de 3 vues (Rail interdit : une photo), logo.png de 70 px (remplacé par un mot-symbole), planches illustrées (80), galerie jQuery, crédit Colorlib
- **Shape** · Marquee Hero (03), draw 8bbb79 ; one-page gardée ; hero Index du draw échangé contre Poster (la photo plein cadre ouvrait l'original et le titre porte l'offre et son prix)
- **Theme** · Darkroom, dealt 1/3 (print-black, un ambre qui rejoint le jaune d'or de la marque, Sofia Sans Extra Condensed sur Barlow) · écartés : Squeeze (vert forêt, fruits : loin d'un ramen nocturne), Spore (serif chaleureux, rose huître : l'image de marque est noir et or)
- **Chrome** · nav : barre flottante tenue au conteneur, mot-symbole et une action · footer : letter close (« À bientôt. », adresse, crédits)
- **Hero** · Poster : titre « Ramen dès 9,80 € » colonnes 1 à 6, plaque de la photo réelle colonnes 7 à 12, une phrase, deux actions
- **Signature** · le prix « dès 9,80 € » en 200 à 9 rem (donnée réelle : ramen tonkotsu et shoyu)
- **Sections** · Hero · Carte (Switcher) · À propos (Rows) · À table (3 plaques) · Avis (3 en largeur) · Horaires et adresse (Schedule) · Pied
- **Material** · real : carte et prix 2024, adresse, téléphone, horaires, copie du site, avis Takeaway · pictures : 1 photo client, 3 photos de banque d'images à confirmer, en niveaux de gris (thème) · absent : histoire, équipe, e-mail, réservation, logo net
- **Sweep** · phase 3

## System
- Genre: atmospheric
- Shape of the first page: Marquee Hero
- Theme: Darkroom (amber)
- Axes: dark/display-condensed/chromatic-amber · posture: restrained

## Approche conservée
- Macrostructure : Marquee Hero, empreinte `Statement|Rows|Rule|Button pair|Photograph|Still`. One-page gardée (aucune route supprimée), posture calme.
- Dérogations : slider auto supprimé (18), `vh` remplacé par `dvh` (6a), capitales espacées retirées (54, 67), « RAMEN • MENU • BOL EN PIERRE » retiré (63), « All rights reserved » retiré (19), gabarit « hero + bandeau 3 infos » : horaires dits une fois et à la fin (69). Draw : « menu en Switcher midi/soir » échangé contre un Switcher par rubrique (la carte n'est pas coupée midi/soir) ; « créneaux en boutons » écarté (aucun système de réservation, rien d'inventé).
- Test miroir : un voisin ramen avec le même site obtiendrait un hero photo + CTA ; ici le titre est le prix réel et la matière est Darkroom en niveaux de gris, ce qu'aucun autre restaurant du journal n'a (log partagé).

## Tokens
`src/styles/tokens.css` est la source de vérité (scaffold Darkroom, rien de modifié). Rôles :
```css
:root {
  --color-paper: oklch(12.5% 0.008 55); --color-paper-2: oklch(16% 0.009 55); --color-paper-3: oklch(20.5% 0.01 55);
  --color-ink: oklch(92% 0.012 78); --color-ink-2: oklch(80% 0.012 75); --color-muted: oklch(64% 0.012 65); --color-rule: oklch(29% 0.01 55);
  --color-accent: oklch(73% 0.15 58); --color-accent-ink: oklch(12.5% 0.008 55); --color-focus: oklch(73% 0.15 58);
  --font-display: "Sofia Sans Extra Condensed", ui-sans-serif, sans-serif; --font-body: "Barlow", ui-sans-serif, sans-serif;
  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --shadow-card: none;
}
```
Couleur de marque : jaune d'or (#fcc24a environ, lu dans la capture et le CSS d'origine), approché par l'ambre du thème ; l'écart est voulu (une seule couleur de signal).

## Composants
- **Carte** : Switcher `role="tablist"` (Ramen, Menus, Accompagnements, Desserts, Boissons ; les sept catégories du dossier, rien supprimé), premier panneau visible sans script, rangées sur deux colonnes (nom à gauche, prix à droite en `tabular-nums`, F6), filets 1 px, pas de tuile (3), pas de carte dans carte (4), nom et prix visibles au téléphone (F25) ; `layout.md` § 5.3 Rows.
- **Horaires** : Schedule en `<dl>` + `<time>`, lundi fermé en `--color-muted` non barré ; jour courant : phase 2 ; dits une fois, dans la section finale (69).
- **Pied** : letter close (sign-off, adresse, téléphone, Facebook, crédits des photos), jamais « Tous droits réservés », puis KywFooter.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, hero `fetchpriority="high"`, autres lazy, niveaux de gris par le thème, légende = nom du plat.
- **Avis** : trois extraits Takeaway repris mot pour mot, attribution et date (à faire vérifier par le client).

## Controls
- Nav : barre flottante ; sous 60 rem, bouton « Menu » (outlined) + `<nav popover id="menu">` sous la barre, fermé par lien, Échap ou clic extérieur ; `aria-expanded` suivi par l'événement `toggle`. Liens : Carte, À propos, À table, Avis, Horaires. Pas de formulaire : la réservation d'origine est le lien de commande (conservé), donc 29 et 23 sans objet.
- Horaires : jour courant (heure de Bruxelles) repéré par `aria-current="date"`, filet ambre et mention « Aujourd’hui » posés par script.
- Primary: ambre plein · radius 0 · 48 px (44 px dans la barre)
- Secondary: contour 1 px ink · radius 0 · 48 px

## Motion
- Character: still. Un seul reveal : la photo du hero monte de 16 px et apparaît (`plate-in`, 420 ms, `--ease-out`, `transform`/`opacité`), sous `.js` seulement, `animation: none` sous reduced motion ; le menu mobile (Popover) fait un fondu de 220 ms. Aucune autre animation.

## Sur-utilisation
- [x] 1. Audit Hallmark et sloplint --before · preuve : AUDIT.md, `.hallmark/site-actuel/.hallmark/before.txt`
- [x] 2. Approche conservée, macrostructure 03 lue · preuve : § Approche conservée
- [x] 3. deal, draw, scaffold, stamp · preuve : `src/styles/page.css:1-3`, `.logs/yr-deal.log`, `.logs/yr-draw.log`
- [x] 4. Comp avant build, deux comps · preuve : `comp.md`, `.hallmark/comps/c1.html`, `c2.html`
- [x] 5. Build statique, une route et la 404 · preuve : `dist/yummy-ramen/legacy/index.html`, `.logs/yr-build.log`
- [x] 6. sloplint --render sur le build servi · preuve : `.logs/yr-lint.log` (0 FAIL réel : le FAIL 34 vient du scan du source, voir ETAT.md)
- [x] 2. Pas de `transition: all` ni de géométrie animée (10a) · preuve : `page.css` (transitions listées : couleur, opacité ; keyframe `plate-in` en transform/opacité)
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `base.css:6` (ambre 73 % sur paper 12,5 %), décalages `.btn`, `.tab`, `.nav__menu a` dans `page.css`
- [x] 7. Fallback reduced motion et contenu visible sans script (27, 62) · preuve : test navigateur `reduced anim none opacity 1`, `nojs hero opacity 1 panels visible 5`
- [x] 17. Hero en `dvh` (6a) · preuve : `page.css` `.hero { min-height: 100dvh }`
- [x] 19. Sticky non superposés (56) : une seule barre fixe, `scroll-padding-top` 96 px · preuve : `base.css:3`, clic « Carte » : haut de section à y=96
- [x] 20. Radios-onglets gardés (53) : onglets en boutons `role=tab`, panneaux visibles sans script (5 visibles sans JS) · preuve : test navigateur
- [x] 21. Vidéo de fond (28a, 28b) : sans objet, aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : `page.css` `.js .hero__plate`
- [x] 23. États d'input (39a) : aucun champ ; états `.btn` et `.tab` : repos, hover (sous `hover: hover`), focus-visible, active, disabled (trois canaux : pointillé, couleur, curseur)
- [x] 24. Tooltip et auto-rotation (17, 18) : aucun
- [x] 29. Aucun faux envoi (70) : aucun formulaire
- [x] 30. SVG décoratifs : aucun `<svg>` ; grain en `data:` URI de fond
- [x] 48. Hover : un signal (couleur), conteneur lien/bouton, pas de rebond, pas de toast · preuve : `page.css` blocs `@media (hover: hover)`
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn:active`, `.btn:disabled`, `.btn--sm` 44 px, `.tab` 48 px ; liens en ligne 44 px sous `pointer: coarse`
- [x] 56. Un primaire rempli par écran (F4) : « Commander » (nav) et « Commander en ligne » (hero) sont le même lien ; le menu mobile n'ajoute qu'un bouton outlined
- [x] 58. Une recette de conteneur, pas de pilule (radius 0), un seul pattern de scroll : aucun (still)
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` · preuve : `base.css:3-5`
- [x] 72. Responsive : breakpoints 60rem et 40rem, `hover`/`pointer`, `dvh`, `--gutter-safe` (safe-area), scrollWidth = clientWidth à 320, 375, 768, 1440, 1920
- [x] hero review : `self` (pas d'outil Agent) · sloplint --render --stage hero : 0 FAIL réel (34 faux positif `@import`, 28a faux positif), note 58 · hero-review: self · 0 findings ouverts
- [x] comp : 2 built, no key · c1 chosen · reproduced (checked at 1280x800). Masse : titre 3 lignes à ~135 px dans la comp, 2 lignes à ~115 px dans le build, passé à 10,5 vw (134 px à 1280) ; Intervalle : plaque 560 px au lieu de 420 px dans la comp, texte et plaque centrés ensemble ; Entrée : le prix passe en ambre (écart voulu : une seule couleur de signal) ; plus grand écart : le prix est une ligne au lieu de deux, parce que « 9,80 € » tient avec « dès » sur la largeur des 6 colonnes.
- [ ] 8. Revue finish, sweep, RAPPORT.md (phase 3)

## Exports
`tokens.css` dans ce projet.

## Révision 1
- Hero : photo réelle du client en couleur (R1-F2-2) ; photos de banque d'images conservées en niveaux de gris. Le vendeur d'un bol de ramen doit montrer le bol.
