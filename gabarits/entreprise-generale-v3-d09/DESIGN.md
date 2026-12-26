# d09 « Triptyque » · conception (phase 1)

## Concept Card
- Idée : un retable de chantier. Trois volets photo (Aménager, Construire, Rénover), deux services chacun.
- Moment mémorable : le volet survolé ou focalisé s'élargit (flex 1 → 1,7, 350 ms) et montre les résumés.
- Ton : recueilli, soigné, artisanal (C2). Mouvement M2. Verbe : ouvrir.
- Généricité : le triptyque range les six services de ce client avec ses propres photos.

## Système
- Palette : safran #E2B04A, aubergine #3D1E3A (texte, boutons), #5A3456 (secondaire), crème #F1ECE3, filet #22101F.
- Typo : Zilla Slab 500/600 (titres), Source Sans 3 400-600 (texte), auto-hébergées (`public/fonts`).
- Radius 0, filets plats de 2 px (charnières), aucune ombre.
- Plans : safran, triptyque aubergine, séquence aubergine, réalisations crème, devis aubergine foncé.

## Wireframes
```
Accueil   [en-tête safran : nom | Services Réalisations Contact | tél | Demander un devis]
          [h1 ................][sous-titre, 2 boutons]
          [photo      |photo       |photo      ]
          [Aménager   |Construire  |Rénover    ]  2 h2 liés par volet
          [séquence : cadre collant | 5 annotations + devis]
          [6 réalisations, grille 3 x 2]
          [zone, coordonnées | formulaire]
/services/       tête safran · 3 volets avec inclus · déroulé
/services/[id]/  [photo 7/12 | volet : catégorie, h1, résumé, devis] · inclus · déroulé · réalisations · appel
/realisations/   tête safran + filtre en 3 volets · grille de 9
/realisations/[slug]/ [photo | volet : h1, service] · projet · séquence ou galerie · service · déroulé · proches
/contact/        tête · bande de 3 volets fins (type choisi élargi) · formulaire | coordonnées
404              « Aucun volet ici » · 3 volets vides
```

## Consignes du cahier
- h1 et sous-titre exacts : `index.astro`. Charnières 2 px sans ombre ni pivot : `.charnieres`.
- Volets : `Triptyque.astro`, survol et `:focus-within` ; sous 900 px, sans survol ou en mouvement réduit, résumés visibles.
- Aucun clic qui surligne : chaque nom mène à `/services/[id]/`.
- Photos floues écartées des grands formats : couvertures et photos de service dans `src/data/gabarit.ts`.
- Catégories en libellés non-titres, services en h2. Séquence annexe-07, 06, 02, 03, 04.
- Correction de diversité (planche des heros, tour 1) : « Aménager » ouvre le triptyque sur terrasse-02 (chantier
  terrasse-gabions, `photo_ouverture` de la matrice) ; « Construire » passe sur neuf-08 (construction neuve, nette) :
  garage-et-piscine n'est plus au premier écran (il ouvrait 3 accueils, plafond 2).

## Règles R1 à R11
| Règle | Où |
| --- | --- |
| R1 | Triptyque, écran 1 à 1440×900 et 1366×768 ; « Services » dans la navigation ; /services/ |
| R2 | 3 photos, h1 + h2, un primaire (devis) et un secondaire (réalisations) |
| R3 | Majeure : triptyque ; échos : charnières, bandes aubergine, slab crème, diptyques, filtre, contact, 404 |
| R4 | Élargissement (résumés), séquence (étapes du gros œuvre) |
| R5 | `Sequence.astro` (accueil, fiches à 3 photos en cours ou plus), `Deroule.astro` avec appel sur Échange |
| R6 | `services/[id]`, `realisations/[slug]` |
| R7 | `RangeeRealisations` restylée en grille régulière (`.grille-realisations`), titre et service |
| R8 | Alternance safran, aubergine, crème, nuit |
| R9 | Liens `tel:` insécables (base.css) |
| R10 | Construction, extension, rénovation, aménagement au héros et dans les six réalisations |
| R11 | Aucune légende sur les photos de l'accueil ; `alt` tirés d'actifs.json sans notes internes |

## Phase 2 · signature, art direction, mouvement
- **Moment** (`Triptyque.astro`) : grille 3 colonnes à sous-grille (horizon commun : bas des trois photos alignés,
  bande aubergine continue) ; `:has(> .volet:nth-child(n):is(:hover, :focus-within))` passe la colonne de 1fr à
  1,7fr en 350 ms (équivalent du flex 1 → 1,7 du cahier) ; filet supérieur de la bande ouverte en safran ; résumés
  par `grid-template-rows 0fr → 1fr`, texte qui monte à +120 ms puis +190 ms. Image fixe prouvée au repos, à 50 %
  (animations figées à 175 ms) et à 100 %, à 1440×900, 1366×768, 1280×720, et au clavier (focus).
- **390** : volets empilés, résumés visibles ; chaque volet s'ouvre en largeur à son entrée (clip-path inset 14 % → 0,
  700 ms, une fois), ses deux services montent ensuite ; état fermé seulement sous `.volets-attente` posé par le
  script, volet déjà à l'écran ouvert d'emblée, saut par ancre traité.
- **Séquence** (échos « ouvrir ») : cadre 7/12, annotations 5/12, chaque vue s'ouvre de gauche à droite par-dessus la
  précédente (clip-path, 800 ms) avec un léger resserrement (scale 1,06 → 1) ; titres d'étape en slab `--t-xl`.
- **Réalisations** : panneaux bord à bord séparés par des charnières de 2 px (photo 4:5 en bureau, 4:3 en dessous),
  filet safran au survol, photo qui se resserre ; entrée `data-motion="cascade"` (genre ajouté à `motion/gsap.ts`,
  le contenu de chaque panneau monte, le fond crème reste).
- **Bande d'ouverture** alignée sur les volets : h1 sur deux colonnes, sous-titre et actions sur la troisième ; logo,
  h1 et catégories sur la même marge ; secondaire en lien souligné (tient sur une ligne à 1280).
- Charnière sombre de 6 px entre la bande des volets et la séquence (même aubergine de part et d'autre).
- Mouvement au repos : aucun (décision : le ton recueilli ne veut rien qui bouge sans le visiteur).
- Mouvement réduit : volets fixes, résumés visibles, séquence en flux avec ses photos, aucune entrée.
