# Revue portfolio · Pizzeria Napoli Jambes · passe 3
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site : une affiche de pizzeria de quartier (aplats rouge, vert, jaune, typo géante, ombres dures) dont la signature est une pizza tartiflette qui s'empile couche par couche au défilement.

Fraîcheur : `dist/` (01:31) postérieur à `src/` (`find -newer` vide) ; captures de `QA-revue3.md` (01:31 à 01:38) postérieures au `dist/` : réutilisées (planches home, carte, 404). Le QA ne couvre que accueil, carte et une « 404 » qui est la réponse brute de `serve.mjs` : les 5 pages (dont `404.html` réel) ont été mesurées par script maison (axe-core complet de `node_modules`, console, requêtes, débordement, mots coupés par `Range`, balises) à 9 largeurs (360, 390, 768, 1024, 1100, 1180, 1280, 1440, 1920), axe à 8 largeurs hors 1920. Captures ciblées : `.shots/nj-rev3-portfolio/` (`p-a.png`, `p-b.png`, `ils-360.png`).

Scores /10 :
- design 8 : identité d'affiche intacte, cartes du bento lisibles et alignées (`p-b.png`) ; un titre coupé à 360 px (`ils-360.png`) ; étapes en une seule colonne jusqu'à 1199 px, vide à droite (F3-18).
- usabilité 7,5 : horaires, étapes et cartes lisibles de 360 à 1920 px, sauf « ILS COMMANDEN(T) » rogné à 360 px sur La maison.
- créativité 8 : la pile « ça s'empile » est conservée (5 items, prix 14,50 € en fin de course), reduced-motion complet.
- contenu 8 : faits conformes (horaires, adresse, prix, avis 4,5 sur 952 et dates 14/16/21/26-11-2026 vérifiés dans `donnees.json`), nom public, mention « numéro à confirmer », 0 invention ; reste la typographie du texte client (F3).
- technique 7,5 : 0 violation axe sur 40 cas (8 largeurs x 5 pages), 0 erreur console, 0 requête en échec, 99 liens et ressources internes testés sur le `dist/`, 0 mort ; un mot rogné à 360 px (F1-9).

## Vérification des corrections annoncées (REVISION-2)
| id | verdict | preuve |
|---|---|---|
| F1-4 étapes coupées | corrigé | `index.astro:111`, `commander.astro:25` : classe `etapes__trois` ; `base.css:207-208` 1 colonne sous 1200 px, 3 colonnes `minmax(0,1fr)` dès 1200 ; mesure `.etapes li` : bord droit max 1000 (1024), 744 (768), 1256 (1280), 1076 (1100, /commander/) pour des fenêtres de 1024, 768, 1280, 1100 ; 3 cartes, 0 texte hors boîte ; `p-a.png` et `p-b.png` : cartes entières |
| F1-5 contraste horaires | corrigé | `base.css:192` plancher `max(1.2rem, …)` : `dd` minimum 19,2 px à 1024, 1100 (/commander/), 20 px à 1280 ; axe `color-contrast` : 0 nœud sur 5 pages à 1024, 1100, 1180, 1280 |
| F1-6 h3 du bento | corrigé quant au contraste et au rognage | `base.css:175` h3 19,2 px minimum, `overflow-wrap:anywhere`, marge basse ; axe 0 violation sur /carte/ et accueil à 390 et 1024 ; `p-b.png` : « PIZZA MÉDITERRANÉENNE » et « PIZZA HAMBURGER CHEESE » tiennent sur deux lignes sans toucher la description ; la hiérarchie reste fine (titre 19,2 px contre description 20 px, voir F3-19) |
| F2-7 bis texte rogné | corrigé | `carte.json` : « épinard, oignons, parmesan » espacé (grep dist) ; `pesto-390.png` / `p-a.png` : 4 lignes entières, 0 carte ou paragraphe hors fenêtre aux 9 largeurs |
| F2-8 bis marge gauche 64 px | corrigé | `.bento` `padding:0; margin:0` ; `bentoLeft` = 24 px à 390, 768, 1024, 1280 |
| F3 | non traités (annoncé) : « Merci beaucoup , », « lardons oignons », compteur 4,50 €, apostrophes droites, `<title>` de 83 caractères toujours présents (grep dist) | voir F3 |

Hors liste : les régressions de la passe 2 (contraste, rognage) ne reviennent pas ; la mention « numéro à confirmer » et la pastille « Midi en semaine, soir tous les jours » sont conservées.

