# Revue portfolio · Gecko Thai Kitchen · passe 2

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une affiche de traiteur thaï en aplats orange, jaune et vert, titres géants, cartes de plats à ombre dure et une boîte de Pad Thai « en cinq couches » qui s'empile au défilement.

## Périmètre et méthode

- Base : `dist/gecko-thai/portfolio/` (19:57) plus récent que `src/` et identique à `sites/gecko-thai-portfolio/dist` (`diff -rq` vide) ; QA-revue2 (20:03) postérieure au dist, donc réutilisée. Planche lue : `.shots-gecko-thai-portfolio-revue2/home/planche.png`. QA-revue2 ne couvre que 3 pages sur 6 (accueil, carte, 404) : je n'ai pas relancé de crawl complet.
- Mesures propres (Playwright + axe-core, serveur `serve.mjs` interne au script, arrêté en fin de script, aucun processus laissé) : 5 pages x 6 largeurs (1920, 1440, 1280, 1024, 768, 390) pour `scrollWidth`, h1, console, requêtes, rectangles de `.formule`, `.formule__prix`, `.horaires__jour`, `dd`, `h1`, `.bento__carte` ; axe complet à 1440, 1024 et 390 ; axe sur la vraie `404.html` ; 18 liens uniques de la navigation testés (0 mort). Captures ciblées dans `/tmp/claude-0/s/673840030382/scratchpad/m/` (`planche.png`, `c23-1024.png`, `carte-1024.png`, `carte-1280.png`).
- Textes : téléphones, adresses, e-mail, horaires des deux adresses recoupés avec `donnees.json` (Namur et Grez-Doiceau identiques à l'affichage, y compris « Aujourd'hui » = dimanche 13/12). Aucun `T-faux`, aucun `T-invente`. 0 tiret cadratin ou demi-cadratin dans le texte des 5 pages.
- `noindex`, « Maquette KYW », `kyw-signature`, `lang="fr"`, 1 `h1`, JSON-LD présents sur les 5 pages ; 1 seule balise `<footer>` par page.

## Vérification des corrections annoncées (REVISION-1)

| id | verdict | preuve |
|---|---|---|
| F1-1 formats `/a-emporter/` | confirmé | 3 cartes entières, « dès 14,50 € » entier à 1440 et 1024 (planche) ; 0 rectangle hors fenêtre à 1920/1440/1280/1024/768/390 |
| F1-2 horaires | confirmé | 4 colonnes entières à 1440, JEU lisible, `11h30 → 14h30` sur une ligne, 2 colonnes à 1024 ; `/commander/` et accueil : 0 hors fenêtre |
| F1-3 h1 `/commander/` | confirmé | 1 ligne partout : 169 px de haut à 1440, 120 à 1024, 90 à 768, 41 à 390 (police 151 / 107 / 81 / 37 px) |
| F2-1 contrastes | confirmé | axe : `/carte/`, `/a-emporter/`, `/commander/`, `/maison/` = 0 violation à 1440, 1024, 390 ; vraie `404.html` = 0 violation (la violation de QA-revue2 vient du repli `/nope/` du serveur de test). Accueil : voir F3-1 |
| F2-2 aria-prohibited-attr | confirmé | absent d'axe sur les 5 pages |
| F2-3 contentinfo | confirmé | 1 seul `<footer>` par page, aucune violation `landmark-no-duplicate-contentinfo` |
| F2-4 prix répétés | partiel | « Cornet / boîte : » : 1 occurrence sur `/carte/` (15 avant) ; plus de tiret dans le tableau des boissons (« non proposé » x 3). Reste la répétition des soupes (F3-2) |
| F2-5 piquant / prix manquant | confirmé | 13 mentions « piquant » sur `/carte/` (Yam Pak, Yam Neua étiquetés, capture 1024) ; « Prix : voir sur place » x 2 pour les n° 68 et 70, aucun prix inventé |
| F2-6 title | confirmé | « Gecko Thai Kitchen \| Thaï à emporter, Namur et Grez-Doiceau » (59 caractères) |

## Findings

### F1 (majeur)

