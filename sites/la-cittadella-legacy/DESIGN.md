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
- [ ] 5. sloplint --render : phase 3
