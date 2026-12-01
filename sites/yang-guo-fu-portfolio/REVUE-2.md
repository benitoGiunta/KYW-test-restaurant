# Revue portfolio · Yangguofu Malatang Namur (yang-guo-fu) · passe 2

Verdict : A_CORRIGER (0 F0, 0 F1, 2 F2, 5 F3)

Lecture en une ligne de l'idée du site : une affiche de rue sérigraphiée (aplats orange, jaune, vert, titres géants en Archivo large) où un bol dessiné se remplit couche par couche jusqu'au prix « 3,49 € les 100 g » (inchangée depuis la passe 1, non remise en cause).

Fraîcheur : dernier fichier de `src/` à 21:33:52, `QA-revue2.md` et ses captures à 21:38 à 21:44 : captures postérieures au code, donc réutilisées. Le QA ne couvrait que accueil, carte et 404 brute (pas de Venir ni Malatang) ; j'ai donc mesuré moi-même les 5 pages (dont le vrai `404.html`) avec un serveur propre sur le port 4562 (PID 5998, arrêté par `kill 5998`). Le `dist/yang-guo-fu/portfolio/index.html` est modifié dans l'arbre de travail (+1/-1 ligne, non commité) : sans effet sur les mesures ci-dessous, à relire au commit du réviseur.

## Vérification des corrections annoncées dans REVISION-1.md

| id | annonce | résultat passe 2 | preuve |
|---|---|---|---|
| F1-1 horaires jeudi | corrigé | **confirmé** | 4 colonnes sans débordement dès 1280, 2 colonnes à 1024 ; `right` maximal des cartes d'horaires : 1014 (1024), 1265 (1280), 1426 (1440), 1523 (1536), 1910 (1920), toujours < fenêtre ; 0 texte plus large que sa carte ; captures `h1024b`, `v1280` : jeudi entier, plus de carte « Dimanche » vide en largeur à 1280 |
| F1-2 4e étape coupée | corrigé | **confirmé** | `right` des 4 `li` (accueil et `/carte/`) : 1000 à 1024, 1256 à 1280, 1416 à 1440, 1512 à 1536, 1896 à 1920 ; capture `e1440`, `c1280` : « VOTRE SAUCE » et sa phrase entières |
| F1-3 prix « ,49 € » | corrigé | **confirmé** | `innerText` = « 3,49 € » à 5 positions de scroll (5, 25, 50, 75, 95 % de la scène) à 1440 et 390 px ; seulement 2 caractères sous 1 d'opacité à 5 % (animation en cours), 0 ensuite ; captures `d-scene-0.5`, `m-scene-0.5` : prix lisible |
| F2-1 contraste sous-titre pile | corrigé | **confirmé** pour les items allumés | plus de nœud `.is-on` en échec ; reste le cas des items non allumés (voir F2-B) |
| F2-2 contraste crème sur vert | corrigé | **confirmé** | `--vert` #187a42 (`tokens.css:9`), crème sur vert 4,65:1 ; 0 nœud `.zh` / `.lead` en échec sur carte, malatang, venir à 1440 et 390 |
| F2-3 aria-prohibited-attr | corrigé | **confirmé** | 0 violation sur 5 pages x 2 largeurs ; 0 `[data-split][aria-label]` ni `[data-empile-prix][aria-label]` |
| F2-4 double contentinfo | corrigé | **confirmé** | 1 `footer`/contentinfo par page sur 5 pages ; plus de `landmark-no-duplicate-contentinfo` |
| F2-5 loader mobile | corrigé partiellement | **non confirmé** | CDP CPU x4 + 1,6 Mbit/s, 2 passes : `is-loaded` à 3267 et 3302 ms depuis la navigation (4152 et 4211 ms en passe 1, soit environ 0,9 s gagnée) ; l'objectif de la revue 1 était ≤ 2,6 s (voir F2-A) |
| F2-6 « végé » | corrigé | **confirmé** | badge « vegan » ; 0 occurrence de « végé » dans le rendu des 4 pages |

Non traités par la révision (hors liste) : F3-1 à F3-4, toujours présents (voir plus bas).

## Scores /10
- Design 8 : identité affiche intacte, grilles d'horaires et d'étapes désormais propres à toutes les largeurs (planche `h1024b`, `v1280`, `e1440`, `c1280`) ; un point de moins pour la carte « Dimanche » étirée et les états éteints très pâles de la pile.
- Usabilité 8 : le jeudi et la 4e étape sont visibles, le prix est entier pendant toute la scène, 0 lien mort sur les liens internes déjà contrôlés en passe 1 (14) ; le loader mobile reste long (3,3 s).
- Créativité 8 : bol qui s'empile, liste qui s'allume, prix qui claque, 404 « Affiche arrachée » conservés.
- Contenu 8 : 0 fait faux, 0 invention (textes inchangés depuis la passe 1) ; mention « Maquette KYW, certaines données sont illustratives » sur 5 pages sur 5.
- Technique 7 : build OK (QA : exit 0), 0 erreur console, 0 requête en échec sur 10 chargements (5 pages x 2 largeurs), 0 débordement de page, 0 violation axe critique ; il reste un `color-contrast` serious sur l'accueil (F2-B) et le loader mobile (F2-A).

## Findings

### F2 (mineurs)

