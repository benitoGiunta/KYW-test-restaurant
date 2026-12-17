# Revue portfolio · Le Myconos · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une taverne grecque d'été, bleu des nappes et jaune soleil, pictogrammes au trait (parasol, brochette, verre) et photos en polaroïds à attraper, sur un fond de carte complète et sobre.

Scores /10
- Design 8 : palette tirée du client (nappes bleues), typographie serif + sans cohérente, hero à soleil jaune cerclé (`home/d-01-hero.png`) ; la scène de polaroïds masque son propre titre (F1-2).
- Usabilité 7 : carte lisible à 1440 et 390 (`le-myconos-item/d-02-scroll.png`, `m-02-scroll.png`), barre de nav mobile à 4/5 liens sans défilement ; le statut d'ouverture est faux les jours de fermeture annoncés (F1-1).
- Créativité 8,5 : polaroïds déplaçables, bandeau d'état, pictos propres au lieu ; pas de gabarit générique.
- Contenu 7 : 80 plats et prix identiques à `donnees.json` (0 écart), aucune invention de fait ; une meta de réservation absurde (F1-3), « de Le Myconos » (F2-1), répétitions.
- Technique 7,5 : 0 erreur console, 0 requête en échec, 0 débordement (6 pages x 1440/390), 0 `color-contrast`, `lang=fr`, un `h1`, JSON-LD `Restaurant` avec adresse et 11 plages d'horaires ; LCP mobile 3,8 s (F2-2).

Périmètre et fraîcheur : `dist/` (16:14) postérieur à `src/` (aucun fichier plus récent), captures de QA-revue1 (16:19) postérieures au `dist/`, donc réutilisées. Build non relancé (QA-build : OK). Le QA ne couvre que accueil, carte et 404 brute ; histoire, terrasse, réservation et `404.html` réelle ont été mesurées par script maison (axe-core de `node_modules`, console, requêtes, débordement, balises ; 6 pages x 1440 et 390 px, pages défilées par 300 px) et leur texte relu dans le `dist/`. Aucune capture visuelle de ces trois pages ni de la vraie 404 : la lecture visuelle reste à faire en passe 2.
Faux positif du QA : la violation `color-contrast` « 404 » (`.kyw-footer__note`) vient de la réponse brute de `serve.mjs`. La vraie `/404.html` (h1, lang, noindex, kyw-footer) a 0 `color-contrast` à 1440 et 390 px. Les WARN « pas de robots.txt ni sitemap » sont faux (`robots.txt`, `sitemap-index.xml` présents dans `dist/`).

## Findings

**F0 : aucun.** Build OK (QA-build), mention « Maquette KYW, certaines données sont illustratives » + logo KYW (1 `img[src*=kyw-signature]`) + `noindex, nofollow` présents sur les 6 pages ; 0 invention non marquée (slogan du hero marqué « exemple », avis sans note ni pseudonyme, e-mail jamais affiché).

**F1-1 · Statut d'ouverture faux les jours de fermeture annoncés** (`src/motion/setup.ts:47` et alentours ; `src/data/site.ts:67`). Le bandeau « Horaires du jour » ignore `site.annonce` (fermé les 23, 24, 25, 30, 31/12 et le 1er/01/2027, texte affiché juste dessous). Mesuré sous `page.clock.install` (Europe/Brussels) :
- 24/12 13:00 : « Fermé en ce moment, ouverture à 18:00 » (fermé toute la journée) ;
- 23/12 19:00 et 30/12 19:00 (mercredis) : « prochain service demain à 18:00 » alors que le 24 et le 31 sont fermés ;
- 01/01/2027 19:00 : « Ouvert, arrivée jusqu'à 22:30 » (fermé).
Correction : porter les dates de fermeture en données (liste ISO) et les exclure du calcul de l'état et du « prochain service » ; à défaut, masquer l'état dynamique pendant la période annoncée.

**F1-2 · Les polaroïds recouvrent le titre « La table du Myconos » et sa consigne** (`src/pages/index.astro:65-66`, scène de tirages). À 1440x900 et 1280x720, 4 cartes sur 17 chevauchent le `h2` à chaque position de défilement de la section (mesure d'intersection > 10 % de l'aire du titre) : on lit « tab… u M… ono », et « Attrapez une photo, posez-la où vous voulez » est coupée (`home/d-03-scroll.png`, capture ciblée 1440 prise après 800 ms de repos). La consigne d'usage est donc illisible à l'arrivée. À 390 px : 0 chevauchement. Correction : exclure la bande du titre des positions initiales (x, y des tirages) ou passer titre et consigne au-dessus des cartes avec un fond/une marge réservée.

