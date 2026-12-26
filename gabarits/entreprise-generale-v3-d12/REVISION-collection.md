# Révision finale · entreprise-generale-v3-d12 (revue de collection, 26/12/2026)

Entrée : section « d12 » de `data/portfolio-entreprise-generale-v3/REVUE-COLLECTION.md` (1 F0, 4 F1) et carte du jury
p3 (`jury/p3/CRITIQUE.md`). Défauts communs : 2 (mots coupés) traité sur les noms de bande seulement
(`overflow-wrap: normal; hyphens: manual`) ; 3 à 6 relèvent du socle et de la session mère.

## Arbitrages
- **Ouverture sur la grange refermée** : la seule vue du chantier `batiment-en-pierre` autre que `transformation-02`
  (héros de d07) et que l'avant-travaux est `transformation-03` (portrait 677 × 1022, `largeur_max` 500, phase
  `en_cours`). La règle `largeur_max` empêche une bande pleine largeur : la photo est posée **en cadre** à droite de
  l'aplat bleu, sans recadrage, bornée à 500 px et à la hauteur du premier écran. Cahier mis à jour en conséquence :
  `photo_ouverture` = `photos/recadrages/transformation-03.webp`, `chantier_ouverture` = `batiment-en-pierre`,
  `type_heros` `photo_pleine` → `photo_cadree` (3 directions sur cette valeur, permis). `matrice-diversite.py` :
  0 FAIL, 2 WARN, dont 1 nouveau pour d12 (« chantier en cours présenté comme réalisation ») : la revue impose cette vue ;
  aucune légende ni aucun texte ne la dit finie. `sujet_premier_ecran` reste `realisation` (`chantier` en a déjà 3).
- **Répétition de la grange à l'accueil** : la vue d'ouverture est aussi la 3e étape du récit « Une grange en pierre,
  étape par étape » (le jury y demande justement que cette vue apparaisse) et la couverture de la carte de la grange.
  Le récit est gardé (seule idée propre au métier selon le jury) ; la carte aussi, faute de réalisation de
  remplacement avec une couverture finie qui ne soit pas déjà sur la page. Point laissé ouvert (F2 au plus).
- **Photos des bandes** : rénovation et extensions passent sur des ouvrages montés et fermés ; `annexe-05` quitte le
  héros pour la bande Extensions (5e accueil sur cette photo supprimé). La bande Toiture cède `transformation-08` à
  Rénovation et prend `neuf-08` (toiture en tuiles, façade de brique, menuiseries posées), pas `neuf-01`, déjà
  couverture de la carte de la maison à l'accueil.

## Corrections
| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 design | Titres de bande hors aplat entre 900 et 1270 px, mouvement réduit compris | **fait** | Colonne de texte bornée à l'aplat : `--col = 0,42 × 100cqi − marge de page − 2 rem` (`container-type: inline-size` sur la bande), corps du nom `min(1rem + 2,9vw, --col / 7,6)` ; voile dense jusqu'au bord de l'aplat puis effacé sur 8 rem. Mesure (`mesure.mjs bandes`, Range.getClientRects du nom, du résumé et du lien contre le bord de l'aplat, au repos et agrandie, 10 largeurs de 900 à 1920, normal et réduit) : 126 débords (jusqu'à 148 px à 900, 383 px à 1920 agrandie) → **0 sur 240 mesures**. Captures 1024 (normal) et 1180 (réduit) : texte sur l'aplat. |
| 2 | F1 usabilité | « Façade refermée » reste grisée au bureau | **fait** | `Sequence.astro` : l'étape devient active quand son titre passe sous 85 % de la hauteur d'écran (défilement + rAF) au lieu de croiser la bande médiane de 10 % ; pas resserrés (55 → 32 svh, réserve de 14 svh sous la dernière étape) ; hauteur de la séquence 1689 → 1194 px à 1440. Mesure accueil et fiche, 1440×900, 1366×768, 1024×768 : titre 3 à 80, 60 et 45 % de l'écran → étape 3 et vue 3 actives, cadre entièrement visible ; 0 pageerror. |
| 3 | F1 design | Voile bleu sur la moitié des grandes photos de /realisations/ | **fait** | Dégradé latéral supprimé ; titre et service dans un cartouche bleu nuit au bas à gauche de la photo, à sa taille (`max-width: min(40rem, 62%)`). Captures 1440 et 1024 : cartouche ≈ 35 % × 30 % de la photo, reste sans teinte. Filtre actif : cartes normales (inchangé). |
| 4 | F1 contenu | Rénovation en isolants nus, extensions en coques vides | **fait** | Bandes : Extensions `annexe-03` → `annexe-05` (phase `fini`), Rénovation `transformation-02` → `transformation-08` (longère rénovée, toiture neuve), Toiture `transformation-08` → `neuf-08`. La page /services/renovation/ et /services/ suivent (même table `bande`). Héros = grange refermée (point 5). Le chantier reste dans les étapes du récit. |
| 5 | F1 design (collection) | 5e accueil sur `annexe-05` | **fait** | `ouverture` = `transformation-03` (`data/photos.ts`), cadre portrait à droite de l'aplat ≥ 900 px (largeur `min(500px, 34vw, (100svh − en-tête − 5rem) × 677/1022)`), photo au-dessus de l'aplat sous 900 px (largeur ≤ 500 px). Index des services en deux colonnes dans la colonne de texte. Premier écran 1440×900, 1366×768 et 1024×768 : h1, deux boutons, six services et la photo entière visibles ; 1 image au premier écran. `directions.json` et matrice à jour (voir Arbitrages). `apercu.png` recopié. |

## Fin
- Build `scripts/build-site.mjs`, `elaguer-dist.sh`, `controle-gabarit.mjs` → `qa/controle-revision.json` :
  **0 FAIL**, 30 WARN (cliche-metier 14, page-pauvre 13, image-surdimensionnee 2, phrases-copiees-accueil 1).
  `image-surdimensionnee` : `transformation-01` servie en 1200 px dans le cadre de 500 px de la séquence, déjà connue
  (un `sizes` unique sert aussi `transformation-02`, paysage, affichée ~1175 px dans le cadre 4:5) ; non corrigé.
- Non fait : répétition de la grange à l'accueil (arbitrage ci-dessus), F2 du jury p3 hors liste de la revue.
