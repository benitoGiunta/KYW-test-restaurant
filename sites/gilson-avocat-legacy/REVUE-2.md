# Revue legacy · Van de Laer, Gilson & Associés · passe 2

Verdict : **A_CORRIGER** (0 F0, 1 F1, 0 F2, 7 F3)

Lecture en une ligne de l'idée du site : un cabinet qu'on joint par deux portes, « nouveau client » (un numéro) ou « dossier ouvert » (la ligne directe de son avocat), les portraits servant d'annuaire.

## Scores /10

- Design : 7. Planches 1440 et 390 homogènes avec les polices chargées ; sur réseau mobile, le titrage condensé disparaît (F1-1).
- Usabilité : 7. CLS 0,000 à 360 et 390, bouton « Appeler » au premier écran de chaque fiche ; les libellés de boutons tombent à 11,9 px en police de repli.
- Créativité : 5,5. Les « deux portes » structurent l'accueil ; les pages intérieures restent des listes à filets.
- Contenu : 8. Les corrections de fond sont faites ; 425 entrées de publications et conférences toutes retrouvées dans la source.
- Technique : 8. 18 pages à 1440, 390 et 320 : axe 0, 0 erreur console, 0 débordement, 0 lien interne ni ancre morte, LCP mobile 0,8 à 1,1 s.

## Corrections de la révision 1

| Finding | État | Preuve |
|---|---|---|
| F0-1 Mentions | **tenu** | dénomination de l'association, SRL « Avocat Olivier Van de Laer », responsable du traitement et contact présents ; « à titre personnel » absent ; 7 avocats, 4 BCE, TVA Lambinet, Ordres, lien du code |
| F0-2 Chapô des compétences | **tenu** | « Les matières que le cabinet pratique. » ; « Chacun des membres » absent de `dist/` |
| F1-1 Saut de l'en-tête | **tenu, avec régression** | CLS 0,000 en deux passes (CPU ×4, 4G lente, 7 pages à 360 et 390) ; voir F1-1 ci-dessous |
| F1-2 Portrait avant la ligne directe | **tenu** | 7 fiches : téléphone au premier écran à 320, 360, 390, 844×390, 900×700, 1024, 1280, 1366 |
| F2-1 Termes périmés | **tenu** | « prépension », « revenu garanti », « Pratiques du commerce » absents |
| F2-2 Principe « Compétence » | **tenu** | phrase complétée |
| F2-3 Formule comparative | **tenu** | phrase retirée |
| F2-4 Listes sur l'ancien site | **tenu** | 217, 128 et 80 entrées, 0 absente de `site-actuel/textes/` ; aucun `publications_detail` dans `dist/` |

## Contrôles faits

- **Contrôle métier** (`QA-revue2.md`) : aucune ALERTE, aucun « à juger », aucun montant ; liens avocats.be en 200.
- **Grep § 9** : « spécialis », « expert », « garanti », « n°1 » ne viennent que de titres de publications et d'un diplôme ; aucune occurrence à retirer.
- **Listes reprises** : aucun client nommé ; les deux noms d'affaires sont des arrêts publiés (Cour eur. D.H.) dans des titres d'articles.
- Mention, logo KYW (1), `noindex` et un seul `h1` sur les 18 pages ; aucun formulaire ; menu mobile ouvert, fermé par Échap, utilisable sans JS.

## Findings

### F1 (majeur)

**F1-1 · En police de repli, boutons et liens d'action tombent à 11,9 px (régression de la révision 1)** · `src/styles/tokens.css:3-5` et `21`, `src/styles/page.css:41`, `36`, `65`, `114`
- La face « Bricolage Repli » porte `size-adjust: 70%` et sert à tout ce qui utilise `--font-display`, y compris le texte d'interface à 17 px. Taille rendue : 11,9 px pour « Menu », « Appeler le 0471/22.42.65 », « Dossier déjà ouvert », « Écrire un e-mail », les sommaires et la nav (woff2 bloqués : 18 éléments sous 17 px sur l'accueil).
- Ce n'est pas un cas rare : à 390 px, avec 150 ms et 1,6 Mbit/s comme avec 70 ms et 9 Mbit/s, le `h1` s'affiche en Liberation Sans au premier chargement et encore à la page suivante (serveur local). Les captures mobiles du QA (`.shots-gilson-avocat-legacy-revue2/home/m-01-hero.png`) sont dans cet état.
- L'identité du site (titrage condensé) est perdue et la règle du corps ≥ 17 px (déontologie § 8) n'est plus tenue ; `getComputedStyle` annonce pourtant 17 px.
- Correction : (1) réserver le repli à 70 % aux grands titres et donner à l'interface une pile sans `size-adjust` (`--font-ui: "Bricolage Var", ui-sans-serif, sans-serif` pour `.btn`, `.mast__nav a`, `.sommaire`, `.cartel a`, liens `lien-seul`) ; (2) sous-ensembler et instancier le Bricolage (131 Ko aujourd'hui ; latin, chasse 75 %, graisses utiles) pour qu'il arrive dans la fenêtre de `font-display: optional`. Vérifier : CLS ≤ 0,05 et 0 débordement à 320, avec et sans polices.

### F3 (finition)

- F3-1 : intertitre « Liste » sur les deux pages de conférences (`src/pages/publications/[liste].astro:18`) : mot de remplissage ; le masquer visuellement ou le remplacer par « Conférences ».
- F3-2 : `publications-steve-gilson` mesure 37 606 px à 390, du plus ancien au plus récent, sans accès par année : ajouter un sommaire d'ancres en tête.
- F3-3 (reste de la passe 1) : espace sécable avant « ; » sur la fiche (`avocats/[slug].astro:23`, `join(' ; ')` ; « 1315 Incourt ; ») ; Mentions est correcte.
- F3-4 (reste) : « Liens utiles » omet « Barreau de Namur », publié par le cabinet (`site-actuel/textes/liens.txt:20`).
- F3-5 (reste) : accueil, « Un avocat vous oriente… » sans « Au téléphone, », auquel la source lie la promesse (`index.astro`).
- F3-6 (reste) : accueil à 1440, le filet de la huitième case se lit comme un soulignement du 4e portrait (`page.css:65`).
- F3-7 (`a_verifier`) : assureur ETHIAS publié dans les fiches légales de 2014 et 2017, absent des Mentions ; à confirmer avec le cabinet avant ajout (les mêmes fiches portent un tarif écarté comme périmé).

## Ce qui est bien (à ne pas casser)

1. Les deux portes « nouveau client / dossier déjà ouvert » et les sept lignes directes, présentes au premier écran des fiches à toutes les largeurs.
2. Mise en page stable : CLS 0,000, aucun débordement, axe 0 sur les 18 pages.
3. Les listes de publications reprises telles quelles, hébergées dans le site, avec retour vers la fiche.

## Preuves

- Captures QA : `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue2/`.
- Mesures : `.logs/gilson-avocat-legacy-r2-{listes,mesure-detail,cible-detail,repli-detail}.log`.
- Captures ciblées : `/tmp/claude-0/s/637628118786/scratchpad/gilson-avocat-legacy-r2-{p390,p1440,polices}.png`.
