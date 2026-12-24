# NOTES-RD — Pizzeria Doria, D3 (harnais D + 3 skills)

## Plan de sections (skill `section-layout-systems`, écrit avant le code)

Arbre de décision appliqué : comparaison → tableau ; processus → timeline ; œuvre/lieu → artifact plate ; specs → ledger ; émotion → média + prose, pas de cartes. Cartes seulement si l'élément répété les justifie (les casiers de l'index : vrais éléments égaux, et c'est l'objet directeur).

### Accueil (`/`)
| Section | Forme du contenu | Motif |
|---|---|---|
| Héros « La salle des coffres » | lieu, émotion + 3 faits (adresse, téléphone, ouverture) | **Artifact plate composée** : photo 01 (4:5) + mur de casiers dessiné + titre |
| La carte en casiers | catalogue de 12 rubriques | **Grille de casiers** (index, éléments égaux) + photo d'appui 03 |
| Suggestions de novembre | 3 plats avec prix | **Ledger sur bande sombre** |
| Ce qu'en disent les clients | 3 avis | **Citation éditoriale** (une grande, deux en marge) |
| Venir | horaires + adresse + action | **Split : tableau horaires / action** |

### Carte (`/carte/`) — ordre revu avant le code pour éviter 3 ledgers d'affilée
| Section | Forme | Motif |
|---|---|---|
| Héros « La carte » | index de 12 rubriques | **Mur de casiers-index** (substitut graphique, héros) |
| Suggestions | 3 plats | **Ledger sur bande sombre** |
| 01 Salades & antipasti | 12 lignes + photo 03 | **Editorial spread** (ledger + photo 3:2 collante) |
| 02 Pizzas | 45 lignes | **Ledger large 2 colonnes** |
| 03 Pasta / 04 Viandes | 15 + 6 lignes | **Split ledger** (pasta large, viandes en marge filetée) |
| 05 Le midi | cornets et paninis × prix | **Tableau comparatif** (2 tables) |
| 06 Desserts / 07 Café | 18 lignes | **Ledger dense 2 colonnes inégales** |
| À boire (08 à 11) | 58 lignes courtes | **Ledger dense en 3 colonnes sur bande sombre** |
| 12 Vins + emporter | renvoi + actions | **Split actions** |

La carte reste un catalogue : la répétition des ledgers est voulue (comparaison des prix), cassée par la photo, le tableau et les bandes sombres.

### Vins (`/vins/`)
| Section | Forme | Motif |
|---|---|---|
| Héros « Les vins » | décor + intro | **Spread portrait** : photo 04 (4:5) + texte |
| Au verre et en pichet | 5 formats × prix | **Tableau** |
| Bouteilles 75 cl | 22 vins par couleur | **Ledger groupé** (rouge / blanc / rosé / bulles) |
| Bières du coin | Philomène, Vulpio | **Prose courte + ledger 4 lignes** |

### L'adresse (`/adresse/`)
| Section | Forme | Motif |
|---|---|---|
| Héros « Fond de Malonne 66 » | adresse = identité | **Plaque gravée** (substitut graphique) |
| 2017 → 2023 | processus en 2 étapes | **Timeline** |
| La salle des coffres | lieu | **Artifact plate** : photo 01 + légende + avis client |
| En cuisine | valeurs, produits | **Editorial spread** : photo 02 (3:2) + ledger produits |

### Infos (`/infos/`)
| Section | Forme | Motif |
|---|---|---|
| Héros « Infos pratiques » | téléphone, adresse | **Plaque typographique + action** |
| Horaires | 7 jours × midi/soir | **Tableau** |
| Réserver, emporter | 3 canaux | **Ledger d'actions** |
| Accès et paiement | specs | **Ledger** |

