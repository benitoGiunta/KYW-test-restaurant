# DESIGN.md · The Royal Snail, variante legacy

**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full (contenu et liens gardés, système et composition neufs)
- **Before** · `.hallmark/before.txt`, `before.json` (6 pages rendues du site WordPress/Elementor d'hôtel)
- **Keeps** · les 7 routes (accueil, nos chambres, wellness, séminaire, la table, contact, emploi), les liens externes (Cubilis, PDF wellness, Cavo, Wine&More, réseaux, emploi), `tel:` et `mailto:`
- **Files** · `src/layouts/Base.astro`, `src/components/*`, `src/pages/*`, `src/styles/{tokens,base,page}.css`, `src/data/{site.ts,carte.json}`
- **Shape** · Multipage house site (annuaire d'hôtel : une maison, quatre portes) ; draw 5ac8d0 (Marquee Hero, Index, masthead, colophon block, barre de réservation collante)
- **Theme** · Atelier, dealt 2/3 (seed `restaurant-namur-hotel-restaurant-a3f2·7812cee0·2026-11-30·r0`). Écartés : Vellum (blackletter, l'hôtel n'a ni cave ni registre gothique), Spore (sombre et bougies : le site d'origine est clair et aéré, la moitié des photos sont lumineuses).
- **Chrome** · nav : masthead (nom en Sentient, téléphone, liens, bouton de réservation) · footer : colophon block
- **Hero** · Poster sur `/` (terrasse et piscine en plein cadre, carte de papier en bas à gauche), Banner sur les pages intérieures, Index sur `/la-table-du-royal-snail` (la carte s'ouvre : sommaire numéroté à droite)
- **Signature** · la terrasse en bois et la piscine en plein cadre, avec la carte de papier (stock) posée comme une fiche de maison
- **Sections** · Hero · Statement (la table) · Portes (index ruled) · Menus (deux cartes + rangées) · Horaires, adresse et réservation · Pied
- **Material** · real : adresse, téléphone, horaires, carte (19 plats), deux menus, huit chambres avec m² et prix, forfaits séminaire, wellness (PDF), 12 photos du client · pictures : photos client, aucune photo de plat · absent : avis, métriques, logos
- **Comp** · 2 comps du premier écran (`.hallmark/comps/c1.html` image-led, `c2.html` type-led), c1 retenu
- **Sweep** · phase 3

## Approche

Le site d'origine est un site d'hôtel : le restaurant n'y occupe qu'une page. Macrostructure gardée : annuaire multipage, première porte sur l'accueil immersif. Posture : calme (le slider auto devient une seule photo, dérogation 18), pas de chorégraphie de scroll. Test miroir : un autre hôtel avec le même site n'aurait pas la table en bouton principal, la barre de réservation collante et la carte posée en Index ; ce choix est celui du job (réserver la table).

Dérogations : slider Swiper (3 vues) devenu une photo ; `vh` en `dvh` (6a) ; gabarit hero, portes, CTA : séquence gardée, composition neuve (`waive 8`) ; langues FR/NL/EN réduites au français (traductions à refaire hors maquette).

## Thème

Atelier : papier limé (`--color-paper`), encre brun profond, Sentient 300 pour les titres, Hanken Grotesk pour la lecture, un seul signal ardoise (`--color-accent`). Choisi parce que le site d'origine est clair, avec des titres serif (Cormorant) et un registre d'hôtel ; la matière du thème (carte de papier, filets) donne une maison plutôt qu'une brochure. Tokens : `src/styles/tokens.css`.

## Composants

- **Nav** : masthead, nom à gauche, téléphone à droite, liens et bouton de réservation sous un filet ; liens défilants sur mobile (phase 2 : menu).
- **BookBar** : barre collante basse, la table en premier (Sentient), téléphone, chambre via Cubilis.
- **Hero** : Poster (accueil), Banner (`PageHead`), Index (table). `<h1>` de sept mots ou moins, une phrase, un ou deux liens.
- **Carte** : Rows (nom col. 1 à 5, description, prix à droite `tabular-nums`), sommaire Index à droite du hero ; jamais de tuiles ni de carte dans une carte ; filets sans ombre (F24) ; nom et prix visibles au téléphone (F25).
- **Menus** : deux cartes de papier (`stock`), prix en Sentient.
- **Horaires** : Schedule en `<dl>`, `<time>`, jour fermé en `--color-muted`, jamais barré ; dits une fois par page, en fin ; dimanche marqué `data-placeholder` (à confirmer).
- **Pied** : colophon block (nom, adresse, téléphone, courriel, liens réels, crédit des photos), puis `KywFooter`.
- **Photo** : `<figure data-slot data-alt>`, `width`/`height`, `srcset` 800/1600, hero `fetchpriority="high"`, autres `lazy`.

## Sur-utilisation

- [x] 1. Audit `sloplint --before` du site d'origine · preuve : `.hallmark/before.txt` (531 FAIL, 194 REFLEX), AUDIT.md
- [x] 2. Deal puis draw contre le journal partagé · preuve : `.logs/rs-deal.log`, `.logs/rs-draw.log`, stamp `src/styles/page.css:1`
- [x] 3. Scaffold du thème, stamp en ligne 1 · preuve : `src/styles/page.css:1-3`
- [x] 4. DESIGN.md écrit depuis `tokens.css` · preuve : ce fichier
- [x] 5. Comp avant build, deux variantes sur un axe (image-led / type-led) · preuve : `.hallmark/comps/c1.html`, `c2.html`, comp.md
- [x] 6. Photos du client uniquement, WebP, `width`/`height` · preuve : `public/photos/`, `src/components/Photo.astro`
- [x] 7. Aucune donnée inventée (avis, métriques, histoire) · preuve : `src/data/site.ts` et `carte.json` copiés de `donnees.json`
- [x] 8. Pied KYW, noindex, mention sur chaque page · preuve : grep des 7 pages de `dist/royal-snail/legacy/`
- [ ] 9. sloplint `--render` sur serveur de dev · phase 2 (le lint statique de `dist/` ne lit pas le CSS externe : FAIL 26a et 34 sans valeur)
- [ ] 10. Motion, états, nav mobile, formulaire · phase 2
