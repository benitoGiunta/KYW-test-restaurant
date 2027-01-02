# Revue raw-skills · Lunch Garden (Jambes) · passe 2

Verdict : **A_CORRIGER** (0 F0, 1 F1, 2 F2, 7 F3)

Lecture en une ligne : la brasserie familiale racontée par « l'assiette cerclée de vert » et la table ronde (photos cerclées, bords courbes, arc de la journée sur la carte).

## Scores /10
- Design : 7,5. Les trois collisions desktop de la passe 1 ont disparu (anneau à 80 px au moins du h1 de 861 à 1920 ; 18 px au moins sous « Six couverts ») ; arc de la carte haché vers 861 px.
- Usabilité : 7,5. Les 4 liens tiennent de 320 à 861 px (cibles ≥ 44 px), en-tête compact 118 puis 60 px ; l'index de la carte marque la mauvaise rubrique à côté de deux colonnes.
- Créativité : 7. L'assiette cerclée reste un vrai parti pris, jusqu'à la 404 « Cette assiette est vide » ; le cadran des Infos reste un décor.
- Contenu : 7. Libellés français, vouvoiement et conditions d'offres conformes ; un plat dont la période est close reste à la carte.
- Technique : 9. 0 erreur console ni réponse ≥ 400 (5 pages, 1440 et 390), 0 lien interne mort, 0 violation axe sérieuse, CLS 0, LCP mobile 1,07 s (accueil), ~646 Ko.

## Méthode et limites
QA-revue2.md et planches (accueil, carte) ; le QA n'a pas capturé maison, infos ni le vrai `404.html` : mesures Playwright et captures ciblées sur les 5 pages (axe, 320 à 1920 px, index, en-tête compact, liens, OG). Liens externes non testés. Faits confrontés à : `donnees.json`, `dossier.md`, payloads de `site-actuel/pages/`.

## Corrections de REVISION-1
Vérifiées et tenues : F1-1 (nav entière à 320/360/390/430/768/861), F1-2, F1-3, F1-4 (« La brasserie » sur une ligne), F2-1 (pastille retirée, 0 arrêt marqué en haut de page), F2-2, F2-3, F2-4, F2-5, F2-6 (4 cartes), F2-7, F2-8, F2-9 (4 images OG relues, Zodiak, aucun contact), F2-10 (plan et GPS retirés), débordement à 320 px.
Incomplète : F1-5 (vol-au-vent de gibier et bloc de fêtes retirés, mais d'autres suggestions datées restent : F1-1 ci-dessous).

## Findings

### F1 (majeur)
- **F1-1 · Suggestion close servie comme actuelle.** `src/data.js:63` « Civet de cerf aux épices d'hiver, Suggestion d'hiver ». Le site client donne `Hertenstoverij` valable du 19/10 au **13/12/2026** (`site-actuel/pages/menu-payload.json`, `validUntil`) ; le texte le range sous « 30/11-13/12 ». Nous sommes le 02/01/2027 : `T-faux`. Dans le même bloc, `src/data.js:58` « Rôti d'Orloff au fromage Maredsous » est valable jusqu'au **03/01/2027**, donc périmé demain. L'erreur vient de `donnees.json` (« Suggestion d'hiver », sans dates). Attendu : retirer les deux lignes.

### F2 (mineur)
- **F2-1 · Index de la carte : mauvaise rubrique marquée.** À 768, 1024 et 1440 px, cliquer « Petit-déjeuner » marque « Tea Time » et cliquer « Salad bar » marque « Classiques belges » (`aria-current` et fond vert) ; correct à 390. Cause : rubriques côte à côte, la dernière entrée de l'IntersectionObserver gagne (`src/scripts/mouvement.js:37-48`). Attendu : la rubrique cliquée reste marquée ; au défilement, marquer la première d'une rangée (ou les deux).
- **F2-2 · Moules montrées mais absentes de la carte.** L'accueil affiche « Moules, en saison » (`src/pages/index.astro:43-44`) puis « Toute la carte » : la page carte ne contient aucune moule. Le dossier les donne (`specialites`, site client valable jusqu'au 30/09/2027). Attendu : ligne « Moules, en saison » dans la carte, sans prix.

### F3 (finition)
- **F3-1** Maison : le guillemet de « Resto GB » se détache à la ligne (1440 et 390) ; U+00A0 dans les guillemets (`maison.astro:34`). Reliquat passe 1.
- **F3-2** Infos : cadran horaire sans repères 0/6/12/18. Reliquat.
- **F3-3** axe `landmark-no-duplicate-contentinfo` (modéré, `.pied`) sur les 5 pages. Reliquat.
- **F3-4** JSON-LD `acceptsReservations: false` alors que les groupes réservent (`Base.astro:32`). Reliquat.
- **F3-5** Accueil 390 : la pastille « On s'y retrouve tous » couvre un enfant. Reliquat.
- **F3-6** Carte à 861 px : débordement horizontal de 2 px (« Menus et deals » de l'arc, libellé `nowrap`, `global.css:150`) et arc réduit à des tronçons derrière les libellés.
- **F3-7** Carte 390 : « Classiques belges » passe sous sa pastille « Aussi à emporter » alors que les autres arrêts tiennent sur une ligne.

F3-4 de la passe 1 (erreur `ViewTransition`) : non reproduite (0 erreur console, navigation cliquée comprise).

## Ce qui est bien (à ne pas casser)
1. Hero recomposé : anneau et titre ne se touchent plus, de 861 à 1920 px ; photo d'abord sur mobile.
2. Carte mobile : en-tête compact et index collant qui suit la lecture, ancres dégagées sous l'index.
3. Offres exactes et complètes (Menu Kids, Soirées Enfant, Menu Malin, Student Deal), renvoi au téléphone pour les jours de fête, mention, logo KYW et noindex sur les 5 pages.
