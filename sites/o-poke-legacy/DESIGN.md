**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 4 pages (/, /review, /contact, /colofon) + 404
- **Before** · Floor 149 FAIL · Reflex 27 · site de commande Takeaway.com en marque blanche : bandeau photo, onglets de carte, prix orange et bouton bleu
- **Keeps** · 4/4 routes · lien de commande takeaway.com/be/menu/o-poke · liens légaux o-poke.be/terms, /privacystatement, /cookiestatement · lien « Pour en savoir plus » (avis) · les 8 catégories de la carte avec tous les prix · horaires, adresse, TVA, 2 avis et « 5 étoiles sur 276 avis » · logo · dropped : bannière cookies Takeaway.com, carrousel d'onglets, « Consigne de (€ 0,00) »
- **Files** · create: sites/o-poke-legacy/** · delete: none
- **Shape** · Marquee Hero (draw eb648d) avec hero en Index (kept : la carte ouvrait la page) · genre playful · job: book, l'action est la commande en ligne
- **Theme** · Squeeze, dealt 1/3 (vert forêt saturé, blanc chaud, Gabarito 800 sur Manrope, pêche sur les boutons) · écartés : Hum (papier grainé jaune pâle, trop enfantin pour un traiteur japonais), Studio (blanc de planche avec repères de coupe, trop éditorial)
- **Chrome** · nav: slab (barre pleine largeur vert profond, liens en pilules) · footer: statement
- **Hero** · Index : titre, une phrase, deux actions, et l'index de la carte (huit lignes nom et prix) dans une tuile
- **Signature** · les prix posés en très grands chiffres Gabarito sur le vert (carte chaude des bowls : 15,90 € et 19,90 €)
- **Sections** · Hero (Index) · Bandeau photo générique · Bowls et bento (Split : carte chaude et tuile) · Entrées (Rows, tête à gauche) · Riz et sauces (Split photo, tuiles) · Boissons (trois puits) · Horaires (Schedule) · Pied statement
- **Material** · real : nom, adresse, téléphone (restaurants.json), horaires, 8 catégories et prix, TVA, 2 avis et note du site · pictures : bandeau générique du client (illustratif), un placeholder de la photothèque (piments au marché) · absent : photos propres, composition des bowls, histoire, équipe, réseaux, GPS
- **Comp** · 2 built, no key · c1 chosen
- **Sweep** · phase 3

*Le draw (eb648d) donnait Marquee Hero, hero Index, nav slab, footer statement : pris tel quel. Échanges : la carte en Switcher midi/soir et la réservation ne s'appliquent pas (une seule carte, pas de réservation), remplacés par un index et la commande ; « laisser de côté Band et Figures » respecté. Test miroir : un voisin avec le même site obtiendrait un hero image et trois cartes ; ici l'index des prix est le hero et le prix est le décor.*

# Design : O-Poké, variante legacy

## System
- Genre : playful
- Shape : Marquee Hero, hero Index
- Theme : Squeeze (deal 1/3, seed restaurant-namur-poke-bowls-4865·1db2f1fa·2026-12-01·r0)
- Axes : mid/geometric-sans/warm · posture : drenched

## Tokens
`src/styles/tokens.css` fait foi (scaffold `theme.mjs scaffold squeeze --redesign full`). Rôles :
```css
--color-paper: oklch(41% 0.100 154); --color-paper-2: oklch(47% 0.105 154); --color-paper-3: oklch(34% 0.090 156);
--color-ink: oklch(99% 0.005 90); --color-muted: oklch(90% 0.030 150); --color-rule: oklch(55% 0.100 154);
--color-accent: oklch(83% 0.115 56); --color-accent-2: oklch(74% 0.150 46); --color-accent-ink: oklch(30% 0.070 40); --color-focus: oklch(88% 0.14 85);
--color-card: oklch(97% 0.012 85); --color-card-ink: oklch(24% 0.05 160);
--font-display: "Gabarito"; --font-body: "Manrope"; --radius-card: 24px; --radius-control: 16px;
```
Polices : Google Fonts (Gabarito 800, Manrope 500 et 700), preconnect dans `Base.astro`.

## Composants
- **Hero** : grille 7/5 : titre (14ch), phrase, deux boutons ; tuile `--color-paper-2` avec l'index (liens d'ancre, nom à gauche, prix `tabular-nums` à droite, filets `--rule-hair`). Réf. layout.md § 6 (Index).
- **Carte** : Rows (titre Gabarito, prix à droite, détail sous le titre, filet haut `--rule-bar`, filets `--rule-hair`) ; pas de tuiles à icône, pas de carte dans carte ; nom et prix visibles à 375. Bowls : la carte chaude (`--color-card`, une fois par page) porte les deux tailles en chiffres de 6,5 rem ; le bento est une tuile. Sauces : tuiles à deux colonnes ; boissons : trois puits `--color-paper-3`.
- **Horaires** : Schedule en `<dl>` et `<time>`, jour fermé en `--color-muted` sans barre, pas d'icône ; dits une fois par page ; jour courant par surface : phase 2.
- **Pied** : statement (une phrase en `--text-section`), adresse, téléphone, commande, liens, crédits des photos (`data-credits`), puis `<KywFooter />`. Pas de newsletter, pas de « Tous droits réservés ».
- **Photo** : `<figure data-slot data-alt>` avec `width`/`height`, `srcset` pour la photo de la photothèque, bandeau `fetchpriority="high"`, autre lazy, crédit.

## Controls
Bouton principal pêche, texte `--color-accent-ink`, 48px ; secondaire contour 2px ink ; liens ink 700, soulignement pêche au survol ; focus `--color-focus`. Nav : slab 72px, une ligne ; sous 60rem les liens passent dans un `<nav popover>` sous la barre (bouton menu 48px, `aria-expanded` suivi par `toggle`, Échap et clic dehors natifs, se ferme sur un lien) ; « Commander » reste dans la barre (« en ligne » masqué sous 40rem). Sans Popover, les liens restent en ligne défilables. Boutons : huit états (`:hover` sous `(hover: hover)`, `:active`, `:focus-visible` 3px pêche-jaune sans transition, `:disabled`/`aria-disabled` par opacité, curseur et barré). Horaires : le jour courant (heure de Namur) est marqué `aria-current="date"` et « Aujourd’hui » par script. Pas de formulaire de réservation ni de switcher : une carte, la commande est un lien externe conservé.

## Motion
Caractère brisk, états seulement (Squeeze § Motion : « no reveal, no parallax, no loop »). Appui de 1px (`:active`), tuile de l'index qui monte d'un cran de vert au survol (`--dur-micro`), menu mobile en popover (`--dur-short` `--ease-out` à l'ouverture, `--dur-micro` `--ease-in` à la fermeture), arrivée par l'index : le titre de la section atteinte (`:target`) se souligne en pêche (`--dur-long`, couleur seule). Défilement doux sous `no-preference`. Aucun reveal au scroll (waive 22, voir ci-dessous), aucune boucle, aucun toast.

## Sur-utilisation
- [x] 1. Audit lancé (`sloplint --before`) · preuve : `.hallmark/before.txt`, AUDIT.md
- [x] 2. Floor appliqué · preuve : sloplint src --render sur 4 pages, 0 FAIL réel (faux positif Base.astro, voir ETAT.md)
- [x] 3. deal puis draw tirés dans le journal partagé · preuve : `.hallmark/log.json` (deal 1db2f1fa, draw eb648d)
- [x] 4. Stamp en première ligne de page.css, critique, waivers · preuve : src/styles/page.css:1-7
- [x] 5. Comp avant build (deux comps) · preuve : comp.md, `.hallmark/comps/`
- [x] 6. Aucune donnée inventée, placeholders marqués · preuve : `data-placeholder` dans index.astro et review.astro
- [x] 7. Noindex, pied KYW, mention sur chaque page · preuve : grep sur dist/o-poke/legacy (5 pages)
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : page.css, transitions listées sur `background-color`, `transform`, `opacity`, `overlay`, `display`
- [x] 6. `:focus-visible` partout, instantané (`transition: none`), jaune `--color-focus` · preuve : page.css `.btn:focus-visible`, `.nav__burger:focus-visible`, `.index a:focus-visible`, base.css:6 ; Tab 1 sur le skip link (test Playwright)
- [x] 7. Fallback reduced motion : base.css (`animation-duration: 0.01ms`) ; défilement doux sous `no-preference` seulement (`scroll-behavior` mesuré `auto` en reduce) ; aucun contenu caché au repos
- [ ] 22. Reveal : waive, Squeeze § Motion interdit le reveal ; aucun contenu n'est masqué au repos
- [x] 17. Hero sans `vh` (hauteur du contenu) · preuve : grep `vh` ne trouve que `100dvh` (menu)
- [x] 19. Sticky non superposés : nav `top: 0` seule, `.piments` sticky à 96px sous la nav de 74px · page.css
- [x] 20, 21. Sans objet : pas de radios-onglets, pas de vidéo
- [x] 23, 29. Sans objet : pas de formulaire ; aucun faux envoi
- [x] 24. Aucune auto-rotation ni tooltip
- [x] 30. SVG du menu en `aria-hidden="true" focusable="false"` · Nav.astro
- [x] 48. Hover : un signal par conteneur, sous `(hover: hover)`, pas de rebond, pas de toast · page.css
- [x] 49. `:active`, `:disabled`, contrôles de 48px (burger 48, CTA 48, liens de menu 56), cibles tactiles 44px sous `(pointer: coarse)` · test à 375 (sauf lien « Réalisé par » du paquet KYW)
- [x] 56. Un primaire rempli de recette unique (pêche) · page.css `.btn--primary`
- [x] 58. Une recette de conteneur (carte chaude, tuile, puits), pilule limitée au lien de nav courant et à « Aujourd’hui » ; aucune chorégraphie de scroll
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` · base.css:3-5
- [x] 72. Responsive : breakpoints 60rem et 40rem, `(hover: hover)`, `(pointer: coarse)`, safe-area dans le panneau de menu, aucun débordement horizontal à 375 sur les 4 pages (scrollWidth)
- [ ] 8. Jury et shoot complet : phase 3 et agent captures
