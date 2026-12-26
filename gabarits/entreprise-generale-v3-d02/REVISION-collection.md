# Révision finale · entreprise-generale-v3-d02 « Cadres emboîtés » (revue de collection, 26/12/2026)

Source : section « d02 » de `data/portfolio-entreprise-generale-v3/REVUE-COLLECTION.md` (trois F1) et défaut commun 1
(photo et chantier d'ouverture du cahier opposables). Les défauts communs 2 à 7 relèvent du socle et de la session mère.

## Arbitrages
- **Fond** : la revue laisse le choix entre blanc cassé et anthracite. Anthracite écarté : d15 est déjà `sombre`, ouvre
  sur le même chantier (`garage-et-piscine`) avec un accent à 205° (16° du canard 189°), donc une paire proche sur la
  planche. Blanc cassé (#FAF8F3, `fond_percu: clair_chaud`) : les autres `clair_chaud` (d04, d05, d10, d11) ont des
  accents à 26°, aucun, 96° et 258°. Cahier mis à jour (`directions.json`, d02 : `sature` → `clair_chaud`, codes
  inchangés : P6 reste vrai avec les aplats sable, encre et pied), matrice relancée : **15 directions, 0 FAIL, 0 WARN**.
- **Troisième photo** : le cahier demande `exterieur-05`, prise en biais ; la revue (F1) demande des photos de face. F1
  d'abord : `terrasse-01` (abords finis, de face) reste. `garage-piscine-05` et `transformation-02` reviennent du cahier.
- **Animation** : R4 (« une animation spectaculaire sert la lecture ou disparaît ») et la revue (« n'apprend rien ») :
  l'écartement à l'arrivée est supprimé. L'emboîtement est désormais une composition, lisible à l'arrêt. L'écho sur les
  fiches (`motion/ecartement.ts`, cadres de galerie) n'est pas touché.
- **Libellés sur les cadres** : aucun (R2 proscrit les libellés sur les vignettes). Le lien cadre → famille passe par la
  couleur : onglet sable, gris, canard en haut de chaque cadre, même onglet devant le nom de la famille dans la liste.

## Corrections

| # | Correction | Fait | Preuve |
| --- | --- | --- | --- |
| 1 | F1 design : photos du héros rognées en bandeaux | **Fait.** Grand cadre 3:2 (`aspect-ratio: 3 / 2`), deux cadres 4:3 posés dedans, `object-fit: cover`, photos de face. Plus de hauteur fixe à 20 svh. | Mesures (Playwright) : nid 746×498 à 1440×900, 720×480 à 1366×768, 357×238 à 390 (3:2) ; cadre 2 343×258, cadre 3 157×118 (4:3). Captures `h-1440.png`, `h-1366.png`, `h-390.png` (scratchpad). |
| 2 | F1 design (R8) : aplat turquoise, cernes noirs, double passe-partout | **Fait.** Ouverture sur blanc cassé ; le canard ne sert plus que d'accent (bouton principal, onglet Aménager, filet de survol des services). Cerne d'encre de 3 px et marie-louise d'aplat (`cadre-aplat`) retirés ; un seul passe-partout clair de 5-6 px autour des deux cadres posés, ombre douce. Le filet d'encre de 2 px au-dessus des listes devient un filet fin `--c-ligne`. | Captures à 1440, 1366 et 390 ; `grep` : plus de `box-shadow: 0 0 0 3px` ni de `data-fond="accent"` dans `index.astro`. |
| 3 | F1 créativité (R4, diversité vue) : vrai emboîtement depuis `garage-piscine-05`, ne plus répéter d09 | **Fait.** Premier écran en deux colonnes (titre 5/12, nid 7/12) : la grange est posée dans le coin du grand cadre, les abords dans le coin de la grange. Les services ne sont plus en trois colonnes : registre de trois lignes (famille à gauche avec son onglet de couleur, ses deux services en grand à droite, liens). Animation retirée. Réalisations : `batiment-en-pierre` reprend sa couverture `transformation-03` (la photo `transformation-02` est passée au héros, aucune photo répétée sur l'accueil). | Images visibles au premier écran (1440×900, 1366×768, 390, mouvement réduit) : `garage-piscine-05`, `transformation-02`, `terrasse-01`, 3 au plus (R2). Haut de la liste des services : 702 px à 1440×900, 686 px à 1366×768 (première famille visible au premier écran, R1). Normal et réduit identiques (aucune animation). `scrollWidth` = largeur à 1440, 1366 et 390. |

Défaut commun 1 : `photo_ouverture` du cahier (`garage-piscine-05`) et `chantier_ouverture` (`garage-et-piscine`) sont
de nouveau ceux du rendu. Ce chantier ouvre aussi d15 : 2 accueils, ce que la règle permet. `heros.json` (planche) n'a
pas été régénéré ici : la planche porte sur les 15, c'est à la session mère de la relancer.

## Fin
- Build `scripts/build-site.mjs`, élagage (66 images non référencées retirées), `controle-gabarit` sur 20 pages :
  **0 FAIL, 2 WARN** (cliche-metier : donnée du client `methode[1]`, justifié ; page-pauvre : annexe-bois-terrasse,
  connu depuis la révision 2) → `qa/controle-revision.json`.
- `apercu.png` remplacé (haut de l'accueil changé). `pitch_galerie` (« Trois chantiers emboîtés… ») est vrai désormais.
- DESIGN.md (fonds, signature) et ETAT.md à jour. Rien de commité.
