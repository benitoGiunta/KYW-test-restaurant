# Revue portfolio · Le D'Arville · passe 1

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une salle sombre vert sapin et cuivre, façade en vigne vierge plein écran, chiffres monumentaux (73, 5, 200, 20) à cheval sur les photos, un filet cuivre qui suit la lecture sous l'en-tête : la ferme en brique racontée comme une maison de table, sobre et sérieuse.

Scores /10
- Design 8 : hero `d-01-hero.png` (façade, titre Boska en capitales, un seul CTA plein), carte `d-03-scroll.png` (lignes pointillées, prix en display) cohérents ; palette tenue sur 7 pages.
- Usabilité 8 : lien d'évitement en premier (stops[0] = « Aller au contenu »), 0 focus invisible, header avec « Réserver » toujours visible, `scrollWidth = innerWidth` à 390 et 1440 sur les 6 pages ; défaut : « 28 € » coupé dans la carte (F2-1).
- Créativité 7 : chiffre monumental et rideau sont une vraie signature ; pages histoire, Barabas et réservation retombent sur une mise en page plus sage (colonne de texte, blocs alternés) ; la réservation est très austère (`planche-reservation.png`).
- Contenu 7 : faits conformes à `donnees.json` sur prix, plats, horaires, adresse, téléphone, liens ; un nom propre inventé (F1-1), quelques libellés ambigus.
- Technique 9 : build OK, 7 pages, 0 erreur console, 0 requête en échec, 0 violation axe sur les 3 pages shootées, LCP mobile 1336 ms accueil, CLS 0 à 0,019, pas de débordement, JSON-LD `Restaurant` complet.

## Findings (triés par gravité)

### F1 (majeur)
- **F1-1 · T-faux / T-invente · `sites/le-darville-portfolio/src/pages/histoire.astro:10`** : la meta description (et donc `og:description`, `twitter:description`) de la page « La maison » dit « Estelle et Olivier Bourguignon ». `donnees.json` > `equipe[1]` : Estelle, « nom de famille inconnu ». Le corps de page, lui, écrit correctement « Estelle et Olivier ». Preuve : `dist/le-darville/portfolio/histoire/index.html`, balise `<meta name="description">`. Correction : « Estelle et Olivier, une ferme en brique du 19e siècle à Wierde, la Villa Barabas et la prairie : l'histoire du D'Arville. » puis rebuild.

### F2 (mineur)
- **F2-1 · `src/pages/menu.astro:34-35` + `src/styles/base.css:199-200`** : dans l'encart « Les menus », « 28 € » se coupe en « 28 » puis « € » à la ligne (flex `space-between` sans `nowrap`, espace ordinaire entre le nombre et « € »). Preuve : `le-darville-item/d-03-scroll.png` (bureau) et `m-06`/`m-05` (mobile, ligne « Menu enfant : entrée, plat et dessert »). Correction : `white-space: nowrap; flex-shrink: 0` sur `.menu__options strong`, et U+00A0 avant « € » dans le gabarit.
- **F2-2 · `src/pages/reservation.astro:7`** : l'eyebrow « Jeudi soir, du vendredi au dimanche midi » est ambigu (laisse croire qu'il n'y a que le midi du vendredi au dimanche) alors que vendredi et samedi ont deux services. Preuve : `cible/planche-reservation.png` (tuile bureau 1) contre le tableau juste dessous. Correction : « Jeudi, vendredi et samedi soir ; vendredi, samedi et dimanche midi ».
- **F2-3 · navigation** : « La carte » mène à `/menu/` et « Menus » à `/carte/` (adresses inversées par rapport aux libellés). Aucun lien mort, mais confusion pour qui lit l'URL, et le CTA « La carte et les menus » de l'accueil pointe `/carte/` (les menus), pas la carte. Correction : permuter les adresses ou renommer ; au minimum faire pointer le CTA de l'accueil vers la page qui porte les deux (`/menu/` contient l'encart des menus).

### F3 (finition)
- **F3-1 · `src/pages/index.astro:30`** : le lien du hero « Découvrir la maison ↓ » ancre `#prix` (section du menu à 73 €), pas la maison. Libellé à changer en « Découvrir la carte » ou ancre vers « La maison » (section 5 hectares).
- **F3-2 · réservation** : le bouton « Réserver sur Zenchef » ouvre `https://www.ledarville.be/reservation/` (page du site actuel, qui contient le widget), pas Zenchef lui-même ; libellé honnête : « Réserver en ligne ». Même constat pour `acceptsReservations` du JSON-LD (acceptable).
- **F3-3 · JSON-LD `openingHoursSpecification`** : les heures 12:00-14:00 / 19:00-21:00 sont illustratives (`donnees.json` > horaires : « heures exactes : inconnu ») ; elles sont signalées sur la page réservation mais pas dans les données structurées. Soit les retirer du JSON-LD, soit assumer (maquette noindex).
- **F3-4 · poids** : `photos/hero-facade.webp` 494 Ko et `photos/chap-terrasse-1200.webp` 367 Ko (> 300 Ko). LCP reste bon (1336 ms mobile) ; passer sous 300 Ko si possible.
- **F3-5 · curseur** : l'anneau du curseur personnalisé reste figé à (0,0) en haut à gauche avant tout mouvement de souris (visible en haut à gauche de `cible/d-404-reelle.png`, `home/d-01-hero.png`). Masquer tant que `pointermove` n'a pas eu lieu.
- **F3-6 · histoire** : le filigrane « 20 » passe derrière le titre « La maison » en mobile (`cible/planche-histoire.png`, tuile mobile 1), lisible mais bruité ; le portrait du couple (selfie 827 px, qualité 2 au `index.json`) est cadré serré et agrandi ; acceptable en N&B, à garder sous surveillance.
- **F3-7 · accueil** : « Restaurant sélectionné » (carte Guide MICHELIN) affirme plus que `donnees.json` (« Plate 2024 à 2026 : à confirmer, source secondaire ») ; la fiche existe, le terme reste prudent mais non prouvé.