**F1-3 · Meta description de /reservation/ fausse et incohérente** (`src/pages/reservation.astro:6`). Texte rendu : « Réserver une table chez Le Myconos à Namur : en ligne via téléphone, pendant les heures d'ouverture ou par téléphone au +32 81 23 19 18. » (idem `og:description`). Le dossier : réservation par téléphone uniquement, aucun module en ligne ; la page le dit elle-même. Correction : « Réserver une table chez le Myconos à Namur : par téléphone au +32 81 23 19 18, pendant les heures d'ouverture. »

**F2-1 · « de Le Myconos » dans 8 méta** (`carte.astro:12`, `histoire.astro:14`, `reservation.astro:6`, `terrasse.astro:13`, description + OG chacune) : « La carte et les formules de Le Myconos », « L'histoire de Le Myconos », « la terrasse piétonne de Le Myconos ». Correction : « du Myconos » (ou « du restaurant Le Myconos »).

**F2-2 · LCP mobile 3,8 s** (QA : 3680 ms ; mes deux passes CDP CPU x4 + 4G : 3780 et 3820 ms, CLS 0,006 et 0,007). Élément LCP : `photos/salle-entree.webp` (60 Ko), entrevue au bas du premier écran mobile (`home/m-01-hero.png`) ; le slogan est peint à 1,2 s. Cible 2,5 s. Correction : retirer cette image du premier écran mobile (ou la charger en `fetchpriority=high` et éviter le reveal retardé), le LCP restant alors le slogan.

**F2-3 · « Ouvert, arrivée jusqu'à 22:00 » : règle inventée** (`src/motion/setup.ts:47`). Le dossier donne des heures d'ouverture, pas une heure limite d'arrivée ; « arrivée jusqu'à » suppose un dernier accueil à la fermeture. Correction : « Ouvert jusqu'à 22:00 ».

**F2-4 · Annonce de fermeture en dur, sans date de fin** (`src/data/site.ts:67`, rendue sur accueil, réservation, pied de page). Après le 1er janvier 2027 elle devient fausse (déjà signalée au RAPPORT). Correction : n'afficher que si la date du jour <= 01/01/2027, ou la porter en `placeholder` daté.

**F3-1 · Axe moderate sur les 12 cas** : `landmark-no-duplicate-contentinfo` (`.footer` du site + `kyw-footer`) et `region` (`.marquee`). Correction : pied du site en `<div>`/`<section>` ou `aria-label` distinct ; marquee dans un landmark ou `aria-hidden` (décoratif).

**F3-2 · Apostrophes droites** dans les textes propres du site (6 occurrences hors carte, dont « Toute l'histoire », « Par téléphone, pendant les heures d'ouverture », 404 : « n'existe pas », meta 404) alors que le reste emploie U+2019. Correction : unifier en `’` (la carte, venue du client, peut rester).

**F3-3 · Répétitions** : les deux paragraphes d'histoire sont recopiés mot pour mot de l'accueil vers `/histoire/` ; « gigot d'agneau flambé au cognac grec » revient 4 fois ; les cartes de menus de groupe répètent le prix (« Menu groupes 40 € » puis « 40 € par personne ») ; l'audit signale les horaires répétés jusqu'à 6 fois sur `/reservation/`. Correction : reformuler l'accueil, un seul affichage du prix par menu.

**F3-4 · Réflexes de gabarit** : eyebrows au-dessus des titres (« Ils en parlent / Extraits d'avis de clients, sans date », « Horaires / Quand venir ») ; trois cartes d'avis jaunes égales, inclinées de façon similaire (`home/d-05-scroll.png`). Acceptable ici, à varier si la révision touche à la section.

## Ce qui est bien (à ne pas casser)
1. Carte exacte : 80 plats, 80 prix, 0 écart avec `donnees.json`, boissons et vins honnêtement marqués « extraits », menus de groupe à 40 € et 55 € conformes.
2. Direction visuelle propre à ce restaurant : bleu des nappes + jaune, pictos au trait, polaroïds de vraies photos du client (pas d'horodatage 2005 visible, 0 pixel orange dans les 8 webp), hero `home/d-01-hero.png`.
3. Rigueur des données manquantes : avis sans note, e-mail absent, slogan marqué « exemple », réservation téléphone seulement ; JSON-LD complet (adresse, 11 plages d'horaires), 0 console, 0 débordement, 0 contraste, nav mobile à 4 liens visibles.

## Mesures de référence (pour la passe 2)
- Script : 6 pages (accueil, carte, histoire, terrasse, réservation, 404.html) x 1440/390 : scrollWidth = clientWidth partout, 0 erreur console, 0 requête en échec, `h1` = 1, `lang=fr`, 0 `img` sans alt, 0 cible < 24 px.
- Serveur propre sur le port 4733, arrêté en fin de tâche.
- Phase de test : aucune modification dans `agents/`.
