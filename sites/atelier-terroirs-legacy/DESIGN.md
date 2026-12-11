# DESIGN · L'Atelier Terroirs (variante legacy)

**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Before : `.hallmark/before.txt` (32 FAIL, 7 REFLEX). Keeps : 8 routes, copie, téléphone, liens externes (fetes, carte-cadeau, réservation en ligne, réseaux), vert profond et terracotta (devenue pêche).
- Files : `src/styles/{tokens,base,page}.css`, `src/layouts/Base.astro`, `src/components/*`, `src/pages/*`.
- Shape : Feature Stack. Theme : Squeeze (dealt 2/3, seed restaurant-namur-belgian-terroir-cd21·2a1fa241·2026-12-11·r0). Écartés : Vellum (parchemin et gothique, trop patrimonial pour une mascotte dessinée), Spore (noir café, perd le vert de la marque).
- Chrome : pilule flottante verte. Hero : Counter. Signature : le téléphone et les prix en figures Gabarito sur le vert.
- Sections : hero, bande photo du bar, formule du moment (figures 24 € et 29 €), suggestions en Rows, bar, vignerons en tuiles, « et aussi » en tuiles, horaires et adresse. Material : photographies du client (aucune de plat). Comp : c1. Sweep : phase 3.
- Draw 5508e9 : repris tel quel (Feature Stack, Counter, floating pill, footer statement).

## Approche
Macrostructure conservée : site multipage Odoo, nav pilule, hero d'accueil, carte, pages d'offres. Posture calme, aucun scroll animé. Dérogations : bandeau carte-cadeau pleine largeur devenu tuile (83) ; bouton flottant remplacé par le compteur et la nav (réservation toujours à portée) ; cookies et snippet cassé supprimés (`dropped`). Test miroir : un voisin vert + crème obtiendrait un site à ardoise ; ici le vert devient tout le fond et le téléphone est la figure, ce qui change la décision de couleur du fond.

## Thème (tokens.css)
Papier `--color-paper` vert oklch(41% .10 154), encre blanc chaud, accent pêche (contrôles seulement), carte blanche chaude une fois par page. Gabarito 800 (titres, prix), Manrope 500/700 (texte). Polices auto-hébergées (`public/fonts`).

## Composants
- Carte : Rows, titre colonnes 1 à 5, prix à droite en `tabular-nums`, filets 1 px, mobile titre + prix sur une ligne. Rubriques en pastilles d'ancre.
- Horaires : Schedule en `<dl>`, `<time>`, dimanche en `--color-muted` non barré, une fois (accueil, fin de page).
- Pied : statement (accroche factuelle, téléphone en figure, adresse), plan, réseaux, crédits, puis KywFooter.
- Photo : `<figure>` `width`/`height`, hero-bande `fetchpriority="high"`, autres lazy, légende = un fait ; images des vins créditées « à confirmer ».
- Nav : pilule, `<details>` en dessous de 70 rem (comportement abouti en phase 2).

## Sur-utilisation
- [x] 1. Floor, sloplint src · preuve : `.logs/legacy-slop2.log` (reste le faux positif 34, base.css porte overflow-x: clip)
- [x] 2. Deal, draw, scaffold, stamp · preuve : `src/styles/page.css:1-5`
- [x] 3. Comp avant build · preuve : `comp.md`
- [x] 4. Gate 19 : aucun tiret cadratin ou demi-cadratin · preuve : contrôle Python sur `src` et `dist`
- [x] 5. Gate 54 : eyebrows supprimés avant `h2` · preuve : sloplint
- [ ] 6. Reflex 26b états complets : `:disabled` ajouté, `:focus`/`:hover` posés ; états eight complets en phase 2
