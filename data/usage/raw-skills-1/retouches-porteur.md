# Retouches porteur · raw-skills lot 2 (30/12/2026)

Session `retouche-porteur` (campagne raw-skills-1, phase test). Relecture iPhone du porteur sur les 8 sites raw-skills
du lot 2. Commit des corrections : `ab8d23fba`.

## 1. Flèches dans les CTA et liens

Consigne corrigée par la session mère en cours de route : le porteur garde les flèches, il refuse le **rendu emoji**
d'iOS (U+2197 ↗ s'affiche en ↗️ bleu). Chaque glyphe a donc été remplacé par une icône SVG inline, même position, même
sens (↗ = lien externe), et non simplement retiré.

- Source unique par site : `src/lib/fleche.ts` (constante `FLECHE`, SVG 16×16 affiché à 0,8em, trait 1,75 en
  `currentColor`, `fill="none"`, `aria-hidden="true"`, `class="ext"` pour garder les décalages au survol déjà écrits).
- Texte masqué « (nouvel onglet) » conservé ; ajouté là où il manquait (philfa : pied de page, lien Gault&Millau ;
  la classe masquée de philfa est `.visually-hidden`).
- Plan SVG de don-dino : « ← Namur » et « Marche → » (texte `<text>`) remplacés par le mot seul + une flèche en `<path>`
  (`.plan__fleche`).

| Site | Glyphes remplacés (sources) | Icônes SVG dans le HTML construit |
|---|---|---|
| don-dino | 5 constantes `ext` + 2 flèches du plan | 28 |
| philfa | 13 | 39 |
| panorama-citadelle | 12 | 30 |
| carre-d-herbes | 6 | 15 |
| be-belge | 9 | 21 |
| el-greco | 5 | 13 |
| champs-elysees | 0 (aucune flèche) | 0 |
| brasserie-edgard | 0 (flèches seulement en commentaires) | 0 |

Contrôle : `grep -rIoE '↗|→|⟶|➜|←|&#8599;|&#x2197;' dist/<slug>/raw-skills | wc -l` = **0** sur les 8 sites.
Aucun `content:` CSS à flèche dans les 8 feuilles.

## 2. Panorama : photos trop zoomées et page qui « double » au dézoom iOS

**Cause.** Les photos (`components/Photo.astro`) étaient en flux : `img { width: 100%; height: 100% }` dans une figure
dont seule l'`aspect-ratio` donne la hauteur, figure elle-même article de flex en colonne (`.cellule`) dans une grille
`1fr`. Chromium résout bien la hauteur (scrollWidth 390), mais Safari iOS résout le `height: 100%` contre une hauteur
indéfinie et dimensionne la boîte d'après l'image native (2000 px, plafond `--max` = 1333 px) : la figure grandit, la
photo en `cover` paraît trop zoomée, la cellule et sa poutre débordent à droite ; au pincement iOS montre ce
débordement (page deux fois plus large, contenu coincé à gauche). Aucun JS sur `resize` ni `visualViewport`, aucune
unité `vw` en cause (vérifié par grep).

**Correction** (`styles/site.css`), sans changer la DA :
- `.photo { min-width: 0; max-width: min(100%, var(--max)); overflow: hidden }` ; `picture` et `img` en
  `position: absolute; inset: 0`, `object-fit: cover` et `object-position: var(--pos)` gardés : la boîte (ratio ou
  hauteur, toutes les photos du site en ont une) fixe seule la taille, l'image ne pèse plus sur la mise en page.
- `.treille > * { min-width: 0 }`, `.cellules__grille` en `minmax(0, …)` (bureau et mobile), `.cellule__photo { flex: none }`.
- Mobile (≤ 900 px) : photo de la bière en 1:1 (photo carrée, plus de recadrage 4:5) ; terrasse en 3:2 = ratio natif.

Captures : `retouches-porteur/panorama-accueil-avant-apres.jpg` (iPhone 13, page entière, avant / après) et
`retouches-porteur/icones-et-cellules-apres.jpg` (icônes SVG des boutons sur 5 sites, cellules Pano et terrasse,
plan de don-dino).

## 3. Même défaut sur les 7 autres sites

Sonde Playwright (Chromium) : `overflow-x` de html/body neutralisé (comme iOS au dézoom), liste des éléments au-delà
du bord non rognés par un ancêtre, `scrollWidth`. Configurations : iPhone 13, 390, 768, 1280 px, puis 390 → 800 → 390
(dézoom simulé). Pages : accueil, carte, infos, maison ou lieu des 8 sites. Avec et sans `prefers-reduced-motion`.

- **el-greco** `.badigeon__lavis` (L −150, R 657 à 390 px) : débord volontaire du lavis peint (rotation -6°), déjà
  rogné par `.badigeon` (positionné, `overflow: hidden`). Ajout de `contain: paint` pour garantir le rognage et le
  bloc conteneur sur tous les moteurs. La DA du lavis ne bouge pas.
- **brasserie-edgard** : les chemins SVG au-delà de 390 px sont ceux des cernes (`preserveAspectRatio="xMidYMid slice"`),
  rognés par leur propre `<svg>` : pas un débordement. Restent les carrousels horizontaux voulus (`.planche__liste`,
  `.espaces__liste`, `overflow-x: auto`). Aucune modification.
- Index de carte défilants (panorama, el-greco) : conteneurs `overflow-x: auto`, voulus.
- don-dino, philfa, carre-d-herbes, champs-elysees, be-belge : aucun écart.

Résultat après rebuild : **0 écart** (`total écarts : 0`, scrollWidth = largeur partout).

## Commandes

```
scripts/q.sh build-<slug> pnpm build:site sites/<slug>-raw-skills        # 6 sites reconstruits
grep -rIoE '↗|→|⟶|➜|←|&#8599;|&#x2197;' dist/<slug>/raw-skills | wc -l    # 0 × 8
node sonde.mjs http://localhost:8765 [--mvt --noscroll] [--brut]          # 0 écart (avant : 0 en Chromium, cf. cause)
scripts/q.sh index node scripts/index.mjs
```

Pied KYW (`kyw-signature`) et `noindex` présents sur les 8 accueils construits.

## Limites

- Pas de WebKit dans le conteneur (seul Chromium est préinstallé) : le défaut iOS n'est pas reproductible ici ; la
  correction retire la dépendance à la taille native de l'image, qui en est la cause. À confirmer sur iPhone par le porteur.
- `pnpm install` a dû être lancé (dépendances absentes) ; `pnpm-lock.yaml` modifié localement, non commité.

## Publication

`scripts/publier.sh "retouches porteur raw-skills lot 2"` refusé par le contrôle de permissions de la session : non contourné, publication laissée à la session mère.
