# Revue portfolio · Les Terrasses du Prince · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une « ardoise » de brasserie, nuit bleue et crème, où la carte complète (64 lignes) est l'accueil, avec un hero typographique sans photo, une page Salle en mosaïque florale et une barre fixe Réserver / Appeler / Fêtes.

Scores /10 :
- Design 7 : parti pris net et cohérent (ardoise, grands chiffres de formules, mots géants SALLE CAVE CUISINE), mais hero sans image et mosaïque de la salle trouée (planches home d-01, salle d-03/d-04).
- Usabilité 6 : barre basse et statut d'ouverture efficaces ; sur mobile l'en-tête n'offre que « La carte » (F2-3), formulaire de réservation qui jette les champs saisis (F2-5).
- Créativité 7 : onglets Lunch / Carte, spécialité écrite à la volée, aperçu photo des lignes ; assez peu de photographies mobilisées sur l'accueil.
- Contenu 8 : carte confrontée à `donnees.json` par script (64 plats, 0 écart nom, prix ni description) ; horaires, téléphone, adresse, Tablebooker, réseaux conformes ; seuls défauts, des notes de suivi visibles et une photo mal associée.
- Technique 8 : build OK, 7 pages, 0 erreur console, 0 requête en échec, 0 débordement (390 et 1440), 0 lien mort sur 201 liens du dist, JSON-LD adresse et horaires, noindex, mention et logo KYW sur 7 pages ; LCP mobile accueil 1,05 s (QA), CLS 0.

Méthode : QA-revue1 (accueil, carte, 404 brute) relu ; dist (23:00) antérieur aux captures du QA (23:05) et à `src/` inchangé depuis, donc réutilisé. Script maison sur 7 pages (dont `404.html` réel) × 1440 et 390 px : défilement par 0,8 écran, axe-core complet après repos, console, requêtes, débordement, balises, JSON-LD, texte (planches `scratchpad/rel1/sheet-*.png`). Prix et descriptions confrontés par script ; liens vérifiés sur fichiers.

## Findings

### F1 (majeur)
- **F1-1 · T-faux · photo d'un autre plat.** `src/data/site.ts:75` : `apercu: p.nom.startsWith('Rigatoni') ? '/photos/apercu-pates.webp'`. Les « Rigatoni jambon-fromage » (menu enfants, 15 €) reçoivent la vignette des pâtes burrata (planche home m, 5e vue de la 2e rangée ; aperçu de survol au bureau). Correction : comparer `p.nom === 'Rigatoni all\'arrabbiata'` (égalité stricte). Le lien photo-plat « Cocktail Maison » / `apercu-cocktail.webp` n'est pas prouvé non plus (sujet de la photo : « cocktail orangé et nachos ») : soit le marquer illustratif, soit retirer la vignette.
- **F1-2 · Contraste serious (axe `color-contrast`).** `.formule__desc` (plat « Quatre services » et « Assortiment de zakouskis », page Formules) : gris clair sur crème, violation serious à 1440 et 390 px (formules-d et formules-m, texte pâle sous « 69 € » et « 10 € / pers. »). Correction : texte en `--ink` à 75 % minimum pour atteindre 4,5:1.

### F2 (mineur)
- **F2-1 · Notes de suivi visibles dans le texte client.** « (millésime à confirmer) » (Formules et accueil, `site.ts` `fetes.retrait`), « (2022, à confirmer) », « rôle illustratif » et « Cette équipe est à confirmer pour aujourd'hui » (Histoire). Le dossier pose ces mentions pour l'agence, pas pour le visiteur : retirer du texte rendu (garder `placeholder: true` côté données et la mention Maquette du pied de page).
- **F2-2 · Titres de plats écrasés sur mobile.** À 390 px, « Fondu au parmesan « maison » » et « Croquette de crevettes « maison » » tiennent sur 3 à 4 lignes de 9 à 14 caractères, à cause du prix « 1 pièce 11 € · 2 pièces 17 € » sur une ligne (planche home m, 2e et 3e vues). Correction : passer ce prix sur deux lignes ou sous le nom.
- **F2-3 · Navigation mobile pauvre.** `Header.astro` : à 390 px l'en-tête n'affiche que « La carte » (Formules, La salle, La maison, Réserver masqués) ; la barre basse n'offre que Réserver, Appeler, Fêtes. La salle et la maison ne s'atteignent que par le défilement de l'accueil ou le pied de page. Correction : bouton Menu (dialog) ou deuxième rangée de liens.
- **F2-4 · Mosaïque de la page Salle trouée.** À 1440 px, la rangée basse laisse une zone vide de deux colonnes à droite de la photo du serveur (salle d-04). Correction : redistribuer les 10 vignettes ou étendre la dernière à la largeur restante. Le haut du hero de la page ne montre qu'un plafond lumineux (salle d-00) : recadrer sur la salle.
- **F2-5 · Formulaire de réservation.** `reservation.astro:20-31` : nom, date, service, couverts, message saisis puis envoyés en GET à l'URL d'embed Tablebooker, qui les ignore ; le visiteur ressaisit tout. La page l'annonce (« formulaire de démonstration sans envoi »), donc pas de faux merci, mais le gain d'usage est nul. Correction : retirer le formulaire et garder deux boutons (Tablebooker, appel), ou le marquer inactif.
- **F2-6 · Axe moderate récurrents.** `landmark-no-duplicate-contentinfo` (`.footer` du site + `kyw-footer`) et `region` (`.etat`, barre d'état hors landmark) sur les 7 pages ; `heading-order` sur l'accueil (`#cat-pour-d-buter-soir`, h3 sans h2 précédent ; sauter de H1 à H3 dans la carte). Corrections : `<footer>` du site en `<div>` avec `role` neutre ou `aria-label` distinct ; `.etat` dans `<header>` ou `role="region"` nommé ; h2 de service avant les h3 de catégories.
- **F2-7 · Contrastes « à vérifier » et `aria-prohibited-attr`** (axe, incomplets) : 5 à 6 sur l'accueil (badges MAISON / LOCAL, sous-titres des onglets), 4 `aria-prohibited-attr` sur l'accueil et la carte. À mesurer nœud par nœud à la révision.

