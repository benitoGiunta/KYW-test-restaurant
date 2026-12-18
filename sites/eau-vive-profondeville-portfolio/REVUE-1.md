# Revue portfolio · L'Eau Vive (Profondeville) · passe 1
Verdict : A_CORRIGER (0 F0, 2 F1, 4 F2, 4 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une salle sombre anthracite et brique, rideau qui se lève entre les pages, très gros chiffres (2 étoiles, 150 €, 17, 35) en serif fin, pour une table étoilée sobre et théâtrale.

Sources de la revue : QA-revue1.md et ses planches (home, menu, 404 brute), captures postérieures au dist (08:44, aucun fichier de `src/` plus récent). Pages non couvertes par le QA (carte/Les menus, histoire, privatisation, reservation, 404.html réelle) mesurées par script maison sur serveur propre (port 4733, PID noté puis tué) : 7 pages x 1440/390/768 px, axe-core complet, console, requêtes, débordement, alt, balises, JSON-LD ; captures de haut de page vues. Texte extrait du `dist/` et confronté ligne à ligne à `donnees.json` et `dossier.md`.

Scores /10
- Design 7,5 : palette anthracite et brique cohérente avec le site client, typographie serif fine soignée, photos fortes (planche home, d-02 à d-06) ; tiré vers le bas par des hauts de page à moitié vides (histoire, carte, privatisation à 1440 px) et un pied de page à colonnes étroites.
- Usabilité 6,5 : navigation claire, CTA Réserver partout, mais la page « Réserver » n'offre aucun moyen de réserver sur le site et son texte décrit la source de données (F1) ; bande de galerie non atteignable au clavier (F1).
- Créativité 7 : signature rideau et chiffres monumentaux tenus de bout en bout (d-90-transition-a/c) ; gabarit velours repris tel quel, peu d'écart propre à ce restaurant.
- Contenu 7 : faits justes (adresse, tél., e-mail, horaires, 15 lignes de carte et 3 menus sans écart de prix, liens externes conformes), aucune invention marquante ; défaut : textes de la page Réserver et de Salon qui parlent du site source, et deux mentions « midi et soir » non prouvées.
- Technique 8,5 : build OK (7 pages), 0 erreur console, 0 requête en échec, 0 débordement de page, LCP mobile 1,1 à 1,3 s, CLS 0, un seul h1 par page, `lang="fr"`, noindex, mention KYW et un seul logo KYW sur chaque page, JSON-LD Restaurant avec adresse, géo et 9 plages d'horaires exactes.

## Findings

**F1-1 · Page Réserver : le texte décrit la source, pas l'offre** (`src/data/site.ts`, page `reservation`, capture top-reservation-1440/390)
Preuve : h1 « Réserver », chapeau « Le site de la maison propose un bouton « Réserver » ; le téléphone et l'e-mail sont aussi proposés. » ; bouton « Réserver depuis le site de la maison » ; page Salon : « Téléphone et e-mail figurent sur le site de la maison. ». Un client de la maison lit une note de méthode, pas une invitation. Aucun outil de réservation n'existe (hypothèse documentée dans ETAT.md : outil inconnu), mais la formulation ne doit pas le dire.
Correction : chapeau du type « Réservez par téléphone au +32 81 41 11 51, par e-mail à resto@eau-vive.be ou depuis le site de la maison. » ; bouton « Réserver en ligne » (cible eau-vive.be, inchangée) ; Salon : « Parlez-nous de votre projet : téléphone ou e-mail. » (sans promesse de procédure non prouvée).

**F1-2 · Bande de galerie défilante non focusable au clavier** (`src/pages/index.astro:95`, `.galerie__bande`)
Preuve : axe `scrollable-region-focusable` serious à 390 et 768 px (absent à 1440) ; à 390 px les figures `galerie__item` dépassent la fenêtre (right > innerWidth), le contenu n'est atteignable qu'au toucher/souris.
Correction : `tabindex="0"`, `role="region"` et `aria-label="Galerie de photos"` sur la bande (ou passage en grille sous 768 px).

**F2-1 · « midi et soir » inventé pour les menus quatre et six services** (`src/data/site.ts:122-123`, rendu sur /carte/ : « 4 services, midi et soir », « 6 services, midi et soir »)
Preuve : `dossier.md` et `donnees.json` donnent seulement « Lunch : uniquement le midi en semaine » ; rien sur les créneaux des autres menus (`grep "midi et soir"` : 0 occurrence dans les données). Chiffres 150/200 €, vins 65/85/120 € et lunch 100 € sont exacts.
Correction : retirer `quand` des deux menus (ne garder le créneau que pour le lunch) ou le marquer `placeholder`.

**F2-2 · Routes inversées par rapport aux libellés** (nav sur toutes les pages)
Preuve : « La carte » pointe vers `/menu/` (titre « La carte ») et « Les menus » vers `/carte/` (titre « Les menus ») ; `<title>`/URL se contredisent pour qui lit l'adresse ou le sitemap.
Correction : renommer les dossiers de pages (`carte.astro` ↔ `menu.astro`) et mettre à jour liens, `sitemap`, JSON-LD ; ou accepter et noter. Pas de lien mort aujourd'hui (7 pages, tous les liens internes 200).

**F2-3 · Pied de page : colonne « Services » trop étroite à 1440 px** (`components/Footer.astro`, captures histoire/carte/privatisation 1440)
Preuve : « du jeudi au lundi, 19:00 à 21:00 » tient sur 4 à 5 lignes (colonne ~50 px), « Fermeture annuelle de fin août à début septembre » sur 6 lignes, alors que la moitié droite du pied est vide.
Correction : colonne Services plus large (`grid-template-columns` avec `minmax(18rem, 1.4fr)`) ou libellé/valeur empilés.

**F2-4 · Axe `landmark-no-duplicate-contentinfo` (moderate) sur les 7 pages** (`components/Footer.astro:9` + `kyw-footer`)
Preuve : deux `<footer>` de premier niveau (leçon récurrente). Le QA ne le voyait pas (axe partiel). Correction : le pied du site en `<div role="presentation">`/`<section aria-label="Coordonnées">` ou équivalent sans contentinfo (garder `kyw-footer` intact).

**F3-1 · Filigrane « 35 » à 1,23:1** (`components/HeroPage.astro:9`, `.chiffre--filigrane`, /histoire/ à 1440, 390 et 768 px)
Preuve : axe `color-contrast` serious sur `.chiffre > span` (#412e2b sur #232323, 281 px) malgré `aria-hidden` ; décoratif, mais fait échouer un contrôle automatisé. À 390 px le « 35 » passe sous l'eyebrow « Anne et Pierre Résimont » (top-histoire-390). Correction : exclure le filigrane de l'arbre d'accessibilité (`inert` ou rendu en `::before`) et le descendre sous le titre à 390 px.

**F3-2 · Page 404 sans chiffre ni rideau mais conforme** — 404.html réelle OK (h1, lang, title, mention, logo, axe : seul le doublon contentinfo). La « 404 » de la planche QA est la réponse brute de `serve.mjs` : ne pas la noter. (aucune action)

**F3-3 · Apostrophes mêlées** (`’` et `'` dans un même paragraphe : « L'Eau Vive occupe… » puis « table d’hôtes », « l’âme ») sur home, /histoire/, /privatisation/. Normaliser en `’`.

**F3-4 · Détails de texte**
- Compteur « 100€ / 150€ / 200€ » (/carte/) sans espace alors que le texte dit « 100 € » : espace insécable.
- /reservation/ liste les jours à partir de jeudi (ordre des services) : OK mais surprenant ; commencer par lundi ou regrouper « jeudi au lundi ».
- « Le goût, le goût et encore le goût » (citation de L'Avenir) présenté en ligne de maison sans guillemets ni attribution : mettre des guillemets « » et la source.
- Mention « À confirmer » conservée sur le Black Angus (« Osciètre impérial »), c'est voulu et honnête : à lever si le client confirme.

## Contrôles passés (aucun finding)
Faits : nom, adresse, tél. +32 81 41 11 51, e-mail, horaires (midi : jeudi, vendredi, dimanche, lundi ; soir : jeudi à lundi ; fermé mardi et mercredi ; fermeture fin août à début septembre), 14 plats et prix, menus et prix des vins, salon 12 personnes, table d'hôtes 8, Medissey, Le Cube, Le Comptoir (Erpent), Anouck, Michelin 2025, XVIIe siècle, 35 ans, citation L'Avenir : tous présents dans `donnees.json`/`dossier.md`. Facebook, Instagram, Michelin, L'Avenir, bons cadeaux : URL identiques au dossier. Aucune trace de Gault&Millau, TripAdvisor, avis Google ni donnée non sourcée. `meta robots noindex, nofollow` (conforme au prompt de variante), `robots.txt` et sitemap présents (les WARN du QA sont des faux positifs), titres et descriptions uniques (58 à 139 caractères), OG image, canonical, favicon. Pas de tiret cadratin ni de filler repéré, vouvoiement respecté. Les 7 WARN de répétition de l'audit sont les horaires du pied de page, normaux.

## Ce qui est bien (à ne pas casser)
1. Le rideau (loader, transition, pans) et les chiffres monumentaux brique : signature lisible, stable en reduced motion (0 texte caché) et sans CLS.
2. La carte : 14 lignes et 3 menus exacts, hiérarchie claire, mention « à confirmer » honnête sur la seule ligne douteuse.
3. La rigueur technique : un h1, JSON-LD complet, LCP mobile ~1,2 s, 0 débordement sur 7 pages x 3 largeurs, mention KYW et logo uniques.

Limites : performance et clavier repris du QA (home et menu seulement) ; pas de mesure CDP x4 propre ; la galerie mobile et le menu burger n'ont pas été rejoués par moi.
