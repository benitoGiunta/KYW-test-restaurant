**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full (contenu et wiring gardés, système et composition neufs) · Ko Lanta, Wépion
- **Before** · kolanta.be, gabarit PHP Colorlib en bleu nuit et or, one-page plus `menu.php`, `photo.php`, `contact.php` ; 30 FAIL, 20 REFLEX, 17 WARN (`.hallmark/before.txt`)
- **Keeps** · tel `081 13 88 53`, Facebook, Instagram, les deux images de carte (dépliant à emporter gardé en lien), routes menu, galerie, contact, hero plein écran sur un plat, ordre hero, à propos, menus, galerie, contact
- **Files** · `src/` (Base, Nav, Footer, Photo, 5 pages, `data/site.ts`, `data/carte.json`), `public/photos/` (16 WebP + variantes), `AUDIT.md`, `comp.md`
- **Shape** · Marquee Hero (draw cbc64b), macrostructure d'origine : one-page à bandeau d'infos, une home et trois pages de service
- **Theme** · Atelier (dealt 1/3, seed `restaurant-namur-thai-asian-8b62·2a61c7c2·2026-11-30·r0`) : papier chaux, encre brune, Sentient sur Hanken Grotesk, un seul bleu ardoise. Écartés : Darkroom (noir et blanc, il réclame des photos monochromes, celles du client sont en couleur), Vellum (gothique, sans lien avec la table thaïe)
- **Chrome** · nav : wordmark à gauche, liens, réservation au téléphone à droite (la nav « search-led » du draw est refusée : aucune recherche sur un restaurant) · pied : statement (draw)
- **Hero** · Poster : le canard à l'orange plein cadre, titre en bas à gauche sur voile, réservation et carte
- **Signature** · le canard à l'orange en poster, et les menus A et B posés en registre avec leur prix (38,90 € et 49,90 €)
- **Sections** · Hero · Statement et plat · Menus en registre · Salle pleine largeur sans titre · Horaires (Schedule) et adresse · Réservation par téléphone · Pied statement
- **Material** · réel : 16 photos, 56 plats et 2 menus avec prix, horaires, téléphone, adresse · absent : e-mail, avis, GPS, équipe, boissons, desserts (aucun rendu)
- **Comp** · 2 construits, c1 (poster) choisi
- **Sweep** · phase 3

# Design : Ko Lanta (variante legacy)

Système verrouillé depuis `src/styles/tokens.css`. Chaque page le partage.

