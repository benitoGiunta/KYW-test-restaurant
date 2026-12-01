**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 2 pages (`/`, `404`)
- **Before** · 74 FAIL, 12 REFLEX (CSS WordPress surtout) ; une page noire et rose lisible, photographie forte ; title « WordPress »
- **Keeps** · tous les liens (devis Fillout, 5 PDF, `tel:`, `mailto:`, salle, matériel, Instagram, Facebook) · le noir et le rose · le serif d'affichage · la copie du chef · l'ordre one-page et les ancres
- **Files** · create : `sites/toque-chez-vous-legacy/` · delete : none
- **Shape** · Photographic (08), one-page ; draw 9f3833 (Split Studio, hero Index) refusé : le site n'a ni menu à prix ni carte à ouvrir, la photo est l'argument
- **Theme** · Spore (dealt 1/3, seed private-chef-caterer-seasonal-37b4·49644c6d·2026-12-01·r0), colourway `cellar`. Écartés : Atelier (clair, papier calcaire : contredit la scène noire d'origine), Midnight (bleu froid : trahit le rose de la marque)
- **Chrome** · nav : slab (pris du draw), bandeau « fêtes » conservé au-dessus · footer : statement
- **Hero** · Poster : photo de la sauce versée en plein champ, titre en bas à gauche (posture gardée)
- **Signature** · la sauce versée sur la pièce, plein champ, première chose vue
- **Sections** · Hero · Prestations (Rows) · Formules (Grid typographique, numéros romains) · Toque Box (Split) · Parcours (Steps 2x2) · En cuisine (Bento 7/5) · La Salle (Table) · Le chef (Split inversé) · Devis (Band) · Pied
- **Material** · real : tout le texte, les liens, le téléphone, l'e-mail, l'adresse de Spontin · pictures : 6 photos du client · absent : avis, prix, horaires, notes
- **Comp** · 2 comps, c1 retenue (voir `comp.md`)
- **Hero review** · hero-review: fix · 3 findings · 3 resolved (self: aucun outil Agent en session ; grille de `review-hero.md`) · comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)
- **Motion** · still (Spore : état seulement) · aucun reveal, aucun mouvement de défilement, un fondu de 220 ms sur le menu mobile
- **Sweep** · phase 3

## Approche

