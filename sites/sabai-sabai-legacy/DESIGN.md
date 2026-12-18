# Design : Thaï Café Forest (variante legacy)

**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full (contenu et wiring gardés, système et composition neufs)
- **Before** · 8 FAIL, 6 REFLEX, 4 WARN (`.hallmark/before.txt`) ; AUDIT.md
- **Keeps** · liens thai.cafe, tenshi.cafe, kiobox.eu, De Croock (Facebook) ; one-page (+ route /carte ajoutée, aucune supprimée) ; farm-to-table et KioBox ; fond nuit. Dropped : section « Green Energy » (titre seul), « Nouvel Index », « Se connecter »
- **Files** · `src/styles/{tokens,base,page}.css`, `src/data/{site.ts,carte.json}`, `src/components/`, `src/pages/{index,carte,404}.astro`
- **Shape** · Letter (draw b26c66), genre atmospheric, job : réserver une table, l'action dans la nav, le hero et la clôture
- **Theme** · Darkroom, dealt 1/3, seed restaurant-namur-thai-food-5635·9ee1ade4·2026-12-18·r0, colourway red (le rouge du logo Thaï Café). Écartés : Solstice (papier crème, contredit la nuit d'origine), Ribbon (instrument de sommeil, faders)
- **Chrome** · nav masthead : le nom au centre, la carte et les horaires à gauche, le groupe et Réserver à droite · pied « letter close » : « À table. », adresse, contacts, crédits
- **Hero** · Stage : le lunch à 20 € en titre, le Pad Thai à droite
- **Signature** · le prix du lunch posé à l'échelle d'une affiche face au Pad Thai
- **Sections** · Hero · Split (trois signatures de la carte) · Switcher (entrées, plats, desserts) · Rail (plats en photos) · Statement + Rows (De Croock, le groupe) · Schedule (horaires) · Close (réservation) · Pied
- **Material** · real : carte de 100 plats et prix, horaires 12 h 00 à 22 h 30, lunch 20 €, adresse, liens du groupe · pictures : 18 photos client (dix utilisées) · absent : avis, note, photos de salle et de façade, GPS, boissons détaillées
- **Comp** · 2 built, c1 chosen (comp.md)
- **Sweep** · phase 3

## Approche

Macrostructure du site d'origine : one-page de groupe, proche de 03 Marquee hero (marques en cartes). Gardé : une page qui ouvre sur l'offre, routes d'origine, sobriété. Dérogations : hero « Stage » photo à droite au lieu de trois cartes de marques (waive 8, séquence gardée, composition neuve) ; route `/carte` ajoutée pour 100 plats ; photos en couleur (voir Thème). Test miroir : un voisin avec la même chaîne thaï obtiendrait Poster plein écran ; ici le prix de l'offre est le visuel typographique, changement de décision assumé.

## Thème

Darkroom : noir chaud, encre blanc cassé, Sofia Sans Extra Condensed 200 en capitales sur Barlow, rayon 0, un signal. Colourway red : accent `oklch(62% 0.19 32)`, deep `oklch(44% 0.16 32)`. Les tokens sont ceux de `src/styles/tokens.css`. Dérogation : les photos du client (plats en studio sur ardoise noire) restent en couleur, le filtre gris du thème est levé dans `page.css` ; aucune teinte ajoutée.

## Composants

- **Carte** : Rows, nom en capitales 400 (col. 1 à 5), description (col. 6 à 10), prix à droite en chiffres tabulaires ; filets, pas de bordure ni d'ombre ; au téléphone nom et prix sur une ligne, description dessous. Accueil : Switcher entrées / plats / desserts (`role="tablist"`), premier panneau visible sans script, tous visibles sans script ; page `/carte` : index sticky par rubrique.
- **Horaires** : Schedule en bande de sept jours (`<dl>`, `<time>`), dit une fois ; jour courant : phase 2.
- **Pied** : letter close, 200 à 400 px, adresse, téléphone, e-mail, réseaux, crédits `data-credits`, puis `<KywFooter />`.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, `object-position`, hero `fetchpriority="high"`, autres `lazy`, légende = un fait (nom du plat).
- Nav, bouton, formulaire, reveal : phase 2 (états de base posés).

## Sur-utilisation

- [x] 1. Floor : couleurs et polices par tokens · preuve : `src/styles/page.css` (aucun littéral hors tokens ; sloplint 0 FAIL)
- [x] 2. overflow-x: clip, minmax(0, 1fr) · preuve : `base.css:2`, `page.css` grilles
- [x] 3. Stamp, critique et waivers dans les 40 premières lignes · preuve : `page.css:1-9`
- [x] 4. sloplint `--render` sur l'URL servie · preuve : 0 FAIL, 3 REFLEX (44c, 77, 79) listés dans ETAT.md
- [x] 5. Aucun tiret cadratin ni demi-cadratin · preuve : grep sur `src/`
- [ ] 6. 44c/79 (hero qui laisse du vide sous la ligne de flottaison) et 77 (deux sections fines) : à trancher en phase 2/3, ni waive ni answered encore
