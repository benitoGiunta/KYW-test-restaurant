**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full (contenu et wiring gardés, système et composition changés)
- **Before** · `.hallmark/before.txt`, `before.json`, captures dans `.hallmark/site-actuel/.hallmark/before/` : 6 FAIL, 1 REFLEX, 2 WARN (page vide, débordement, focus)
- **Keeps** · une seule page ; photo de salle en ouverture ; « Casa Mia à Vedrin », « Pizzeria » ; liens FR/NL vers la-carte.be (pied de page) ; fond sombre et accent orange ; calme, aucune animation
- **Files** · `src/styles/{tokens,base,page}.css`, `src/layouts/Base.astro`, `src/components/*`, `src/pages/{index,404}.astro`, `src/data/{site.ts,carte.json}`
- **Shape** · Photographic (macrostructure 08), swap du tirage « Narrative Workflow » (draw 85e8ca) : il n'y a aucun process à raconter, l'original est une photo seule
- **Theme** · Darkroom (dealt 1/3, seed restaurant-namur-italian-pizzeria-7456·fd754684·2026-12-17·r0). Écartés : Bloom (papier clair, ne garde pas le fond sombre de l'original), Midnight (bleu froid, contredit la brique et l'orange)
- **Chrome** · nav : bandeau d'une ligne (wordmark, trois ancres, « Réserver »), retrait au défilement en phase 2 · pied : statement
- **Hero** · Poster (swap de Ledge : la photo cliente porte l'écran), titre au bas à gauche, phrase et deux actions à droite
- **Signature** · la salle en plein cadre sous un titre en 200 capitales, et le prix d'entrée (pizzas dès 9 €) dans la phrase du hero
- **Sections** · Hero · La carte (Switcher Rows) · La salle (deux photos 7/5) · La maison (Rows sur well) · À table (Rail) · Horaires et adresse (Schedule + lieu) · Pied
- **Material** · real : nom, adresse, téléphone, horaires, 150 lignes de carte (10/10/2023), fournisseur de viande, tiramisu du week-end, 14 photos clientes · pictures : photos clientes seules, aucune photo de bibliothèque · absent : avis, note, équipe, histoire, e-mail affiché, réservation en ligne
- **Comp** · 2 comps, c1 (image-led) choisie, voir `comp.md`
- **Sweep** · phase 3

## Approche
Macrostructure **08 Photographic**, empreinte `Heading light capitals | Body Barlow | Divider hairline | Button outline+amber | Image full-bleed | Reveal none`. Posture : une page, calme, hero Poster. Dérogations : `vh` en `dvh` (6a) ; carte en liste d'un seul tenant (une page de 150 lignes plutôt qu'un renvoi vers l'annuaire) ; photos en couleur (waive 47b : les plats et le mur brique sont la matière). Test miroir : une pizzeria voisine tirerait rarement Darkroom, capitales hairline et carte à filets ; changement assumé : thème de photographe pour une pizzeria, accent orange de l'original gardé comme seul signal.

## Thème
Darkroom, colourway amber : l'original est anthracite et orange. `dealt 1/3, seed …r0`. Tokens dans `src/styles/tokens.css`.

## Composants
- **Carte** : Switcher (`role="tablist"`) Pizzas, Pâtes, Viandes, Entrées, Salades, Desserts, Boissons ; tous les panneaux visibles en liste sans script ; lignes en Rows (nom colonnes 1 à 5, description 6 à 10, prix à droite en chiffres tabulaires), filets, nom et prix visibles à 375. Référence : `layout.md` § 5.5 et 5.14.
- **Horaires** : Schedule en `<dl>`, `<time>`, jours fermés en `--color-muted` sans barré, dits une fois, en fin de page. Jour courant : phase 2.
- **Pied** : statement (une phrase en 200 capitales), liens (Facebook, fiche Google, la-carte.be FR et NL), crédits photo `data-credits`, puis `<KywFooter />`.
- **Photo** : `<div data-slot data-alt data-credits>` avec `width`/`height`, hero `fetchpriority="high"`, autres lazy, légende = un fait.

## Sur-utilisation
- [x] 1. Hallmark audit et sloplint avant · preuve : `.hallmark/before.txt`
- [x] 2. deal / draw / scaffold / stamp · preuve : `src/styles/page.css:1-3`, `.hallmark/log.json`
- [x] 3. Comp avant build · preuve : `comp.md`, `.hallmark/comps/c1.png`
- [x] 4. Floor 1 à 16 sur le source · preuve : sloplint src (1 FAIL 34 faux positif, `overflow-x: clip` porté par `base.css:2`)
- [ ] 5. Revue hero en contexte neuf et capture QA : phase 2 et 3
