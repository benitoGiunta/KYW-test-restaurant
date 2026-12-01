# Revue portfolio · Pizzeria Napoli Jambes · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site : une affiche de pizzeria de quartier (aplats rouge, vert, jaune, typo géante) dont la signature est une pizza tartiflette qui s'empile couche par couche au défilement.

Fraîcheur : `dist/` (01:14) postérieur à `src/` (`find -newer` vide), captures de QA-revue2 (01:20) postérieures au `dist/` : réutilisées. QA-revue2 ne couvre que accueil, carte et une « 404 » qui est la réponse brute de `serve.mjs` : les 5 pages (dont `404.html` réel) ont été mesurées par script maison (axe-core complet de node_modules, console, requêtes, débordement, mots coupés, balises) à 8 largeurs (360, 390, 768, 1024, 1280, 1440, 1536, 1920), axe à 390 / 1024 / 1440. Planches et captures d'élément : `.shots/nj-rev2-portfolio/` ; QA : `.shots-napoli-jambes-portfolio-revue2/`.

Scores /10 :
- design 7 : identité intacte, mais le correctif des cartes réduit le nom des plats sous le texte de description (`bento-390.png`, `bento-1024.png`) et les étapes sont rognées de 768 à 1280 px (`etapes-home-1024.png`).
- usabilité 6 : horaires et titre « COMMANDER » corrigés, mais la 3e étape « Recevez ou retirez » est coupée à 1024 px (bord à 1249 px) et un ingrédient de la carte est tronqué sur mobile (`pesto-390.png`).
- créativité 8 : signature « ça s'empile » conservée (pile allumée en scrub, prix final 14,50 € ; reduced-motion complet).
- contenu 7,5 : faits conformes (horaires, adresse, prix, nom public « Pizzeria Napoli Jambes » dans titres, JSON-LD, og, pied), mention « numéro à confirmer » ajoutée (accueil, pied, /commander/ x2) ; reste une chaîne mal espacée (« épinard,oignons,parmesan »).
- technique 6 : 0 erreur console, 0 requête en échec, 63 liens internes / ressources, 0 mort, CLS 0,003 / 0,001, LCP mobile 1,04 s (QA) ; mais 2 régressions de contraste axe (serious) introduites par les correctifs et un débordement caché par `overflow-x: clip`.

## Vérification des corrections annoncées (REVISION-1)
| id | verdict | preuve |
|---|---|---|
| F1-1 horaires rognés | corrigé quant au rognage, mais régression de contraste (voir F1-5) | 0 `.horaires__jour` hors fenêtre de 360 à 1920 px ; `hor-1440.png` : 4 jours entiers |
| F1-2 bento carte | corrigé quant au bord droit des cartes et aux prix (0 prix sur 2 lignes), régression de contraste et de hiérarchie (F1-6) et texte de carte encore rogné (F1-7) | `bento-1024.png`, `bento-390.png` |
| F1-3 h1 « COMMANDER » | corrigé | `cmd-1440.png` : une seule rangée de lettres, 24 px de marge, chapeau et boutons dégagés ; 1 `h1` partout |
| F2-4 pastille statique | corrigé | grep dist : « Midi en semaine, soir tous les jours », conforme à `donnees.json` (midi lun. à ven., soir 7 jours) ; calculée : « Ouvre à 11h00 » |
| F2-5 aria-prohibited / contentinfo | corrigé | axe complet à 390, 1024, 1440 sur 5 pages : plus de `aria-prohibited-attr` ni de `landmark-no-duplicate-contentinfo` ; un seul `<footer>` par page |
| F2-6a contraste lead sur vert | corrigé | crème sur `#17703d` = 5,3:1 ; plus de violation sur la-maison à 390 |
| F2-6b pile éteinte | corrigé | opacité 0,74 ; axe `color-contrast` 0 violation à 6 positions de défilement, 1440 et 390 (script `nj-r2-pile`) ; reduced-motion 1440 : 5 items à 1, prix 14,50 € |
| F2-7 nom | corrigé | « Pizzeria Napoli Jambes » dans `<title>`, JSON-LD `name`, `og:site_name`, pied sur les 5 pages |
| F2-8 téléphone | corrigé | « numéro à confirmer » présent (accueil 2, carte 1, la-maison 1, commander 3, 404 1) |
| F2-9 galerie | corrigé sur l'accueil (2 vignettes) ; la-maison ne montre plus qu'une image, légendée « image générique » | dist |
| F3 | non traités (annoncé) : F3-10 (« Merci beaucoup , »), F3-11 (virgules), F3-12 (compteur 4,50 €), F3-13, F3-14 toujours présents | grep dist, `planche.png` |