## System
- Genre : editorial (le site d'origine était sombre et doré ; le genre atmospheric a été essayé au deal puis écarté avec Darkroom)
- Forme de la première page : Marquee Hero, hero Poster
- Thème : Atelier, `dealt 1/3, seed restaurant-namur-thai-asian-8b62·2a61c7c2·2026-11-30·r0`, draw `cbc64b`
- Axes : light/roman-serif/cool · posture : restrained

## Approche
Macrostructure d'origine : one-page à hero plein écran, bandeau téléphone, adresse, horaires, texte, menus, galerie, contact (empreinte Heading|Body|Divider|Button|Image|Reveal). Posture gardée : hero plein écran sur un plat, calme, une seule chorégraphie en phase 2 au plus. Routes gardées : `/`, `/menu/`, `/galerie/`, `/contact/`.
Dérogations : slider du hero (carrousel auto) remplacé par une photo fixe (18) ; sept copies du titre supprimées ; `vh` remplacé par `dvh` (6a) ; carte en image remplacée par du texte indexable ; gabarit « hero, texte, cartes » : séquence gardée, composition neuve (waive 8).
Test miroir : un voisin avec ce même site thaï obtiendrait un fond sombre et doré en capitales espacées ; ici le papier clair, le serif léger et le registre de prix à droite changent la décision d'identité (lumière du jour, pas bleu nuit).

## Tokens
`tokens.css` est la source de vérité. Rôles :
```css
:root {
  --color-paper: oklch(94.5% 0.010 76);  --color-paper-2: oklch(91.8% 0.013 74);  --color-paper-3: oklch(88% 0.015 72);
  --color-ink: oklch(19% 0.024 52);  --color-ink-2: oklch(31% 0.018 54);  --color-muted: oklch(47% 0.014 60);  --color-rule: oklch(81% 0.011 70);
  --color-accent: oklch(41% 0.075 248);  --color-accent-ink: oklch(96% 0.008 76);  --color-focus: oklch(50% 0.095 248);
  --font-display: "Sentient", Georgia, serif;  --font-body: "Hanken Grotesk", system-ui, sans-serif;  --font-outlier: var(--font-body);
  --radius-card: 0;  --radius-pill: 3px;  --rule-hair: 1px;  --shadow-card: voir tokens.css;
}
```
Échelles d'espace, de type, easings et durées : celles du scaffold, dans `tokens.css`.

## Composants
- **Carte** : Rows (numéro col. 1, nom et description col. 2, prix à droite en `tabular-nums`), sous un filet d'encre ; piments en texte accent (« 1 piment »), jamais en icône ; une rubrique en colonne sur deux, une sur mobile ; index de rubriques en tête (réf. layout.md § 5, Rows). Menus A et B en registre (nom, services, prix). Pas de tuiles icône, pas de carte dans carte.
- **Horaires** : Schedule en `dl`, sept lignes, `time` pour les heures, mardi « Fermé » en `--color-muted` sans rature ; jour courant en phase 2. Dits dans la section, puis une ligne dans le pied (waive 69).
- **Pied** : statement (l'adresse en grand), quatre colonnes (adresse, ouverture, réservation, réseaux), `data-credits`, puis `<KywFooter />`. Fond `--color-paper-2`.
- **Photo** : `<figure><div data-slot data-alt><img></div><figcaption></figcaption></figure>`, `width` et `height`, `srcset` 2 largeurs, hero `fetchpriority="high"`, légende = un fait tiré de `photos/index.json`.
- **Boutons** : contour 1px encre, 48px, rayon 3px, plein encre au survol ; sur le hero, contour papier. Aucun bouton plein de couleur.
- **Nav** : edge-aligned, sticky (`--z-sticky-nav`), 72 px (64 px sous 60rem), papier, filet bas ; lien courant souligné d'ardoise ; « Réserver au 081 13 88 53 » en contour à droite (« Réserver » seul sous 40rem, nom accessible complet). Sous 60rem les liens passent dans un `<nav popover>` (Popover natif : Échap, clic dehors, bouton « Menu » / « Fermer », `aria-expanded` synchronisé) ; liens de 56 px, serif. Sans script le bouton ouvre quand même le popover.
- **Index de la carte** : collant sous la nav, une ligne défilante, rubrique en cours marquée (`aria-current`).
- **Horaires** : jour courant teinté (ardoise 5 %), phrase de statut calculée à l'heure de Bruxelles (« Ouvert en ce moment, jusqu'à 22 h 30. » / prochaine ouverture).
- **Réservation** : le téléphone EST la réservation (l'original n'avait ni formulaire ni service externe) : pas de formulaire, `tel:` conservé tel quel.
- **Switcher de carte** : non applicable, la carte reste une page à index d'ancres (56 plats indexables, aucun panneau caché).

## Motion
Caractère calme (Atelier : une fois, `--ease-out`, `--dur-long`). Entrée du hero : le poster se pose (scale 1,05 vers 1, 1,4 s), titre, phrase et boutons se lèvent de 14 px en cascade de 120 ms. Un seul reveal (`[data-reveal]`, opacité et 12 px, décalage `--i` × 70 ms) sous `.js.rv`, la classe `rv` n'étant posée par le script qu'une fois l'IntersectionObserver en place ; sans script, sans observateur ou en mouvement réduit tout est visible. Aucune boucle, aucune auto-rotation, aucun rebond, pas de chorégraphie scroll (l'original n'était animé qu'en carrousel). Menu : fondu et 8 px sur `--dur-short`, fermeture en `--ease-in`.