## Findings
### F0
Aucun. Build OK (QA : exit 0, 5 pages).

### F1 (majeur)
- **F1-9 (nouveau, présent depuis la passe 1, manqué par les passes 1 et 2) La maison, titre « ILS COMMANDEN(T) » rogné à 360 px, et dans la gouttière à 390 et 412 px.** `src/pages/la-maison.astro:36` : `<h2 class="display display--xl affiche__titre" data-split="words">Ils commandent</h2>`. Mesure (`Range`) : à 360 px la boîte du h2 finit à 336 px, le texte à 367 px (fenêtre 360), donc le « T » est coupé par `overflow-x: clip` (scrollWidth intact, axe muet) ; à 390 px texte 380 / boîte 366 ; à 412 px texte 390 / boîte 388 ; correct à 768 px (744 / 744). Preuve : `.shots/nj-rev3-portfolio/ils-360.png` (« COMMANDEN » collé au bord), script maison (cas `la-maison/` 360 : `HORS 1`). Correction attendue : borner la taille du `display--xl` de ce titre (`font-size: min(var(--t-xl), 9.5cqi)` ou `overflow-wrap: anywhere` avec `hyphens`), puis re-mesurer `Range.right` du h2 à 320, 360, 390, 412 px sur La maison ; vérifier les autres `display--xl` à 360 px (un seul autre cas rencontré : « ÇA MARCHE », « ÇA SORT DU FOUR » tiennent).

### F2
Aucun.

### F3 (finitions)
- F3-15 Apostrophes droites dans les textes de page propres au site : « Ça s'empile », « Aujourd'hui » (accueil, /commander/), à passer en U+2019.
- F3-16 `<title>` de l'accueil de 83 caractères (limite 70, WARN d'audit) : « Pizzeria Napoli Jambes | Pizzas, pâtes, livraison et à emporter à Jambes (Namur) ».
- F3-17 Texte client recopié tel quel : « Merci beaucoup , ça été livré très vite ! » (espace avant la virgule, faute d'accord), « lardons oignons, reblochon » (virgule manquante, `donnees.json:316`) ; fidèle à la source, à normaliser avec « exemple » ou corriger de façon assumée.
- F3-12 (reste) Compteur 4,50 € en début de pile avec la légende « la tartiflette en 30 cm, 29,50 € en 50 cm » (planche home, `d-02-scroll`, `m-02-scroll`) : le prix de 4,50 € précède le 14,50 € final ; légende incohérente avec le prix affiché à ce moment du défilement.
- F3-18 Étapes : une seule colonne de 768 à 1199 px, carte étirée à gauche avec un grand vide à droite (`p-b.png`) ; acceptable, 2 colonnes serait plus dense. h3 du bento (19,2 px) quasi égal à la description (20 px) : titre distingué seulement par la graisse (F3-19).

## Vérifié sans écart
`lang="fr"`, un seul `h1` par page, `noindex, nofollow` (conforme au prompt de la variante), mention « Maquette KYW, certaines données sont illustratives » et logo KYW (un seul, un seul `<footer>`) sur les 5 pages ; JSON-LD `Restaurant` (adresse, 12 plages d'horaires, téléphone) sur les 5 pages ; description et OG présents ; `robots.txt`, `sitemap` présents dans `dist/` (le « absent » du QA est un faux positif) ; scrollWidth = fenêtre aux 9 largeurs ; 0 erreur console ; 0 requête en échec ; 0 violation axe (complet, sans `runOnly`) sur 40 cas ; 99 liens et ressources internes, 0 mort, 0 hors `base` ; pastille « Ouvre à 11h00 » sur toutes les pages ; CLS 0 à 0,001 et LCP mobile 1,0 à 1,1 s (QA) ; hover/clavier/reduced-motion : 0 anomalie (QA). Le « 404 » du QA est la réponse brute du serveur : `404.html` réel mesuré, 0 écart.

## Ce qui est bien (à ne pas casser)
1. L'identité d'affiche (aplats, ombres dures, zigzag, typo extra-large) conservée sur tout le site, y compris les cartes du bento à 390 et 1024 px.
2. La signature « ça s'empile » : pile lisible, prix final 14,50 €, reduced-motion complet.
3. Les horaires, étapes et formulaire de commande : lisibles de 360 à 1920 px, vérifiés un à un (REVISION-2 tenue sur tous ses points).
