**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full, contenu et wiring gardés, système et composition neufs
- **Before** · `.hallmark/before.txt` (sloplint du site d'origine : 25 FAIL, 9 REFLEX, 6 WARN, dont contrastes < 3:1, h1 hors pli, 351 mots sur un écran)
- **Keeps** · one-page (accueil) plus la carte, tel:, mailto:, Facebook, itinéraire, horaires, prix, paiements
- **Files** · `src/layouts/Base.astro`, `src/components/{Nav,Rows,Horaires,Pied}.astro`, `src/pages/{index,carte,404}.astro`, `src/data/site.ts`, `src/styles/{tokens,base,page}.css`
- **Shape** · Catalogue (draw a75421), une page d'accueil et la carte en route propre
- **Theme** · Halftone, dealt 1/3 (seed restaurant-namur-fast-food-c3c7·79635076·2026-12-01·r0), crème, encre brun-noir, un vermillon ; écartés : Squeeze (vert forêt et pastel, trop « fruit frais »), Paste-up (kraft et jaune fluo, trop marché de nuit)
- **Chrome** · nav : barre collante, nom à gauche, quatre liens, bouton « Appeler le comptoir » (draw : barre de recherche, écartée : pas de recherche sur deux routes) · footer : énoncé
- **Hero** · Ledge : texte à gauche, photographie carrée sur champ vermillon à droite, trame de points sur le bord gauche du champ
- **Signature** · « 600 g » en affiche vermillon à côté des quatre étapes numérotées
- **Sections** · Hero · Le plat (affiche + étapes) · Classiques (catalogue de sept bols) · Bande (énoncé, encre) · À la maison (photo + texte) · Trois colonnes (groupes, livraison, événements) · Horaires · Pied
- **Material** · real : carte, prix, horaires, paiements, services · pictures : 26 photographies du client (probablement retouchées ou générées, à confirmer) · absent : avis, logo, photos du lieu, note Google, portrait des frères (écarté)
- **Comp** · 2 built, no key, c1 chosen (`comp.md`)
- **Sweep** · phase 3

## Approche

Macrostructure du site d'origine : one-page à bandeau photo (empreinte Heading|Body|Rule|Button|Image|none) plus huit pages de menu chargées en JavaScript. Posture gardée : accueil unique et calme, aucune chorégraphie de scroll. Dérogations : les huit pages de menu fusionnent en `/carte/` ; bandeau photo sombre devient Ledge ; cookies et crédit MimP retirés (lignes `dropped` en tête de `page.css`) ; gabarit « hero, étapes, cartes, CTA » : séquence gardée, composition neuve (`waive 8`).
Test miroir : un voisin avec le même site obtiendrait un fond sombre doré et une liste ; ici crème, vermillon, Ultra et trame de points, et l'affiche « 600 g » : la combinaison n'est pas celle d'un voisin (autres restaurants du journal : Vellum, Solstice, Atelier, Garden, Hedgerow).

## Thème et jetons

Source : `src/styles/tokens.css` (scaffold Halftone). Papier `--color-paper` crème, encre `--color-ink`, accent vermillon `--color-accent`, accent pressé `--color-accent-deep`, filet `--color-rule`. Display : Ultra 400 (hébergé, `public/fonts/`), corps : Chivo 400/500/700. Rayons : 3 px sur boutons, 0 ailleurs. Filets : 3 px encre (`--rule-bar`), 1 px (`--rule-hair`). Pas d'ombre. Trame : point 3 px sur cellule 12 px.

## Composants

- **Carte** : Rows (`Rows.astro`) : filet de 3 px, nom en Chivo 700 à gauche, prix en Ultra `tabular-nums` à droite, filets fins entre les lignes, note sous le nom ; jamais de tuiles icône ni de carte dans une carte. Sur `/carte/`, une section par catégorie, titre collant à gauche sur 4 colonnes, lignes sur 8. Switcher midi/soir refusé : la carte n'a pas ce découpage.
- **Classiques** : catalogue de tuiles photographie carrée, nom et prix sous un filet ; la première sur 2 × 2, les deux dernières en bandeau 2 : 1 (layout.md § 5).
- **Horaires** : Schedule en `<dl>`, `<time>`, samedi et dimanche « Fermé » en `--color-muted`, jamais barré, pas d'icône ; dits une fois, dans la dernière section (le pied donne adresse, contacts, commande de groupe). Jour courant : phase 2.
- **Pied** : statement (phrase en Ultra, trois colonnes adresse / commande de groupe / contacts, `data-credits`), puis `KywFooter`.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, hero `fetchpriority="high"`, les autres `loading="lazy"`, légende seulement quand elle dit un fait.
- **Nav, bouton, formulaire, reveal** : phase 2 (menu mobile, barre d'appel collante, jour courant).

## Sur-utilisation

- [x] 1. Hallmark SKILL.md, § The Floor lu · preuve : stamp en tête de `src/styles/page.css`
- [x] 2. Audit sloplint du site d'origine · preuve : `.hallmark/before.txt`, `AUDIT.md`
- [x] 3. deal / draw / scaffold / stamp avec `--log` · preuve : `.hallmark/log.json` du dépôt (deal r0 ; draw a75421)
- [x] 4. Comp avant build, deux comps capturées · preuve : `.hallmark/comps/c1.png`, `c2.png`, `comp.md`
- [x] 5. Floor 0 FAIL au sloplint (sans rendu) · preuve : `sloplint src --genre playful` : 0 FAIL, 0 WARN, 1 WAIVED (23)
- [ ] 6. sloplint `--render` sur le build : phase 3
- [x] 7. Aucun tiret cadratin, apostrophes typographiques, « Maquette KYW » et noindex sur les trois pages · preuve : grep sur `dist/six-boulettes/legacy/`