### F3 (finition)
- **F3-1 · Typographie.** Apostrophes droites (`'`) dans la carte (« salade d'herbes », « crème d'Isigny », « l'ancienne »), la 404 (4), Formules (1) et Histoire (2) alors que le reste du site emploie `’` ; espaces avant « : » ordinaires (« Entrées : », « Plats : », « Dommage… ! », sauces : poivre) et « +4 € » / « +5 € » avec espace simple : insécables (U+00A0) attendus pour éviter les deux-points orphelins.
- **F3-2 · « 10 € / pers. »** passe sur deux lignes en grand chiffre à 1440 (« 10 € / » puis « pers. »), cassure disgracieuse (formules d-01).
- **F3-3 · Doublons.** Titre de catégorie « BOISSONS (EXTRAITS) » suivi de la note « extraits » ; réservation : « En ligne via Tablebooker, ou par téléphone. Réservation en ligne ou par téléphone. » ; QA : phrase « Midi et soir, sauf le samedi midi » dupliquée sur 6 pages (barre d'état et repli statique, voulu).
- **F3-4 · 404.** `<link rel="canonical">` pointe vers `/404/` ; h1 « Effacé » (cassé en deux nœuds « Eff »/« acé » à l'extraction, rendu correct). Petite cible QA : lien « la page d'accueil » 128 × 20 px (404), contraste du pied de page KYW sur la 404 à 4,36:1 (`.kyw-footer__note`, composant du paquet : ne pas repeindre, à signaler à la session mère).
- **F3-5 · `<img src="">`** (une image vide, `complete` et `naturalWidth` 0) sur l'accueil et la carte : c'est la boîte d'aperçu au survol ; lui donner un `src` transparent ou la créer au survol.
- **F3-6 · Alt de `salle-site.webp`** « … et sa cuisine au fond » : le sujet de la fiche photo ne dit que « Photo de salle du site (2024) » ; alt à neutraliser. Désigner une salle « en enfilade » à fauteuils « verts » reste plausible à l'œil, sans fiche qui le prouve.

## Contrôles passés (pas de finding)
Faits : nom, adresse (Gembloux, pas le siège BCE de Namur), téléphone 081 877 008, horaires des 7 jours (`donnees.json`), Tablebooker 01253920, Facebook et Instagram, 5 menus de fêtes (37 à 69 €) et zakouskis 10 €, avis resto.be (4 extraits mot pour mot, 9,1/10 sur 1 410 avis) conformes. E-mail absent du texte (placeholder non rendu). Pas d'invention de chiffre, de récompense ni de témoignage ; équipe et chefs sourcés (DH, Paris Match) et signalés « à confirmer ». Pas de filler (« passion » n'apparaît que dans « purée de passion »), pas de tutoiement, pas de tiret cadratin. `lang="fr"`, un h1 par page, title et description uniques (118 à 158 car.), OG image, JSON-LD Restaurant avec adresse, géo, 14 plages horaires, favicon, robots.txt et sitemap présents dans `dist/` (les WARN du QA sont des faux positifs connus), lien d'évitement présent. 404 réelle servie avec h1, title, lang.

## Ce qui est bien (ne pas casser à la révision)
1. La carte réelle complète, fidèle au PDF du 26 novembre, lisible et hiérarchisée, avec badges MAISON / LOCAL et onglets Lunch / Carte.
2. Le statut d'ouverture calculé (« Fermé, ouvre demain à 12h00 ») et la barre basse Réserver / Appeler / Fêtes, utiles et sans fausse promesse.
3. La page Formules en grands chiffres sur fond crème, claire et sobre ; le décor floral sombre de la salle mis en valeur par les photos portrait.

Serveur de revue (port 4871) arrêté en fin de tâche. Pas de shoot complet relancé ; captures ciblées non nécessaires.