## Sur-utilisation
- [x] 1. Le Floor lié (SKILL.md § The Floor) · preuve : `src/styles/page.css:1-3` (stamp), `tokens.css`
- [x] 2. Skill lue : SKILL.md, redesign, gates § 1 à 4 (rappelées par grep), anatomy book, layout, genre et thème Atelier · preuve : AUDIT.md, comp.md
- [x] 3. Audit `sloplint --before` lancé avec rendu · preuve : `.hallmark/before.txt`, `.hallmark/before/`
- [x] 4. Deal, draw, scaffold, stamp · preuve : `page.css:1`, `$LOG` (entrée « kolanta legacy »)
- [x] 5. Deux comps construits et regardés, un choisi · preuve : `.hallmark/comps/c1.png`, `c2.png`, `comp.md`
- [x] 6. Aucun tiret cadratin ni demi-cadratin, apostrophes ’, insécables avant € et « : » dans le rendu · preuve : contrôle Python sur `src/` et `dist/` (0 occurrence)
- [x] 7. `noindex` et pied KYW sur les 5 routes · preuve : grep sur `dist/kolanta/legacy/**/*.html` (kyw-signature 1, noindex 1, Maquette KYW 1)
- [ ] 8. `sloplint src --render` sur le build : phase 3 (non lancé ici)
- [x] 9. Nav repliée, reveal, jour courant : phase 2 · preuve : `page.css` § nav et § motion, `src/scripts/site.ts`, `.hallmark/shots/kl2-m-menu.png`
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : `page.css` (transitions listées : couleurs, opacité, transform)
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `base.css:8`, `.btn:focus-visible` (0 s), `.hero :focus-visible` papier sur photo
- [x] 7. Fallback reduced motion ; contenu visible sans script (27, 62) · preuve : bloc `prefers-reduced-motion` de `page.css`, test navigateur (JS coupé : opacité 1, mouvement réduit : `rv` absent)
- [x] 17. Hero en `dvh` (6a) · preuve : `page.css` `.hero { min-height: calc(100dvh - var(--nav-h)) }`
- [x] 19. Sticky non superposés (56) · preuve : nav `top: 0` (300), index de la carte `top: var(--nav-h)` (200), `scroll-padding-top` = nav + index
- [x] 20. Radios-onglets gardés (53) · preuve : sans objet, aucun onglet
- [x] 21. Vidéo de fond (28a, 28b) · preuve : sans objet, aucune vidéo
- [x] 22. Reveal sous `.js.rv` seulement (62) · preuve : `page.css`, sloplint sans FAIL 62
- [x] 23. États d'input (39a) · preuve : sans objet, aucun champ (réservation par téléphone)
- [x] 24. Tooltip et auto-rotation (17, 18) · preuve : aucun tooltip, aucune rotation
- [x] 29. Aucun faux envoi (70) · preuve : aucun formulaire
- [x] 30. SVG décoratifs `aria-hidden` (33) · preuve : aucun SVG dans les pages (favicon seul)
- [x] 48. Hover : un signal, `@media (hover: hover)`, aucun hover sur un non-interactif, pas de rebond, pas de toast (11, 12, 16) · preuve : `page.css`
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn` 48 px, bouton Menu et Réserver 44 px, `.btn:active`, `.btn:disabled`
- [x] 56. Un seul style de bouton, aucun rempli au repos (F4) · preuve : contour encre partout
- [x] 58. Une recette de conteneur, un pattern de scroll : aucun (F7, F8) · preuve : `.slot`, filets
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css:3-6`
- [x] 72. Responsive : breakpoints 60rem et 40rem, `hover`/`pointer`, `dvh`, safe-area (`viewport-fit=cover`, `.container`), horaires restackés, `overflow-x: clip` · preuve : scrollWidth = largeur à 320, 375 et 1280 (test Playwright)
- Hero review (self, pas d'outil Agent) : `ship` · 0 finding bloquant · `hero-review: ship · 1 finding (nav « Réserver » seule sous 40rem) · 1 resolved`. Comp : voir `comp.md`.
- sloplint `--stage hero --render` : 0 FAIL, 0 REFLEX, 1 WARN 23 (lettrine en ardoise, permise par themes/atelier.md § Controls), 1 NOTE 58 (107 mots à 1440, section À propos et menus)