## Findings
### F1 (majeurs)
- **F1-4 (nouveau, hors passe 1) Étapes « Comment ça marche » / « En trois gestes » : la 3e carte est coupée de 768 à 1280 px, accueil et /commander/.** `src/pages/index.astro:111` et `src/pages/commander.astro:25` : `<ol style="grid-template-columns: repeat(3, 1fr)">` ; `1fr` = `minmax(auto, 1fr)`, le titre `--t-l` impose la largeur minimale. Colonnes mesurées : 1024 px → cartes 24-428, 452-884, **908-1249** (225 px hors fenêtre) ; 768 px → 419-816 et 840-1156 hors fenêtre (2 cartes sur 3) ; 1280 px → bord à 1343 ; 360 px → 363 ; OK à 1440. `overflow-x: clip` masque tout (scrollWidth = largeur). Preuve : `etapes-home-1024.png` (carte « 3 Recevez ou retirez » coupée à droite), `.shots/nj-rev2-portfolio/etapes-home-768.png`. C'est le défaut même de F1-1 et F1-2 resté sur ce composant. Correction : `repeat(3, minmax(0, 1fr))` et titre `strong` en `min(var(--t-l), …cqi)` avec `overflow-wrap: anywhere`, ou 1 colonne sous 1100 px ; re-mesurer `getBoundingClientRect().right` des `li` à 360, 768, 1024, 1280.
- **F1-5 (régression de F1-1) Horaires : de 1024 à ~1190 px les heures tombent à 14,6 à 17,9 px, crème sur rouge à 3,77:1 : axe `color-contrast` serious x12 sur /commander/ et x1+ sur l'accueil.** `base.css` `.horaires__jour dd { font-size: min(var(--t-xl), 8.4cqi) }` : sous ~1190 px le corps passe sous 18,66 px gras (seuil « grand texte »). Mesuré (script `nj-r2-dd`) : 1024 → 14,6 px, 1100 → 16,2, 1180 → 17,9 ; 1280 → 20 px et 768 → 24,9 px sont conformes. Preuve : axe `#f4eedf` sur `#e3352b` = 3,77:1. Correction : plancher `max(1.15rem, min(var(--t-xl), 8.4cqi))` avec ligne de plage sur deux lignes, ou 2 colonnes jusqu'à 1200 px ; aucun axe serious toléré. Aujourd'hui seul le cas 1024 à 1190 px est touché.
- **F1-6 (régression de F1-2) Cartes du bento : le nom du plat devient plus petit que sa description et noir sur rouge à 4,30:1 (axe serious).** `base.css` `.bento__carte h3 { font-size: min(var(--t-l), 6.4cqi) }` : 16 px à 390 px, 14,1 px à 360, alors que `.bento__carte p` fait 20 px (`base.css:176`) : la hiérarchie s'inverse (« PIZZA PESTO » plus petit que « PESTO, MOZZARELLA… », `bento-390.png`, `bento-1024.png` : « PIZZA HAMBURGER CHEESE » sur deux lignes collées à la description). Sous 18,66 px gras, le noir sur `#e3352b` (4,30:1) n'atteint plus 4,5 : axe `color-contrast` serious sur les cartes rouges, 10 nœuds sur /carte/ à 390 et 1024, 1 sur l'accueil à 390 et 1024. Correction : h3 plancher `max(1.2rem, …)` (≥ 19 px gras), `overflow-wrap: anywhere` pour le mot « méditerranéenne », et un `margin-bottom` entre le titre et la description ; sinon cartes rouges en crème sur vert ou texte ink à 5:1 (jaune).

### F2 (mineurs)
- **F2-7 bis Description de carte rognée dans les cartes du bento : « ÉPINARD,OIGNONS,PARMESAN » dépasse la carte** (`src/data/carte.json:264` et `:538`, « Pesto, mozzarella, épinard,oignons,parmesan », idem « mozzarella,scampis » sur Pizza royale). Chaîne sans espace, donc insécable : texte à 417 px pour une carte qui finit à 366 px à 390 px (51 px de trop, « PARME » coupé par le bord de l'écran), 417 / 360 à 1024 et 737 / 680 à 768 (le texte déborde sur la gouttière). Preuve : `pesto-390.png`. Correction : espaces après les virgules dans `carte.json` (c'est la F3-11 déjà signalée, devenue visible) et `overflow-wrap: anywhere` sur `.bento__carte p`.
- **F2-8 bis Marge gauche du bento et des chips : les cartes commencent à 64 px alors que la marge droite est de 24 px** (390 et 1024, `bento-390.png`) : cartes décentrées, 25 % de largeur perdue sur mobile. À vérifier dans `carte.astro` (colonne vide du gabarit ?) et recentrer sur la grille de 24 px.

### F3 (finitions)
- F3-10 à F3-14 de la passe 1 non traités (citation avec espace avant la virgule, « lardons oignons », compteur 4,50 €, loader mesuré seulement sous CPU x4, vide du hero 1440).
- F3-15 Apostrophes droites dans les textes de page propres au site : « Ça s'empile », « Aujourd'hui » (accueil et /commander/), à passer en U+2019 ; le « 404 » capturé par le QA n'est pas la vraie 404 (celle-ci n'a ni violation ni débordement).
- F3-16 `<title>` de l'accueil de 80 caractères (limite 70, WARN d'audit).

## Vérifié sans écart
`lang="fr"`, un seul `h1` par page, `noindex, nofollow` (conforme au prompt de la variante), mention « Maquette KYW, certaines données sont illustratives » et logo KYW sur les 5 pages ; JSON-LD `Restaurant` avec horaires ; 0 débordement de page (scrollWidth) aux 8 largeurs ; 0 erreur console ; 0 requête en échec ; liens internes et ressources : 63 testés sur le dist, 0 mort ; 0 tiret cadratin ; `reduced-motion` : contenu entièrement visible ; `404.html` réelle : 0 violation axe, 0 débordement.

## Ce qui est bien (à ne pas casser)
1. L'identité d'affiche (aplats, ombres dures, zigzag, typo extra-large), intacte après révision (`hor-1440.png`, `cmd-1440.png`).
2. La signature « ça s'empile » : pile éteinte désormais lisible (0,74) et prix en fin de course, reduced-motion complet.
3. Le titre « COMMANDER » et les horaires à 1440 : corrections nettes, avec la pastille d'ouverture exacte et la mention « numéro à confirmer » bien placée.
