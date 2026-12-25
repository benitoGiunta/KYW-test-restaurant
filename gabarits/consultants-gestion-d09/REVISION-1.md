# Révision 1 · consultants-gestion-d09 (verdict jury p1 : A_REVISER, 6,45)

Preuves : `/tmp/…/scratchpad/consultants-gestion-d09/c2/` (captures ciblées), script de mesure maison (pivot à 0/25/50/75/100 % et bas de page, 1440×900 et 390×844 ; fondu du mot en bas de page sur 5 routes ; portraits), `qa/controle-revision.json`.

## F0 / F1
| # | Correction | Fait | Preuve |
|---|---|---|---|
| F0 contenu | Engagements absents des données (reporting, montage) | Fait : les trois phrases retirées de `src/data/reperes.ts` | `grep "comptable\|remplacer\|vous-même" src/data/reperes.ts` : 0 |
| F0 design | Apostrophe détachée dans le mot vertical (évaluation) | Fait : `text-orientation: sideways` sur tous les mots de marge (aucun glyphe redressé) + mot court par fiche (prop `court` de `PageMarge`, le h1 lisible garde le nom entier) : Valeur, Famille, Fonds, Conseil, Montage, Reporting | texte du mot mesuré : « Valeur » à 1440 et 390 |
| F1 design | Mot tranché sous l'en-tête en bas de page | Fait : le mot s'efface sur les 120 px de défilement qui précèdent le relâchement de la colle (script de `PageMarge`) | opacité 1 en haut, 0 en bas de page sur /cabinet, /expertises/evaluation, /contact, /404, /etudes-de-cas, à 1440 et 390 |
| F1 contenu | « Au programme : préparation puis action. » ×4 | Fait : ligne retirée de `pages/expertises/index.astro` | grep dist : 0 |
| F1 créativité | Moment signature mobile (petit mot dans un écran vide) | Fait : en mobile, marge verticale étroite (2,75 rem) au lieu du bandeau ; le mot pivote comme en bureau, course raccourcie (150 svh au lieu de 200), il grandit dès 20 % de la course (power1.out) | hauteur du mot à 390 : 103 px (0 %), 119 (25 %), 232 px de large à 50 %, 314 px à 100 % ; capture accueil-390-pivot-* |
| F1 usabilité | Lignes d'expertise sans signe d'ouverture | Fait : flèche → après chaque titre de ligne (`.lignes h3 a::after`), qui avance de 0,3 em au survol et au focus | captures evaluation-bas-1440 |
| F1 design | CLOSING final décapité ; mot et texte sur deux axes | Fait : le mot se pose sur la colonne de contenu (x = 352 = x du h2 à 1440 ; 61 = 61 à 390), juste au-dessus du titre ; titre, phrase et boutons arrivent à 80 % de la course (opacité seule, `:focus-within` les montre au clavier) ; après la course, le mot s'efface avant d'atteindre l'en-tête | 0 chevauchement mot/texte visible de 0 à 100 % ; en bas de page opacité 0 (1440 et 390) |

## F2
| Correction | Fait | Preuve / pourquoi |
|---|---|---|
| Accueil 390/768 : 600 px d'aplat presque vide | Fait (avec le F1 créativité) | course −50 svh, mot qui grandit tôt |
| Portraits de tailles différentes | Fait : même cadre 200 × 267 (3:4) pour les onze, grille à colonnes de 200 px (la plus petite source) | mesure : une seule taille « 200x267 » à 1440 et 390 |
| Demi-lignes sous la bande collante (390, 768) | Fait : plus de bande horizontale sous 900 px ; la marge verticale a sa propre colonne, le texte ne passe plus dessous | capture cabinet-390 |
| Idée de marge perdue en mobile, mot doublé | Fait : marge verticale étroite gardée à toutes les largeurs | capture accueil-390-haut |
| Cas en blocs identiques « Closing a accompagné » | Fait en partie : accroche = l'issue (`resultat`) ; départ (`contexte`, « Au départ : ») et intervention dépliables ; premier cas mis en avant (filet accent, titre agrandi) et repris sur l'accueil (bloc « Un cas, 2026 » sous Transactions). La « difficulté » n'existe pas au dossier : non inventée | `src/pages/etudes-de-cas/index.astro`, `src/pages/index.astro` |
| Registre en double, blocs répétés sur les fiches | Fait : registre filtré des sociétés déjà racontées ; atouts et « temps d'une mission » retirés des huit fiches, remplacés par un renvoi vers /cabinet#methode | `pages/expertises/[id].astro` |
| Bas des fiches en HTML brut | Fait : autres missions du groupe en lignes (titre + résumé + flèche), un seul renvoi espacé | capture evaluation-bas-1440 |
| H1 accueil trop faible | Fait : `clamp(4rem, 7.6vw, 8.25rem)` (≈ 109 px à 1440, 2× le h2), 13 ch | capture accueil-1440-haut |

## F3
- Fait : « LinkedIn » (pied), espaces sous les h3 et autour du formulaire, majuscule des points « reconnue pour » (CSS `::first-letter` ; la phrase complète demanderait de réécrire la donnée), 404 composée sur un écran (boutons au lieu de liens empilés), mots courts par page (F0).
- Non fait : alignement du logo sur la colonne de marge (touche l'en-tête du socle ; budget).

## Contrôle
`qa/controle-revision.json` : 15 pages, **0 FAIL**, 3 WARN page-pauvre (fiches courtes après retrait du remplissage et des blocs répétés, voulu par le cahier « sans remplissage »). Un FAIL typo intermédiaire (« Au départ : » après un `<strong>`) corrigé par une insécable explicite.
