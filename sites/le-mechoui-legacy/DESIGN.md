**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** · full : contenu et routes gardés, système et composition neufs
- **Before** · page de commande Takeaway.com au domaine du restaurant (menu, avis, contact, mentions), 176 FAIL, 27 REFLEX (`.hallmark/before.txt`)
- **Keeps** · menu en page d'accueil, routes Menu, Avis, Contact, Mentions légales, lien de commande vers le-mechoui.be, avis Takeaway mot pour mot
- **Files** · `src/layouts/Base.astro`, `src/components/{Nav,Carte,Pied}.astro`, `src/pages/*`, `src/styles/page.css`, `src/data/{site.ts,carte.json}`
- **Shape** · Index-First (macrostructure d'origine gardée), tirage 9458ec : Marquee Hero écarté (aucune photo du restaurant, rien à défiler), Counter, nav edge-aligned et footer mast pris
- **Theme** · Ink, dealt 3/3 (seed restaurant-namur-moroccan-grill-92c7·d9d6b663·2026-12-17·r0) · écartés : Vellum (gothique, contresens pour une cuisine marocaine), Atelier (parfumerie et couture, matière étrangère au grill)
- **Chrome** · nav edge-aligned : nom à gauche, Menu, Avis, Contact, bouton Commander · footer mast : nom en grand, liens, adresse et téléphone, crédit photo
- **Hero** · Counter : titre, une phrase, Commander en ligne et Voir la carte ; à droite le comptoir, les prix « dès » de cinq catégories, calculés depuis la carte
- **Signature** · la liste de prix posée comme un comptoir dans le premier écran
- **Sections** · Hero (comptoir) · La carte (Switcher par catégorie) · Énoncé et photo · Avis (figures + citations) · Venir (adresse, téléphone, horaires à confirmer, commande) · Footer
- **Material** · real : carte de 59 plats, adresse, téléphone, 5/5 sur 752 avis Takeaway · pictures : 1 photo de banque (tajines, Wikimedia) marquée placeholder · absent : horaires, e-mail, histoire, équipe, réseaux
- **Comp** · 2 built, no key · c1 chosen (titre à gauche, comptoir à droite : la lecture commence par le nom du lieu)
- **Sweep** · phase 3

## Tokens (depuis `src/styles/tokens.css`)
Papier `oklch(99.5% 0.003 100)`, bande `--color-paper-2`, encre `oklch(16% 0 0)`, teal `oklch(50% 0.095 188)` (proche du vert foncé du client, lu sur la capture), Epilogue 700 sur 400, rayons 12/10, filets 1px.

## Approche
Mêmes routes que l'original (`/` menu, avis, contact, mentions ; slugs français au lieu de review et colofon, dérogation). Posture calme, aucun pattern de scroll. Dérogations : bandeau cookies Takeaway, panier et onglets sticky supprimés (dropped) ; `waive 8` séquence gardée. Test miroir : un voisin avec ce site (menu Takeaway) ferait des tuiles et un bandeau photo ; ici le prix « dès » devient le hero et la carte est en filets, la combinaison diffère.

## Composants
- **Carte** : Rows (nom col. 1 à 5, description 6 à 10, prix à droite `tabular-nums`) ; Switcher par catégorie, `role=tablist`, tous les panneaux visibles sans script, flèches et Home/End au clavier.
- **Horaires** : inconnus, un slot `.fill` dans un `dl` (adresse, téléphone, horaires), dits une fois à la fin de l'accueil et sur Contact.
- **Pied** : mast, `data-credits`, puis KywFooter.
- **Photo** : `<figure data-slot data-alt data-placeholder>`, `width`/`height`, lazy, légende « Photo d'illustration ».
- **Nav, bouton, reveal** : états de base posés ; finition en phase 2.

## Sur-utilisation
- [x] 1. Le Floor lu en entier · preuve : SKILL.md § The Floor
- [x] 2. Audit avant refonte · preuve : AUDIT.md, `.hallmark/before.txt`
- [x] 3. Deal, draw, scaffold, stamp · preuve : `src/styles/page.css:1-3`
- [x] 4. Deux comps avant build · preuve : `.hallmark/comps/c1.png`, `c2.png`, comp.md
- [x] 5. Aucune couleur ni police hors tokens · preuve : grep `#`/`rgb(` = 0 dans page.css
- [x] 6. Photo du client prioritaire : aucune photo du restaurant, stand-in marqué placeholder · preuve : `src/data/site.ts` photos
- [ ] 7. sloplint --render : la passe statique signale 26a/34 (feuille externe au HTML) ; à relancer avec --url en phase 3