**F1-1 · `/carte/` et accueil : la grille de cartes `.bento` déborde de la fenêtre entre ~1000 et ~1300 px, la 3e colonne est coupée.**
- Preuve : `.bento__carte` mesurées à 1024 px : 12 cartes sortent de la fenêtre sur `/carte/` (n° 13 : `717-1036`, n° 23, 222, 33, 36, 39, 53, 56… : `767-1142` pour une fenêtre de 1024), 2 cartes sur l'accueil (`767-1142`). À 1280 px : 5 cartes (n° 23, 222, 33, 36, 39) en `873-1304` sur 1280, soit 431 px de large dans une colonne de 389 px. Capture `c23-1024.png` : la carte n° 23 « LAAB » est coupée en plein texte (« SALADE DE POULET », « 15,50 » sans « € »), les n° 222 « YAM NEUA » aussi ; `carte-1024.png` : bordure droite et ombre de la carte n° 13 rognées. À 1440, 1920, 768 et 390 : 0 carte hors fenêtre. `scrollWidth` de la page reste égal à la fenêtre parce que `.affiche` a `overflow-x: clip` (même masquage que la passe 1).
- Cause : `base.css:169` `.bento { grid-template-columns: repeat(3, 1fr) }` : même défaut que les `.formules` et `.horaires` corrigés en F1-1 et F1-2, mais `.bento` n'a pas été traité (REVISION-1 n'en parle pas) ; le contenu minimal d'une carte (prix `--t-xl` « 15,50 € », titres en `--t-l`) dépasse la colonne. Le seuil de passage à 2 colonnes est `max-width: 1023px` (`base.css:179`), donc 1024 px tombe en 3 colonnes.
- Correction : `repeat(3, minmax(0, 1fr))` et `repeat(2, minmax(0, 1fr))` ; borner `.bento__prix` à la colonne (`container-type: inline-size` sur `.bento__carte` et `font-size: min(var(--t-xl), 16cqi)`) avec `overflow-wrap: anywhere` en filet ; passer à 2 colonnes jusqu'à 1279 px si les titres (« TOM WOONSEN ») ne tiennent pas sur 3. Re-mesurer `.bento__carte` à 1920, 1440, 1280, 1024, 768 et 390 : `right <= clientWidth`.

### F2 (mineurs)

Aucun.

### F3 (finitions)

- **F3-1** Accueil : axe lancé au chargement (scroll 0) remonte `color-contrast` serious sur 15 nœuds (10 à 390 px), tous dans `li[data-empile-item]` (`.num`, `span`, `small`, ratio 1,6 à 1,7, `#599b70` sur `#1a7a43`). Ce sont les lignes de la boîte « cinq couches » encore à opacité réduite avant leur révélation ; aux positions 1500 et 3000 px, 0 violation. Transitoire, comme annoncé, mais un audit automatique le comptera : démarrer ces lignes à une opacité qui reste lisible, ou exclure `[data-empile-item]` tant que la section n'est pas atteinte.
- **F3-2** Soupes de `/carte/` : n° 11, 12, 13 répètent le même bloc de deux lignes (« Namur végétarien 9,50 €, poulet 10 € … Grez-Doiceau végétarien 10 € … »), audit WARN 3x. Appliquer aux soupes le bloc unique « Prix selon l'accompagnement » déjà utilisé pour les plats.
- **F3-3** Restes de la passe 1 non traités (F3 non demandés) : apostrophes droites « Aujourd'hui » (14 occurrences sur l'accueil) ; « boeuf » (9 sur `/carte/`, à écrire « bœuf » à l'affichage) ; « directement au comptoir » (accueil et `/a-emporter/`) non prouvé par le dossier (« sur place »).
- **F3-4** Accueil : deux balises `<title>` (`<svg><title>` de la boîte de Pad Thai et du bento d'empilement) ; sans effet sur l'onglet, à retirer si `aria-label` suffit.
- **F3-5** Faux positifs de l'audit à ignorer : « pas de robots.txt / sitemap » (présents : `dist/gecko-thai/portfolio/robots.txt`, `sitemap-index.xml`) ; « Prix : voir sur place piquant » répété 2x (ce sont bien les deux plats n° 68 et 70).

## Ce qui est bien (à ne pas casser)

1. Les trois correctifs F1 de la passe 1 tiennent à 6 largeurs : formats d'`/a-emporter/` entiers, horaires en 4 colonnes lisibles avec « AUJOURD'HUI » exact, `h1` de `/commander/` sur une ligne.
2. Contenu exact et propre au restaurant : coordonnées, horaires des deux adresses, URL de commande ; rien d'inventé, « voir sur place » plutôt qu'un prix fabriqué.
3. Technique saine : 0 erreur console, 0 requête en échec, 0 lien mort sur 18, axe à 0 sur 4 pages sur 5 et sur la vraie 404, LCP mobile ~1 s, CLS <= 0,02, 60 FPS.

## Scores /10

- Design 8 : identité forte et tenue ; seule la grille de cartes casse à 1024-1280.
- Usabilité 6,5 : prix et description coupés sur la carte à 1024 px (portrait de tablette en paysage et petits portables).
- Créativité 7,5 : boîte « cinq couches », bandeau d'état, étiquette « aujourd'hui ».
- Contenu 8 : exact, sans filler ; reste la répétition des soupes.
- Technique 7 : tout est mesuré propre sauf le `1fr` non borné de `.bento`.

## Décompte

F0 : 0 · F1 : 1 · F2 : 0 · F3 : 5

`PUBLIABLE` exige 0 débordement : F1-1 est un débordement de grille masqué par `overflow-x: clip`. Corriger `.bento` puis mesurer à nouveau ; le reste est publiable en l'état.
