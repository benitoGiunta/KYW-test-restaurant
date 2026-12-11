**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full, mode `redesign.md` § Depth : contenu et wiring gardés, système et composition neufs
- **Before** · `.hallmark/before.json` (16 liens, 23 champs, 3 pages rendues), `before.txt`
- **Keeps** · routes `/`, `/menu/`, `/contact/` ; Zenchef (rid 379188), `tel:+32 81 30 76 65`, `mailto:info@lebovesse.be`, Facebook, Instagram, PDF carte des boissons, lien « Menu des fêtes » vers l'affiche (copiée en `photos/menu-noel.jpg`) ; formulaire de contact (nom, e-mail, téléphone, message). `dropped` : bandeau Proximus Business Booster (publicité d'un tiers), widget Zenchef en surimpression (remplacé par le bouton vers la page de réservation), logo raster de 379 px dans la nav (remplacé par le nom en Gabarito, logo gardé dans le pied).
- **Files** · `src/styles/{tokens,base,page}.css`, `src/layouts/Base.astro`, `src/components/*`, `src/pages/{index,menu,contact,404}.astro`, `src/data/{site.ts,carte.json}`
- **Shape** · Feature Stack (draw 351afa), macrostructure d'origine : one-page + deux routes (macrostructure 08, empreinte `Heading|Body|Rule|Button|Image|none`)
- **Theme** · Squeeze, dealt 2/3, seed `restaurant-namur-belgian-brasserie-50d2·7ac874bb·2026-12-11·r0` : papier vert forêt, encre blanc chaud, Gabarito 800 et Manrope, pastilles pêche. Écartés : Vellum (gothique, trop médiéval pour une brasserie de quartier), Atelier (papier chaux et gris froid, perd le vert de la marque). Teinte du vert ramenée de 154 à 168 pour rejoindre le sapin du client (`rgb(57, 87, 81)` lu dans le CSS, `--color_4`).
- **Chrome** · nav : masthead, nom en Gabarito, trois pastilles et « Réserver » ; pied : colophon block (logo, contact, réseaux, crédits) puis KywFooter
- **Hero** · Counter : titre, une phrase, la carte blanche (réservation, téléphone, menu de Noël 55 €) à gauche, escalope à droite
- **Signature** · le prix du menu de Noël, 55 €, composé à 14 rem en Gabarito sur la bande verte
- **Sections** · Hero (Counter) · Noël (chiffre et liste) · Terrasse (photo pleine largeur sans titre) · Gibier (lignes à grande échelle sur la bande profonde) · Cuisine (lignes et photo) · Index de la carte · Horaires, adresse, réservation et photo · Pied
- **Material** · real : carte et prix, adresse, horaires, téléphone, Zenchef, menu de Noël · pictures : 8 photos du client · absent : avis, histoire, équipe, presse, modalités du à emporter (slot `.fill`)
- **Draw, swaps** · « prochains horaires en boutons » refusé (aucun créneau réel) : réservation par Zenchef ; hero Counter gardé ; Figures et Grid évités (les prix sont des lignes, une seule figure)
- **Comp** · 2 construits, sans clé, c1 retenu (`comp.md`)
- **Sweep** · phase 1 : sloplint src + 3 URL : 0 FAIL, 0 REFLEX ouvert (5 waived, 2 dismissed) ; phase 3 : revues

## Tokens (depuis `src/styles/tokens.css`)
Papier `oklch(41% 0.100 168)`, bandes `47%` et `34%`, encre `oklch(99% 0.005 90)`, atténué `90%`, filet `55%`, accent pêche `oklch(83% 0.115 56)` (contrôles seulement), carte `oklch(97% 0.012 85)`. Polices : Gabarito 800 (titres, chiffres), Manrope 500 et 700. Rayons 24 / 16 / pastille. Conteneur 1440, gouttière 64.

## Composants
- **Carte** : Rows, nom colonne gauche, prix à droite en Gabarito tabulaire, filets (F6, F24), description sous le nom, deux prix empilés (pâtes normal et maxi, mix grill 2 et 4 personnes) ; visible au 375 ; Rows en grande échelle pour le gibier.
- **Horaires** : Schedule en `<dl>` avec `<time>`, jour fermé sans objet (ouvert 7 jours), fin de page, dits une fois par page (pas répétés au pied).
- **Pied** : colophon block, logo, contact, réseaux, `data-credits`, puis KywFooter.
- **Photo** : `<div data-slot data-alt>` avec `srcset` 800/1600, `width`/`height`, `object-position`, hero `fetchpriority="high"`, légende hors du slot.
- **Nav, bouton, formulaire, reveal** : états de base posés ; finition en phase 2.

## Sur-utilisation
- [x] 1. Floor : tokens seulement, pas de littéral · preuve : sloplint src 0 FAIL
- [x] 2. Hallmark lu, deal et draw journalisés · preuve : `../../.hallmark/log.json`
- [x] 3. Pas de tiret cadratin, apostrophes typographiques · preuve : grep src
- [x] 4. Données réelles, `.fill` pour le à emporter (1 par page) · preuve : `Horaires.astro`
- [x] 5. noindex et pied KYW sur les 4 pages · preuve : grep dist
- [ ] 6. Animations, QA navigateur, revues : phase 2 et 3