## QA `section-layout-systems` (captures Playwright 390 et 1440, hors dépôt)
Motifs rendus (titres de section relevés dans le DOM) = plan, avec trois écarts :
- Vins : le tableau « au verre et en pichet » est rendu dans le héros (à côté de la photo 04), pas en section séparée.
- Vins et L'adresse : une bande finale « Réserver » ajoutée (action principale en fin de page, principe de hiérarchie du DESIGN.md).
- Accueil : aucun motif répété deux fois de suite ; aucune rangée de cartes (seuls les casiers de l'index, éléments égaux et cliquables).

## QA `design-imagery-photography`
- Ratios rendus : 01 425×533 et 440×550 (4:5), 04 520×650 (4:5), 03 400×267 et 480×320 (3:2), 02 560×373 (3:2). Deux ratios seulement.
- Aucune image agrandie : 01 affichée à 440 px max (max 533), 02 à 560 (≤ 1200), 03 à 480 (≤ 767), 04 à 520 (≤ 1500).
- Un héros par page : 01 (accueil), casiers (carte), 04 (vins), plaque 66 (adresse), plaque téléphone (infos). 01 n'est héros qu'une fois.
- Point focal : recadrages centrés, losange de 04 et tables de 01 entiers à 390 et 1440 ; 03 recadrée de 4:3 à 3:2 sans perdre l'assiette.
- Voile sous texte : sans objet, aucun texte posé sur photo.
- Banque d'images : aucune (07 à 10 exclues).
- Correction unique faite : à 390 px, deux figures débordaient (409 px) et 01 était agrandie à 385 px (> 358 natifs servis) → `figure { min-width: 0 }` ; 02 bornée à 560 px (était 624 pour 559 servis).

## Étapes et décisions
1. `website-art-direction` (avant Refero) : audit + 3 directions sur objets réels (`da/directions.md`). Choix : A « Le mur des coffres » (01). C (filet tricolore du logo) éliminée : non singulière. B (cadre de bouchons, 04) gardée en appoint (héros vins, terre cuite de l'action).
2. `design-imagery-photography` : inventaire par script (`largeur/1,2`), DA photo, 2 ratios, affectation, traitement commun, substitut graphique (DESIGN.md, Overview).
3. Refero (sans MCP, références embarquées) : seulement pour l'exécution — règle « une famille », chiffres tabulaires, pas de cartes, clair par défaut (le gris des casiers est clair), pas de calme-éditorial-serif.
4. DESIGN.md : lint 0 erreur (3 avertissements « orphaned tokens » sur des couleurs utilisées en CSS mais pas dans `components`) ; export css-tailwind → `src/styles/tokens.css` (`@theme` remplacé par `:root`). web-typography : Archivo variable seule, contraste de largeur (122 % titres / 100 % texte), échelle fluide `clamp()`, 17 px, mesure ≤ 64 ch.
5. `section-layout-systems` : plan ci-dessus avant chaque page.
6. MWG : `responsive-table` (caption, `th scope`, région scrollable focusable), `optimize-image-priority` (`fetchpriority="high"` sur le seul héros photo, lazy ailleurs), `navbar` (un seul `<nav>`, popover natif par défaut et sans JS, ligne large ajoutée par script seulement si tout tient), `visually-stable-font-fallbacks` (`font-size-adjust: from-font`, préchargement woff2), `motion` (opt-in `prefers-reduced-motion: no-preference`).
7. Emil (`emil-design-eng`, `animate`) : presque rien n'anime. Pression `scale(.97)` 120 ms sur boutons et casiers ; survol des casiers seulement si `hover: hover` et pointeur fin ; popover 180 ms ease-out avec `@starting-style` ; cascade d'entrée des casiers dessinés du héros (rare, une fois) 420 ms, coupée en mouvement réduit. `fix-layout-shift` : toutes les images ont width/height (astro:assets), ratios réservés par `aspect-ratio`, police avec `font-size-adjust`.

## Alertes
- L'import indiqué `@kyw/footer/KywFooter.astro` échoue (le `package.json` du paquet n'exporte que `.`) : utilisé `import KywFooter from '@kyw/footer'`.
- 01 n'existe qu'en 640 × 800 : héros limité à ~440 px de large, compensé par le mur dessiné.
- Lambrusco (« rouge pétillant ») classé avec les bulles.
