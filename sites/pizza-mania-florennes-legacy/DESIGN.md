**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 4 pages (/, /review, /contact, /colofon) + 404
- **Before** · Floor 177 FAIL (couleurs en dur, #fff pur), Reflex 29 ; un gabarit Takeaway au bandeau de stock ; la carte complète et ses prix sont bons et restent
- **Keeps** · les 4 routes (menu, review, contact, colofon), la carte (75 lignes, prix, compositions), les horaires, la note Takeaway et ses 6 extraits mot pour mot, le lien de commande Takeaway, l'adresse, le téléphone (désormais `tel:`), la TVA et la BCE
- **Files** · create : tout `sites/pizza-mania-florennes-legacy/` · edit : `.hallmark/log.json` · delete : none
- **Shape** · Index-First (macrostructure d'origine gardée) · tirage 653457 : Letter + Poster + search-led refusés (pas de voix à la première personne, pas de photo, une carte de 75 lignes sans recherche réelle) · hero Index (la carte ouvrait) · empreinte `Slab head | Rows | Ink rule 3px | Spot button | One stand-in photo | No reveal`
- **Theme** · Halftone, dealt 1/3, seed `restaurant-namur-pizzeria-family-301e·3292c796·2026-12-11·r0` (papier crème, encre brun-noir, un vermilion, Ultra sur Chivo) · écartés : Squeeze (vert forêt et pêche : un traiteur de fruits, pas une pizzeria), Hum (papier déchiré et trois accents : trop enfantin pour une carte de 75 lignes). Pourquoi Halftone : un seul ton chaud, les prix lisibles comme une étiquette, aucune photo exigée.
- **Chrome** · nav : dalle d'encre, logo en tuile, quatre liens du site d'origine et une action (Commander) · footer : statement (une phrase en Ultra, les liens, KywFooter)
- **Hero** · Index : titre « 40 pizzas, de 10 à 15 € » à gauche, panneau des 10 rubriques avec prix à droite (colonnes 5fr / 6fr), trame de points entre les deux, jamais sous du texte
- **Signature** · la carte lue comme le dos d'une canette : dix rubriques, leur prix de départ en Ultra, au premier écran
- **Sections** · Hero (Index) · Les pizzas (Rows, 5 rubriques) · Photo (Showcase, remplaçante) · Mini Mania (Band, prix en affiche) · Pâtes, desserts, boissons (Grid 2 x 2 de listes) · Horaires et adresse (Schedule + faits) · Footer (statement)
- **Material** · real : la carte, les prix, les horaires, la note Takeaway, l'adresse, le téléphone, la TVA · pictures : le logo du client, deux photos de remplacement Wikimedia (une sous le hero, une sur /contact) · absent : e-mail, zone de livraison, histoire, équipe, note Google
- **Comp** · 2 built, no key · c1 chosen (voir comp.md)
- **Sweep** · phase 3 : `sloplint --render --kept` sur 4 routes, 0 FAIL, 0 REFLEX, 3 WAIVED (8, 83, 44c), 4 DISMISSED (49, F15, 77, 58 en NOTE), render tourné (`.logs/legacy-p3-sloplint5.log`)
- **Finish review** · self (pas d'outil Agent) : finish-review: self · 3 findings · 3 resolved 0 unresolved · gap: la ligne « aujourd'hui » débordait de sa boîte (72), corrigée par padding
- **Hero review** · self (pas d'outil Agent en session d'agent) : fix · 3 findings (hero au-delà du pli à 1015 px, puis trop court à 672 px, puis titre sur 4 lignes à 1280) · 3 resolved ; hero final 822 px sur 900

# Design system (écrit depuis `src/styles/tokens.css`)

## Approche
Macrostructure Index-First, empreinte `Slab head | Rows | Ink rule 3px | Spot button | One stand-in photo | No reveal`. Posture : hero Index, calme, aucun pattern de scroll (le thème tient immobile). Routes gardées : `/`, `/review/`, `/contact/`, `/colofon/`. Dérogations : bandeau de stock supprimé (83 : un tiers de photos au plus, ici deux remplaçantes), panier et bandeau de cookies Takeaway supprimés (`dropped`), gabarit « liste, panier » : séquence gardée, composition neuve (`waive 8`). Test miroir : une autre pizzeria obtiendrait « hero photo, trois cartes, CTA » ; ici la carte est le visuel et le prix l'affiche (Mini Mania à 8,90 € en Ultra de 240 px sur une bande spot). Décision changée par rapport au tirage : hero Index au lieu de Poster.

## Thème
Halftone (stock crème et vermilion). Papier `--color-paper` crème, encre `--color-ink` brun-noir, un seul spot `--color-accent` (boutons, trame, filets d'accent), `--color-accent-deep` pour l'appui et le texte spot de moins de 24 px. Polices : Ultra (titres, prix, chiffres) sur Chivo 400 / 500 / 700. Rayons : 3 px sur les boutons, 0 ailleurs. Filets : 3 px d'encre sur les listes, 1 px `--color-rule` entre lignes. Aucune ombre.

## Composants
- **Carte** : Rows. Rubrique à gauche (colonnes 1 à 4, nom en Ultra, collant au défilement), lignes à droite (colonnes 5 à 12) : nom en Chivo 700, description, prix en Ultra `tabular-nums` aligné à droite ; filets, pas de bordure ni d'ombre ; nom et prix visibles à 375. Les trois dernières rubriques en grille 2 x 2 (`.quatre`).
- **Horaires** : Schedule, `<dl>` + `<time>`, sept jours identiques (source : 17:30 à 22:00 tous les jours), pas d'icône, dits une fois par page ; le jour courant (`data-jour`) sera marqué en phase 2.
- **Pied** : statement, une phrase en Ultra sur l'encre, liens, crédits des photos, puis KywFooter.
- **Photo** : `<figure>` avec `data-slot`, `data-alt`, `data-placeholder`, `data-credits`, `width` / `height`, `srcset` 800 / 1600, `loading="lazy"`, légende = un fait sous le cadre (photo d'illustration à remplacer).
- **Offre (bande spot)** : fond `--color-accent-deep`, texte crème, le prix en Ultra de 240 px, la trame sur une piste à part.
- **Nav** (slab) : barre d'encre de 72 px ; au bureau 4 liens + bouton contour « Commander » ; sous 60rem un `<nav popover id="menu">` s'ouvre sous la barre (bouton « Menu » `popovertarget`, Échap et clic dehors natifs, fermeture au clic sur un lien par script) ; lien d'évitement « Aller au contenu » en premier.
- **Bouton** : primaire spot plein 48 px (un par page), lien typographique souligné au spot, contour sur dalle ; huit états, mouvement limité à un appui de 1 px (thème still).
- **Panneau des rubriques** (signature) : chaque ligne s'inverse (encre, papier) au survol ; ligne d'une seule pièce nom, nombre de lignes, prix.
- **Horaires** : le jour courant (Europe/Brussels) reçoit `aria-current="date"`, un fond papier-2 et le tag « aujourd'hui », posé par script, rien de caché sans script.
- **Pas de switcher de carte, pas de formulaire, pas de reveal** : 75 lignes lisibles d'un trait, la commande est Takeaway, le thème tient immobile.

## Sur-utilisation
- [x] 1. Hallmark skill suivie de bout en bout : audit, deal, draw, scaffold, comp · preuve : `.hallmark/before.txt`, `.hallmark/log.json` (entrée du 11/12/2026), `src/styles/page.css:1`
- [x] 2. Références Hallmark lues (SKILL.md, redesign.md, layout.md § 3 à 7, anatomy.md § book, macrostructures.md + 13, thème halftone.md et .jpg, texture.md § 2) · preuve : choix cités ci-dessus
- [x] 3. Stamp en ligne 1 de `page.css`, critique, waive, reworded, dropped dans les 40 premières lignes · preuve : `src/styles/page.css:1-12`
- [x] 4. Tirage tracé, échanges nommés (Letter, Poster, search-led refusés) · preuve : Picks, Shape
- [x] 5. Pas d'eyebrow, pas de capitales espacées, pas de tiret cadratin · preuve : contrôle Python sur `src/` et `dist/` (0)
- [x] 6. Mention KYW, noindex et KywFooter sur les 5 pages · preuve : grep des 5 `index.html` (1, 1, 1)
- [x] 7. Aucun chiffre inventé : note, nombre d'avis, prix, horaires viennent de `donnees.json` · preuve : `src/data/site.ts`
- [x] 8. Sloplint `--render --stage hero` : 0 FAIL, 0 REFLEX ; restent 3 WARN 49 (libellés longs des boutons : `white-space: nowrap` posé en CSS `page.css:25`, non vu par le linter) et la NOTE 58 (113 mots sur l'écran horaires et adresse) · preuve : `.logs/legacy-p2-sloplint4.log`
- [x] 9. Menu mobile, jour courant, états des contrôles : fait en phase 2 · preuve : `Nav.astro`, `Base.astro:31-43`, `page.css:25-41`
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) : transitions listées sur `background-color`, `color`, `transform`, `opacity`, `display` (allow-discrete) · preuve : `page.css:25`, `page.css:66`, `page.css:168`
- [x] 6. `:focus-visible` partout, instantané, 3:1 : `base.css:7` (outline 2px `--color-focus`), inversé sur dalle d'encre `page.css:55` et `page.css:159` · preuve : test clavier, 1er Tab = lien « Aller au contenu », 4e = bouton Menu
- [x] 7. Fallback reduced motion et contenu visible sans script (27, 62) : `base.css:25` (durées à 0,01 ms) ; aucun reveal ; sans JavaScript les 74 lignes de carte et le menu de bureau restent rendus · preuve : test `javaScriptEnabled: false`
- [x] 17. Hero sans `vh` : hauteur du contenu, aucun `vh` dans les feuilles · preuve : `grep vh src/styles` (0)
- [x] 19. Sticky non superposés : nav `top: 0` (`--z-sticky-nav` 300), rubrique de carte `top: 96px` (`--z-sticky` 200), `scroll-padding-top` 96 · preuve : `page.css:46`, `base.css:3`
- [x] 20. Radios-onglets : aucun (pas de switcher, voir Composants) · preuve : grep `type="radio"` (0)
- [x] 21. Vidéo de fond : aucune
- [x] 22. Reveal : aucun (thème still) · preuve : grep `data-reveal` (0)
- [x] 23. États d'input : aucun champ de saisie sur le site (le client n'avait ni formulaire ni réservation propre) · preuve : grep `<input` (0)
- [x] 24. Tooltip et auto-rotation : aucun
- [x] 29. Aucun faux envoi : aucun formulaire ; la commande est le lien Takeaway du site d'origine, conservé
- [x] 30. SVG décoratif `aria-hidden` : icône du bouton Menu `aria-hidden="true" focusable="false"` · preuve : `Nav.astro`
- [x] 48. Hover : un signal par conteneur (la ligne du panneau s'inverse, le bouton fonce), sous `@media (hover: hover)`, aucun hover sur les lignes de carte, ni rebond, ni toast · preuve : `page.css:30-35`, `page.css:69-72`
- [x] 49. `:active` (appui de 1 px) et `:disabled` / `aria-disabled` (opacité, curseur, barré) ; boutons 48 px, bouton de nav et Menu 44 px · preuve : `page.css:25-38`
- [x] 56. Un primaire rempli par page (« Commander sur Takeaway ») ; la nav porte un bouton contour, le lien téléphone est typographique · preuve : `page.css:25-38`
- [x] 58. Une recette de conteneur (filets d'encre), tag « aujourd'hui » seul arrondi (3 px) ; aucun pattern de scroll · preuve : `page.css:124`
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` thémés · preuve : `base.css:3-5`
- [x] 72. Responsive : breakpoints 60rem et 40rem, `(hover: hover)` et `(pointer: coarse)`, horaires en deux colonnes à 375, safe-area dans `.container` et `viewport-fit=cover`, aucun débordement de 320 à 1440 · preuve : `page.css:22`, `page.css:192`, test `scrollWidth`

## Phase 3 (QA, 11/12/2026)
Points restants, preuve commune : `sloplint --render` 0 FAIL 0 REFLEX (`.logs/legacy-p3-sloplint5.log`) et planches `.hallmark/shots/`.
- [x] 10. Pas de « A · B · C », flèche collée, point de statut · preuve : capture accueil 1440, le tag « aujourd'hui » est un libellé, pas un point
- [x] 12-14. Hero lisible à 1280x800, ~80 mots (NOTE 58 assumée), conteneur plafonné · preuve : sloplint 44b 0 FAIL ; `/review` : action remontée dans l'en-tête (`review.astro`, `.actions--tete`)
- [x] 16. `sloplint --render` : 0 FAIL, 0 REFLEX, render tourné · preuve : `.logs/legacy-p3-sloplint5.log`
- [x] 26. Aucune image cassée, crédits au pied · preuve : captures contact et accueil
- [x] 28. Liste 19 : aucun tiret cadratin, pas de « Tous droits réservés » ; titres jugés (« 40 pizzas, de 10 à 15 € », « Avis des clients », « Mentions légales », « Horaires ») sans tell français · preuve : grep sur `dist/` (0)
- [x] 34-36. Hero à deux éléments, forme non répétée (waive 8 documenté), coutures variées · preuve : planche 1440
- [x] 40-42. Pas de mot accentué, pas de mono, titres ≥ 40 px (sub-pages 44 waive 44c : pages à en-tête sans hero) · preuve : waive en tête de `page.css`
- [x] 44-46. Pas d'illustration, compteur ni faux produit ; clôture horaires, adresse, téléphone · preuve : planche contact 1440
- [x] 55-67. Finish : guillemets, tabulaires (`tabular-nums` prix et horaires), `lang`, `<title>`, description, rien de caché à 375 · preuve : `scrollWidth` = largeur de 320 à 1440 (script ciblé QA 3), captures 375
- [x] 68-71. Craft : tokens OKLCH, Ultra + Chivo, une ombre au plus, photo de remplacement créditée · preuve : `tokens.css`, `Pied.astro`
- [x] 72. Boîte tendue : ligne « aujourd'hui » avec padding-inline (plus de box-shadow) · preuve : sloplint 72 disparu
