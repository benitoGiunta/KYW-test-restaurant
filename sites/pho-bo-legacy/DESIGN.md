**Hallmark · v2.0.0 · variante legacy KYW**
- **Redesign** : full (contenu et routes gardés, système et composition changés).
- **Before** : `.hallmark/before.txt`, `before.json` (24 liens, 8 champs, 6 handlers), AUDIT.md.
- **Keeps** : routes accueil et carte (les huit catégories deviennent des ancres de /carte/), lien de commande `https://www.phobo.be/shop/`, `tel:`, rouge cerise de la marque, logo script, les 40 articles et leurs prix, horaires, paiements.
- **Files** : `src/styles/{tokens,base,page}.css`, `src/data/{site.ts,carte.json}`, `src/components/`, `src/pages/`.
- **Shape** : Split Studio (draw b6a70a), macrostructure d'origine : boutique à comptoir, one-page + carte.
- **Theme** : Halftone, dealt 1/3, seed `restaurant-namur-vietnamese-street-6bd7·f30a43d1·2026-12-01·r0`. Écartés : Squeeze (vert forêt, hors de la matière crème et rouge de la marque), Hum (papier à bords déchirés, jaune pâle, tire vers la garderie).
- **Chrome** : nav en barre de mât (logo à gauche, carte, horaires, téléphone, bouton Commander). Swap du tirage « search-led bar » : 40 articles, aucune recherche utile en phase 1. Pied en colonnes d'index.
- **Hero** : Stage en split, titre Ultra, une phrase, deux actions ; bol de phở détouré sur un puits à trame.
- **Signature** : le bol de phở détouré sur un puits crème fondu en points vermillon.
- **Sections** : hero, rayons (index), panneau phở spécial (étiquette), bande de commande vermillon, horaires et adresse, pied. Tirage « Figures et Statement » évité.
- **Material** : photos réelles du client (détourés 600 à 1536 px, une photo d'emporter) ; aucune photo de salle, de façade ni de personne : le tirage « les gens au travail » est refusé par la matière.
- **Comp** : `comp.md`, c1 choisie.
- **Sweep** : phase 3.
- **Swaps du draw** : nav search-led remplacée par une barre de mât ; « la salle en pleine page » remplacée par la photo réelle d'emporter dans la bande ; « prochains créneaux » sans objet (pas de réservation, commande en ligne).

## Approche
Macrostructure : boutique à catalogue (empreinte `Slab|Sans|Rule|Button|Cutout|none`). Posture : Counter (la commande ouvrait), calme, aucun pattern de scroll. Dérogations : flocons et bandeau supprimés (gate 62, 44c) ; `vh` sans objet ; waive 8 et 83 au CSS. Test miroir : un voisin en street food obtiendrait une vignette-grille et un CTA centré ; ici la carte est une liste à prix et le bol est une affiche : changé, dit.

## Tokens (depuis `src/styles/tokens.css`)
Papier `--color-paper` crème, encre `--color-ink` brun-noir, spot `--color-accent` vermillon, `--color-accent-deep` pour la bande et les états pressés. Display Ultra 400, corps Chivo 400/500/700. Rayons 0 / 3 px / pilule, filets 1 px et 3 px, pas d'ombre. Conteneur 1440 px, gouttière 64 px, colonnes 32 px.

## Composants
- **Carte** : Rows (code col. 1, nom et description col. 2, prix Ultra à droite, `tabular-nums`), tag « Végétarien » en pilule de texte (jamais l'émoji d'origine), un puits photo par rayon dans la colonne latérale (réf. layout.md § 5, F6, F24, F25).
- **Horaires** : Schedule en `<dl>`, `<time>`, dimanche en `--color-muted` sans barré, dits une fois et placés en fin de page (69). Jour courant : phase 2.
- **Pied** : colonnes d'index (carte, venir, payer), `data-credits`, KywFooter ensuite ; ni « Tous droits réservés » ni newsletter.
- **Photo** : `<figure>` / `data-slot`, `width`/`height`, hero `fetchpriority="high"`, le reste lazy, légende = un fait.

## Sur-utilisation
- [x] 1. Hallmark lu avant chaque étape (SKILL.md, themes/halftone.md, texture.md § 2, gates via sloplint) · preuve : `.hallmark/log.json`, stamp `page.css:1-8`
- [x] 2. Deal puis draw tirés au journal partagé · preuve : `.logs/legacy-deal.log`, `legacy-draw.log`, entrée du journal
- [x] 3. Scaffold du thème, jamais de couleur à la main · preuve : `src/styles/tokens.css`
- [x] 4. Audit avec `sloplint --before` · preuve : `.hallmark/before.txt`
- [x] 5. Comp deux variantes avant le build · preuve : `comp.md`, `.hallmark/comps/`
- [x] 6. sloplint rendu sur URL locale · preuve : `.logs/legacy-sloplint3.log` (1 FAIL 34, faux positif : `overflow-x: clip` est dans `base.css:2`)
- [ ] 7. Revue visuelle, réaction aux gates Reflex ouverts : phase 2