### Faux positifs écartés (ne pas corriger)
- Audit « pas de `robots.txt` / sitemap » : `dist/le-darville/portfolio/robots.txt`, `sitemap-index.xml`, `sitemap-0.xml` existent (HTTP 200 sur serveur local).
- Violation axe `color-contrast` de la « 404 » du QA : c'est la 404 racine générique de `serve.mjs` (index KYW, vue sur `404/planche.png`), pas celle du site. La vraie `404.html` (capturée : `cible/d-404-reelle.png`) est dessinée (« Rideau », deux boutons, pied de page KYW), 200 sur serveur local.
- « Lien d'évitement en premier : non » : `keyboard.stops[0]` = « Aller au contenu ». Compteurs affichés à 0 ou 80 sur certaines captures : animation de comptage en cours, la valeur finale (73, 5, 200, 20) est dans le HTML et visible à l'arrêt (`cible/m-chiffre73.png`).
- 404 raw « sans h1 », tap target « la page d'accueil » (128 × 20) : même page générique, hors périmètre du site.
- `noindex, nofollow` présent sur les 7 pages : conforme au prompt de production.

## Contrôles passés (pour PUBLIABLE après correction de F1-1)
- Build OK (QA-revue1.md : exit 0, 7 pages) ; dist (08:26:50) postérieur à `src/` (aucun fichier source plus récent) ; captures postérieures au dist, donc réutilisées.
- 0 erreur console, 0 requête en échec sur accueil, carte, 404 (report.json) et sur histoire, Barabas, réservation (script ciblé, 390 et 1440).
- 0 débordement horizontal : accueil, carte, menus, histoire, Barabas, réservation à 390 et 1440 (`scrollWidth = innerWidth`).
- Liens internes : 6 pages et `404.html`, `robots.txt`, `sitemap-index.xml`, `og.jpg`, `favicon.svg` en 200 ; tous les liens `href` internes portent le préfixe `/le-darville/portfolio/` ; ancres `#main` et `#prix` présentes (1 `id="prix"`). Liens externes (Zenchef via ledarville.be, Facebook, Michelin, L'Avenir) conformes à `donnees.json` > reseaux, presse ; non testés en ligne (bac à sable).
- Faits vérifiés contre `donnees.json` : adresse, téléphone `+32 81 46 23 65`, `info@ledarville.be`, tous les plats et prix (entrées 30 €, plats 40/40/40/55/70 €, fromages 22 €), menus 73/90/45/28 €, accords 40 et 50 €, petit déjeuner 18 €, fermetures 2027, horaires fermés lundi à mercredi, Villa Barabas à 200 m, 5 hectares, « a 20 ans » (affiche février 2025). Aucune invention : avis Google, Instagram, couverts, année d'ouverture absents ; Julien Bouillé marqué « rôle illustratif » ; heures de service marquées « illustratives ». Pas de tutoiement, pas de tiret cadratin (0 occurrence dans les 6 pages), `lang="fr"`, un seul `h1`.
- Mention « Maquette KYW, certaines données sont illustratives. », logo `kyw-signature` (un seul) et `noindex` présents sur les 7 pages ; `<title>`, description, canonical et OG uniques par page.
- AI slop : pas de dégradé violet, pas de glassmorphism, pas de trois cartes égales ; eyebrow au-dessus de chaque titre de page (motif répété mais cohérent avec le système) ; chiffres décoratifs ici porteurs de sens (prix, hectares, mètres, années).

## Ce qui est bien (à ne pas casser à la révision)
1. Le hero plein écran sur la façade en vigne vierge avec un seul CTA plein et un lien discret (`home/d-01-hero.png`), et la composition mobile pensée (chiffre au-dessus de la photo, `cible/m-chiffre73.png`).
2. La carte : lignes pointillées, prix en display, encart « Les menus » collant, 12 plats sans une invention (`le-darville-item/d-03-scroll.png`).
3. Les onglets de la Villa Barabas, texte lisible sur la photo claire de la salle grâce au voile latéral (`home/d-05-scroll.png`), et la 404 « Rideau » qui garde la signature.

## Notes de méthode
- Captures ciblées ajoutées dans `.shots-le-darville-portfolio-revue1/cible/` (histoire, Barabas, réservation, 404 réelle, chiffre 73 en mobile) ; serveur local port 4511 arrêté par `kill` du PID noté.
- Non vérifié : contraste des 20 éléments « à vérifier » d'axe sur l'accueil (texte sur photo et dégradés) ; lecture visuelle seulement, aucun texte illisible repéré.
