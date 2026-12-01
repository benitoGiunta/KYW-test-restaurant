**Hallmark · v2.0.0 · variante legacy KYW**

- **Redesign** : full (contenu et wiring gardés, système et composition neufs).
- **Before** : Squarespace, 3 pages (accueil, menu, presse), fond blanc, typo monospace condensée, logo manuscrit rouge, widget Zenchef flottant. Voir AUDIT.md.
- **Keeps** : routes `/`, `/menu`, `/presse` ; carte complète avec prix ; adresse, téléphone, e-mail, Instagram ; lien de réservation Zenchef (chezrouge.be) ; dessin de façade, logo, scan Le Vif ; ton de bistrot.
- **Files** : `src/layouts/Base.astro`, `src/components/{Nav,Close}.astro`, `src/pages/{index,menu,presse,404}.astro`, `src/data/site.ts`, `src/styles/{tokens,base,page}.css`.
- **Shape** : Narrative Workflow, multi-pages, posture calme. Macrostructure d'origine : minimaliste centrée type 08 (une colonne, titres mono, dessin) ; empreinte `Heading|Body|Divider|Button|Image`.
- **Theme** : Ink (dealt 3/3, seed `restaurant-namur-bistro-neighbourhood-e362·d2a95e4e·2026-12-01·r0`). Papier blanc, noir sans teinte, un seul accent. Écartés : Vellum (blackletter et parchemin, trop patrimonial pour un bistrot de 2026) ; Spore (sombre, rose huître, contredit le fond blanc et le rouge du client).
- **Chrome** : masthead (liens à gauche, logo au centre comme l'original, Réserver et Instagram à droite).
- **Hero** : Counter (adresse, téléphone, bouton réserver en rangées) à gauche, dessin de façade à droite.
- **Signature** : rangées mono (IBM Plex Mono) sur filet noir, prix à droite en `tabular-nums`, un seul rouge.
- **Sections** : hero, énoncé (citation Moustique), bande photo plein cadre sans titre, trois plats phares (Rows), presse (index), clôture lettre (horaires, adresse, réservation).
- **Material** : dessins du client (façade, logo), une photographie d'ambiance de remplacement.
- **Comp** : 2 comps, c1 choisi (texte à gauche 7/5, dessin à droite).
- **Sweep** : phase 3.

## Approche conservée
Multi-pages comme l'original, posture calme et centrée remplacée par une grille éditoriale mais sans chorégraphie. Dérogations : widget Zenchef flottant remplacé par bouton + barre sticky mobile (même URL) ; `waive 8` (séquence hero, bloc, rangées, presse, clôture gardée, composition neuve). Test miroir : un voisin avec « bistrot, Ink, blanc » n'aurait pas le compteur mono ni le rouge tiré du logo client ; décision changée par rapport au défaut Ink : teal remplacé par `#D5392C`, lu dans `photos/05-logo.jpg` (jamais de mémoire).
Écarts au tirage `da5d4e` : horaires dans la clôture seulement (gate 69, dits une fois et à la fin) au lieu d'une section après le hero ; carte en Switcher par rubrique (À partager, Entrées, Plats, Desserts, comme l'original) au lieu de midi/soir, avec les prix réels ; photo de salle de remplacement faute de photo cliente.

## Thème (`tokens.css`)
Papier `oklch(99.5% 0.003 100)`, encre `oklch(16% 0 0)`, accent `#D5392C` (4,7:1 sur le papier). Epilogue 700 (titres, tracking -0.04em) et 400 ; IBM Plex Mono pour prix, horaires, étiquettes. Échelle de `tokens.css`. Gouttière 48 px.

## Composants
- **Carte** : Rows (titre, détail, prix à droite), Switcher `role="tablist"` (premier panneau visible sans script, tous visibles sans JS). Ni tuiles ni carte dans carte. Phase 1 : script de bascule minimal.
- **Horaires** : Schedule en `<dl>`, `<time>`, jour fermé en `--color-muted` non barré, dits une fois, en clôture. Heures du bar inconnues : un `.fill` listé.
- **Pied** : letter close (statement, horaires, adresse, crédit photo `data-credits`), puis KywFooter.
- **Photo** : `<figure data-slot data-alt data-placeholder>`, width/height, lazy sous le hero ; hero `fetchpriority="high"`.
- **Nav, bouton, formulaire, reveal** : base en phase 1, finition en phase 2.

## Sur-utilisation
- [x] 1. Audit Hallmark lu et consigné · preuve : AUDIT.md
- [x] 2. Deal, draw, scaffold, stamp · preuve : src/styles/page.css:1-4, .hallmark/log.json
- [x] 3. Deux comps, un choisi · preuve : comp.md
- [x] 4. Couleur de marque lue dans les fichiers du client · preuve : photos/05-logo.jpg (213, 57, 44), tokens.css
- [x] 5. Photos : celles du client d'abord, une seule photo libre créditée · preuve : src/components/Close.astro (data-credits)
- [x] 6. Typographie française, aucun tiret cadratin · preuve : contrôle python sur src/
- [ ] 7. sloplint rendu sur le site servi · reporté en phase 2 (le rendu file:// donne des faux FAIL de CSS non chargé)