Macrostructure 08 Photographic (empreinte : Heading petit sur la photo | Body bandes photo et sections typographiques | Divider bord de l'image | Button lien typographique ou pilule | Image plein champ | Reveal aucun). Posture : one-page gardé, immersif calme, un seul pattern de scroll prévu (aucun en phase 1).
Dérogations : bandeau « fêtes » gardé mais sans bouton « × » (phase 2) ; Steps gardé malgré « leave out » du draw car le parcours en 4 étapes est réel et fait partie de la copie ; `waive 8` (séquence gardée, composition neuve) ; `vh` en `dvh` ; carrousel : aucun.
Test miroir : un voisin « chef à domicile » aurait la même séquence mais pas le roman des numéros I. II. III. en rose sur les formules ni la sauce versée en plein champ sous un slab ; décision changée par rapport au draw : hero Poster au lieu d'Index.

## Thème

Spore : fond brun-noir chaud, encre parchemin, Young Serif sur Instrument Sans, un seul rose. Le rose d'origine n'est pas lisible dans le CSS (aucun hex de marque trouvé) : l'accent Spore `oklch(77% 0.09 30)` le remplace, noté pour vérification contre le logo.

## Tokens

Voir `src/styles/tokens.css` (scaffold Spore, non modifié) et `base.css`. Polices : Young Serif (display, un poids), Instrument Sans (corps et labels).

## Composants

- **Carte / formules** : pas de carte à prix (tarif sur devis) ; les trois formules sont une grille de trois colonnes typographique, filets verticaux, numéro romain en rose, lien PDF souligné. Pas d'icônes.
- **Horaires** : aucun horaire connu (service sur devis) ; section absente, pas de faux horaire ; contact, adresse et téléphone clôturent la page.
- **Pied** : statement (la baseline en grand), trois colonnes (contact, découvrir, suivre), `data-credits`, puis `<KywFooter />`.
- **Photo** : `<figure><div data-slot data-alt>`, `width`/`height`, `object-position`, hero `fetchpriority="high"`, autres lazy, légende = un fait du sujet.
- **Nav** : slab sticky 72 px, liens non trackés, lien de la section en cours marqué `aria-current` (IntersectionObserver, bordure rose), CTA « Demander un devis » en contour (le plein est celui du hero, F4) ; sous 60rem, bouton « Menu » et feuille Popover plein écran (Escape et clic extérieur natifs, se ferme au clic d'une ancre). Bandeau fêtes : bouton « × » réel, visible seulement avec script, mémorisé pour la session.
- **Bouton** : primaire plein rose 48 px, contour 44 px (nav), fantôme 48 px ; états default, hover (`@media (hover: hover)`), focus-visible (anneau global 2 px, 3:1), active (descend de 1 px et fonce), disabled (trois canaux, défini mais inutilisé). Chargement, erreur, succès : sans objet, aucune requête.
- **Formulaire** : aucun. Le devis est le formulaire Fillout d'origine, lien externe conservé tel quel ; pas de faux envoi (70).
- **Carte, switcher, horaires** : sans objet (pas de carte à prix, pas d'horaire connu).
- **Reveal** : aucun (Spore : « nothing reveals »), rien de caché au repos, page identique sans script.
- **Grain** : éclats clairs de `texture.md` § 1 sur `.sec--band` et `.sec--well` seulement, à 0,05 (plafond sous texte courant), jamais animé.

## Sur-utilisation

- [x] 1. Hallmark audit lancé · preuve : `.hallmark/before.txt`, `AUDIT.md`
- [x] 2. SKILL.md, redesign.md, layout.md, macrostructure 08, thème spore.md lus · preuve : ce fichier
- [x] 3. deal, draw, scaffold, log de rotation · preuve : `.logs/legacy-deal.log`, `legacy-draw.log`, `legacy-scaffold.log`
- [x] 4. Stamp en première ligne de `page.css` · preuve : `src/styles/page.css:1`
- [x] 5. Comp avant build · preuve : `.hallmark/comps/c1.html`, `comp.md`
- [x] 6. sloplint rendu sur URL servie sous la base · preuve : `.logs/legacy-lint2.log`
- [ ] 7. anatomy.md, imagery.md, craft.md, gates.md § 1 à 4, patterns.md, flow.md lus en entier : non, lus par plages ciblées (patterns, interaction-and-states, microinteractions, texture, review-hero, gates § waivers) faute de budget de réponses ; reste à la phase 3
- [x] 8. Section count : neuf sections de contenu, WARN 59 compté avec les deux pieds, `dismissed 59` · preuve : `src/styles/page.css:5-9`, `.logs/tcv-p2-lint4.log`

### Phase 2

- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : `grep "transition: all"` = 0 ; transitions `opacity`, `transform`, couleurs seulement (`page.css`)
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `base.css:8` (anneau 2 px `--color-focus`, sans transition)
- [x] 7. Fallback reduced motion sur chaque animation ; contenu visible sans script (27, 62) · preuve : `page.css` dernier bloc `prefers-reduced-motion`, `base.css:25` ; rendu sans JS : h1 opacité 1, bouton × masqué (`.logs/tcv-p2-check.log`)
- [x] 17. Hero en `svh` (6a) · preuve : `.hero { min-height: max(32rem, calc(100svh - 7.25rem)) }`, aucun `vh` ni `100vw` dans les feuilles
- [x] 19. Sticky non superposés (56) · preuve : un seul sticky (`.nav`, top 0, `--z-sticky-nav`), le bandeau défile ; `scroll-padding-top` 96 px > 72 px
- [x] 20. Radios-onglets gardés (53) · sans objet : aucun switcher
- [x] 21. Vidéo de fond (28a, 28b) · sans objet : aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · sans objet : aucun reveal, rien de caché au repos
- [x] 23. États d'input (39a) · sans objet : aucun champ ; `.btn:disabled` défini à trois canaux
- [x] 24. Tooltip et auto-rotation (17, 18) · sans objet : aucun des deux
- [x] 29. Aucun faux envoi (70) · aucun formulaire ; le devis est un lien Fillout externe
- [x] 30. SVG décoratifs `aria-hidden` (33) · aucun `<svg>` ; grain en pseudo-élément ; logo `alt=""` dans un lien à `aria-label`
- [x] 48. Hover : un signal, conteneur, pas sur non-interactif, pas de rebond, pas de toast (11, 12, 16) · preuve : `@media (hover: hover)` dans `page.css`, easing `--ease-out`
- [x] 49. `:active`, `:disabled`, contrôles 44 à 52 px (26b, 39b) · preuve : `.btn` 48 px, `.btn--line` et `.menu-btn` 44 px ; mesures desktop `[44,48,48,...]` ; 375 : aucune cible sous 44 px hors barre de dev Astro
- [x] 56. Un primaire rempli (F4) · le CTA de la nav est en contour, un seul plein par écran
- [x] 58. Une recette de conteneur, pilule limitée aux contrôles (F7) ; aucun pattern de scroll (F8) · preuve : pilules = boutons seulement
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css:4-6`
- [x] 72. Responsive · preuve : breakpoints 60rem et 40rem, `(hover: hover)`, `(pointer: coarse)` (cibles 44 px des liens), tableau restacké à 40rem, safe-area dans `.container` + `viewport-fit=cover` ; scrollWidth = largeur à 320, 375, 768, 1440 ; bouton le plus long tient à 320 (padding réduit sous 24rem)