**F2-A · Loader mobile encore à 3,3 s (objectif de la passe 1 : ≤ 2,6 s).**
Preuve : mesure CDP (CPU x4, 1,6 Mbit/s, latence 150 ms), accueil 390 px, `html.is-loaded` à 3267 puis 3302 ms depuis la navigation. `src/engine/loader.ts:15-16` : MIN 0,4 s et MAX 1,4 s en mode court, donc le gros du temps est le chargement de la page sous réseau bridé (HTML 40 Ko, 61 Ko de JS gz, polices 88 Ko, images 808 Ko) avant que le loader puisse démarrer son compte. Le LCP mobile reste le texte du loader (QA : 1008 ms), le contenu réel n'est interactif qu'après 3,3 s.
Correction : démarrer le plafond MAX dès le premier script exécuté (et non après `window.load`), ou n'attendre que la police d'affichage et l'image du héros (pas les 808 Ko d'images de la galerie) ; remesurer deux passes, viser ≤ 2,6 s.

**F2-B · `color-contrast` serious sur l'accueil : items non allumés de la pile (1,6 à 1,7:1), 15 nœuds à 1440 px et 10 à 390 px.**
Preuve : axe après repos de 2,6 s à 16 positions de défilement ; `li[data-empile-item]:nth-child(1..5) > .num / span / small` : premier plan #579b6f à #5e9f74 sur #187a42, opacité effective 0,29 à 0,32 (planche `d-scene-0.5` : « 04 LA SAUCE » et « 05 LE PIMENT » à peine lisibles). L'état s'efface quand la scène avance (5 items allumés sur 5 à 95 %, vérifié desktop et mobile), mais le texte à venir est affiché à 29 % d'opacité sans alternative, et axe le compte en échec. QA-revue2 annonce 0 violation parce que l'audit a été pris en défilement rapide ; en repos, la violation se reproduit à chaque position.
Correction : états à venir en crème pleine opacité avec un autre marqueur (contour pointillé sur le numéro, titre sans remplissage ou plus petit), ou opacité minimale 0,7 avec couleur recalculée à ≥ 4,5:1 (la crème sur #187a42 vaut 4,65:1 à pleine opacité, donc aucune atténuation par opacité ne passe ; il faut changer de traitement, pas d'opacité).

### F3 (finition)
- **F3-1 (reste de la passe 1)** `/404.html` : meta description de 37 caractères et canonical vers `/yang-guo-fu/portfolio/404/` qui n'existe pas (mesure rendue : desc 37, canon `…/portfolio/404/`).
- **F3-2 (reste)** Pastille « Ouvert jusqu'à… » : `src/motion/drivers.ts` ne contient aucune occurrence de `Brussels` ; l'heure est celle du visiteur, pas celle de Namur.
- **F3-3 (reste)** Carte « Dimanche » : capture `h1024b` et `v1280` : carte tout juste alignée, mais toujours isolée en fin de grille ; à 2 colonnes (1024) elle occupe une ligne à elle seule : acceptable, finition seulement.
- **F3-4 (reste)** Chiffres décoratifs 01 à 06 et eyebrow « LE CONCEPT » (`/malatang/`) : non traités, léger air de gabarit.
- **F3-5 (nouveau)** Typographie : 5 occurrences (page Venir, comptées dans le HTML) d'espace simple avant « : », 0 espace insécable ; effet visible sur `/venir/` à 1280 px où la ligne « Le dimanche n'est pas communiqué / : appelez. » commence par le deux-points (`src/pages/venir.astro:26`, aussi `site.ts:141`). Correction : U+00A0 avant « : », « ; », « ? », « ! » dans les données et gabarits (script Python, pas `perl`).

## B. Contenu et méta (contrôlés à nouveau en passe 2)
- Faits inchangés (aucune modification de `donnees` ni de textes dans REVISION-1 hors badge « vegan ») : adresse, téléphone, horaires, prix, bouillons et sauces conformes à `donnees.json` (passe 1, 0 écart).
- 5 pages sur 5 : `noindex`, `lang="fr"`, 1 `h1`, mention « Maquette KYW… », 1 logo `kyw-signature`, titles uniques (« Yang Guo Fu | Malatang à Namur », « La carte », « Le malatang », « Venir », « Affiche arrachée »), descriptions 124 à 146 caractères (404 : 37).
- Reduced-motion `/venir/` et `/malatang/` (non vérifié en passe 1) : 0 texte à opacité 0 ; scène de la pile entièrement allumée dès l'arrivée (5/5) ; 0 tiret cadratin.

## C. Mesures (passe 2)
| Contrôle | Résultat |
|---|---|
| Console / requêtes en échec | 0 / 0 sur 10 chargements (5 pages x 1440 et 390) |
| Débordement des grilles d'horaires et d'étapes | 0 sur 5 largeurs (1024 à 1920), accueil, `/carte/`, `/venir/` |
| Éléments texte hors fenêtre | 0 sur `/carte/` et `/venir/` ; accueil : uniquement la piste de la galerie horizontale (`.galerie__piste`, `width: max-content` dans un `overflow: clip`, voulu) |
| axe | color-contrast serious accueil (F2-B) ; 0 violation sur carte, malatang, venir, 404 ; 0 critical |
| Loader mobile (CPU x4, 1,6 Mbit/s) | 3267 / 3302 ms (F2-A) |

## Ce qui est bien (à ne pas casser à la révision)
1. L'identité d'affiche (aplats, Archivo étiré, ombres décalées) et la 404 « Affiche arrachée » restent cohérentes ; le vert #187a42 plus profond n'a rien cassé (planche des horaires et du bloc vert).
2. Les corrections d'horaires et d'étapes par `minmax(0,1fr)` et `cqi` tiennent à 5 largeurs sans dégrader la composition : ne pas toucher aux colonnes.
3. Le prix « 3,49 € » entier pendant toute la scène, avec le bol qui s'empile et la bande défilante : signature mémorable conservée.
