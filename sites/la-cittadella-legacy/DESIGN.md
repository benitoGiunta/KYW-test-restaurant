**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full · 7 routes + 404 (/, /la-carte/, /livraison/, /offres-speciales/, /reserver/, /commander-a-l-avance/, /contact/)
- **Before** · Floor 54/58/63/67, Reflex 8/9/44c/59/75/77 : gabarit GloriaFood bleu acier et orange, horaires en image
- **Keeps** · routes (hors 10 pages SEO), `tel:`, Facebook, destinations de commande et réservation (site d'origine), code ECO-10, zones de livraison, histoire du pizzaïolo, carte (87 lignes)
- **Files** · create : tout `sites/la-cittadella-legacy/` ; dropped : 10 pages « livraison pizza Namur <quartier> » (liste sur /livraison/), captcha, langue EN, cookies Oracle
- **Shape** · Marquee Hero (kept), draw 2188c5 · editorial · job book
- **Theme** · Solstice, dealt 1/3 (cream, warm brown, Yeseva One, vermilion) · écartés : Vellum (blackletter trop archaïque), Ink (teal froid). Le bleu acier et l'orange sont ceux du gabarit plateforme, pas une marque : le vermilion les remplace.
- **Chrome** · nav edge-aligned sticky · footer index columns
- **Hero** · Marquee : titre pleine largeur, photo réelle pleine largeur dessous (draw : Counter ; origine : Poster ; échanges justifiés dans comp.md)
- **Signature** · le titre qui remplit le premier écran sur la vraie pizza ; ECO-10 en grand sur bande brune
- **Sections** · Hero · Rows (carte) · Split (histoire) · Table (livraison) · Band (offre) · Schedule + adresse · Footer
- **Material** · real : carte, prix, zones, horaires, adresse, histoire · pictures : pizza client, 2 mises en scène client, 1 placeholder · absent : avis, notes, e-mail, nom du pizzaïolo
- **Comp** · c2 (comp.md) · **Sweep** · phase 3

## Système
- Papier oklch(94% 0.03 80), encre oklch(27% 0.05 50), accent vermilion oklch(54% 0.20 24), or réservé aux filets. Yeseva One, Archivo, Archivo Narrow.
- Boutons : pill vermilion 48 px, secondaire souligné 2 px. Carré ailleurs ; puits : bordure 2 px, filet or inset, ombre dure.

## Thème
Solstice, dealt 1/3, seed restaurant-namur-italian-pizzeria-0a23·c8cbb7fe·2026-12-17·r0.

## Approche
Macrostructure 03 Marquee Hero, empreinte `Serif|Sans|Rule|Button|Image|Reveal`, multi-pages, calme. Dérogations : hero Poster vers Marquee, 10 pages SEO fusionnées. Test miroir : une autre pizzeria obtiendrait la carte en rangées, pas le titre pleine largeur sur la pizza réelle avec la bande ECO-10.

## Composants
- **Carte** : Rows sur l'accueil (prix à droite `tabular-nums`, « dès » en petit) ; /la-carte/ : un bloc par catégorie, titre sur 4 colonnes, liste nom/prix sur 8. « Client » (donnée de plateforme) devient « Ta pizza ».
- **Horaires** : Schedule en `<table>`, mercredi en `--color-muted`, jour courant par script (phase 2), pas répétés dans le pied.
- **Pied** : index columns (adresse, pages, quartiers), `data-credits`, puis KywFooter.
- **Photo** : `data-slot` + `data-alt`, `width`/`height`, `srcset`, hero `fetchpriority="high"`, autres lazy.

## Sur-utilisation
- [x] 1. Audit lancé · preuve : `.hallmark/before.txt`, AUDIT.md
- [x] 2. deal/draw/scaffold/stamp · preuve : `src/styles/page.css:1-7`
- [x] 3. Comp avant build · preuve : `.hallmark/comps/c1.png`, `c2.png`
- [x] 4. Aucun tiret cadratin · preuve : grep dans `src/` : 0
- [ ] 5. sloplint --render complet : phase 3 (stage hero lancé en phase 2 : FAIL 34 faux positif, base.css:2 porte overflow-x: clip ; WARN 49 nowrap posé dans .btn, page.css:21)

### Phase 2
- [x] 2. Pas de `transition: all` ni d'animation de géométrie (10a) · preuve : grep `transition: all` : 0 ; transitions listées en `transform`/`opacity`/couleurs, `page.css:21`, `page.css:184`
- [x] 6. `:focus-visible` partout, instantané, 3:1 (26a, 15) · preuve : `base.css:6`, `page.css:29` (`transition: none`), `page.css:85-86` (rangée), `page.css:127` (or sur la bande brune), `page.css:162` (inset sur champs)
- [x] 7. Fallback reduced motion sur chaque animation, contenu visible sans script (27, 62) · preuve : `page.css:186`, `base.css:25` ; test navigateur JS coupé : opacité 1 sur les 10 `[data-reveal]` ; reduced : 1/none
- [x] 17. Hero en `dvh`/`svh` (6a) · preuve : `page.css` `.hero__media` 38dvh, `32svh` sous 60rem ; grep `[0-9]vh` : 0
- [x] 19. Un seul sticky, `scroll-padding-top` = `--nav-h` + 16 px (56) · preuve : `page.css:11-13`, menu popover en couche supérieure
- [x] 20. Radios-onglets : sans objet, aucun switcher (carte en blocs par catégorie, ancres), voir Décisions ETAT.md
- [x] 21. Vidéo de fond : sans objet, aucune vidéo
- [x] 22. Reveal sous `.js` seulement (62) · preuve : `page.css:182-184` ; saut de scroll couvert (`src/scripts/page.ts`), 0 bloc masqué après saut en fin de page
- [x] 23. États d'input (39a) · preuve : `page.css:155-168` (bordure 1 px constante, ring inset, invalide par couleur + texte + `aria-invalid`, disabled par fond, tirets, curseur)
- [x] 24. Tooltip et auto-rotation : sans objet, ni l'un ni l'autre
- [x] 29. Aucun faux envoi (70) · preuve : `contact.astro` `data-endpoint=""` `novalidate`, message « Rien n’a été envoyé : ce formulaire n’est pas encore relié. », test navigateur
- [x] 30. SVG décoratifs : aucun SVG dans les pages ; les barres du menu sont du CSS `aria-hidden`
- [x] 48. Hover : un signal, sur le conteneur (rangée de la carte, fond), sous `@media (hover: hover)`, aucun rebond, aucun toast (11, 12, 16)
- [x] 49. `:active`, `:disabled`, contrôles 48 px, `nowrap` (26b, 39b, 49a) · preuve : `page.css:21-33` ; test 320 à 1920 sur 7 pages : aucun bouton replié, aucun débordement
- [x] 56. Un primaire rempli par vue (F4) · bouton de nav « Commander » et primaire du hero ne sont pas côte à côte ; secondaires typographiques
- [x] 58. Une recette de conteneur ; un reveal, aucun pattern de scroll (F8) · pilule limitée aux boutons pleins
- [x] 63. `::selection`, `caret-color`, `scrollbar-color` (F16) · preuve : `base.css:3-5`
- [x] 72. Responsive : breakpoints 60rem et 40rem, plus 75rem et 22,4rem propres à la nav, `(hover: hover)`, `(pointer: coarse)`, tables restackées (`data-label`), `dvh`/`svh` · preuve : tests 320, 360, 375, 768, 961, 1024, 1280, 1440, 1920
- Stamp : `hero-review: ship · 0 findings bloquants (self, aucun sous-agent disponible en session d'agent)` ; `comp: 2 built, no key · c2 chosen · reproduced (checked at 1280x800)`
