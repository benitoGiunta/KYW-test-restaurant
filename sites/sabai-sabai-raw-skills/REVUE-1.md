# Revue raw-skills · Thaï Café Forest (sabai-sabai) · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 6 · F2 : 7 · F3 : 5)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la carte est une pile de paniers vapeur en bambou dont on soulève les couvercles, étage par étage.

## Scores /10
- Design : 7. Ardoise, bambou et hublots ronds mettent bien en valeur les photos de l'enseigne ; les cartes de l'accueil réduisent ces photos à 160 px.
- Usabilité : 6. Carte de 278 entrées repliée et cherchable ; sur mobile, 187 px restent collés en haut de la carte et les libellés métaphoriques freinent.
- Créativité : 7. Le panier vapeur est un concept propre à ce restaurant, tenu du hero à la 404.
- Contenu : 5. Prix et plats fidèles, mais une affirmation fausse, un plan fabriqué, du jargon (« 278 lignes ») et des redites.
- Technique : 8. Build OK, 0 erreur console, liens internes en 200, CLS 0, LCP mobile < 1 s, pas de débordement ; une violation axe sérieuse.

## Findings

### F1 majeurs
1. **T-faux** : « Les quatre currys de la maison, à partager » (`src/data.js:67`). La catégorie Currys en compte cinq (Panang, Kang Karee, Kio Wan, Masaman, Chu Chi à 20,90 €), plus les deux « Découverte ». Correction : « Quatre currys réunis, à partager ».
2. **T-invente** : le plan de la page Infos est dessiné à la main, avec deux rues transversales et un tracé qui n'existent dans aucune source (`src/pages/infos.astro:23-35`, capture infos à 1440 px). Seul l'`aria-label` dit « Plan stylisé ». Correction : vrai extrait OpenStreetMap crédité (GPS 50.8143623, 4.3218132), ou supprimer le dessin et garder adresse et liens d'itinéraire.
3. **La métaphore remplace les mots utiles** : « Quatre paniers à ouvrir d'abord », « Étage 1 à 4 » (`index.astro:31,39`) ; « Avant d'ouvrir les paniers », « Chercher sous les couvercles », « Soulever tous les couvercles », « 25 paniers. Ouvrez celui qui vous tente » (`carte.astro:16,23`) ; « 12 plats sous les couvercles soulevés » (`scripts/motion.js:49,80`) ; « Trois paniers empilés » (`maison.astro:23`) ; « Trouver le panier » (`infos.astro:38`). Correction : libellés directs (« Nos plats phares », « Rechercher un plat », « Tout ouvrir », « 12 plats trouvés », « Nous trouver »). L'image du panier reste dans le graphisme, au plus dans un titre.
4. **Jargon de base de données** : « 278 lignes » en géant, dans le chapeau et la meta description de la carte (`carte.astro:9,15,16`), et dans le bloc « La maison en quatre chiffres » de l'accueil (`index.astro:50-55` : 22,00 €, 8, 278, 7/7), qui répète horaires, lunch et dim sum. Correction : supprimer le bloc (ou garder le seul lunch) ; écrire « Toute la carte, boissons comprises ».
5. **En-tête mobile trop haut** : à 390 × 844, l'en-tête collant mesure 112 px (logo puis navigation sur deux rangs) ; sur la carte, l'index ajoute 75 px, soit 187 px (22 % de l'écran) masqués en permanence. Correction : en-tête d'un rang (navigation en menu, ou rang de navigation qui se replie au défilement).
6. **axe sérieux `scrollable-region-focusable`** : le carrousel `.selection__grille` de la carte à 390 px (`carte.astro:32`) n'est pas atteignable au clavier ; la deuxième carte est coupée (« QUA… »). Correction : `tabindex="0"` avec rôle et nom accessible, ou grille verticale.

### F2 mineurs
7. **Horaire abîmé** : la carte affiche « Thaipero (15 : 00 - 18 : 30) ». La regex `:\s*` de `src/data.js:8` espace aussi les heures. Correction : exclure les deux-points entre chiffres et afficher « de 15 h à 18 h 30 ».
8. **Redites dans les quatre cartes de l'accueil** (`data.js:64-69`) : la note répète la description (« préféré des Belges » deux fois, « Yves Mattagne » deux fois, « dim sum du chef Wong » deux fois). Correction : une seule des deux lignes.
9. **Langues** : « On vous accueille en français, en néerlandais ou en anglais » (`infos.astro:55`, repris `maison.astro:40`). Le dossier relève FR, NL, EN à côté des services de thai.cafe, sans rien dire du personnel de Forest (vraisemblablement les langues du site). Correction : retirer.
10. **Téléphone** : 02 888 80 80 est le numéro central de la chaîne (dossier, « à confirmer » pour Forest), présenté en grand comme celui du restaurant (`infos.astro:59-60`). Correction : préciser « numéro central de l'enseigne ».
11. **Français** : « Tarifs servis à table » (`carte.astro:13`), « sans jour de fermeture à la semaine » (`infos.astro:49`), « Le plat que la carte dit préféré des Belges » (`data.js:65`), « Ce que la maison sert en premier » (accueil). Correction : « Prix sur place », « sans jour de fermeture hebdomadaire », citation directe de la carte, « Les plats à goûter d'abord ».
12. **Page Infos redondante et chiffres géants décoratifs** : horaires écrits trois fois (hero, services, pied), adresse trois fois ; « 59 », « 2003 » et « 278 » en contour géant répètent le titre ou le paragraphe voisin. Correction : retirer les géants et une occurrence sur deux.
13. **Page La maison peu ancrée à Forest** : le h1 parle de la naissance de l'enseigne à Ixelles (2003, « à confirmer » au dossier), l'empilement décrit le groupe, la société mère et ses boîtes. Seules l'adresse et les services concernent Forest. Correction : ouvrir sur la table de Forest et ses plats, ramener le groupe en fin de page.

### F3 finitions
14. Photos approchantes : « Curry Découverte » (quatre currys) illustré par le seul Panang ; « Assortiment Dim Sum Wong » par la photo « Assortiment Dim Sum » (`data.js:66-67`). Correction : adapter l'`alt` ou la légende.
15. Recherche sans résultat à 390 px : « » ou « veggie » se coupe en début de ligne (`motion.js:80`). Ajouter des espaces insécables dans les guillemets.
16. axe `landmark-no-duplicate-contentinfo` sur les 5 pages : `.pied` et le pied KYW sont deux `contentinfo`. Passer `.pied` en `div`.
17. Accueil à 1440 × 900 : le hero descend à 952 px (hublot et réglette coupés) et « FOREST » reste seul sur la deuxième ligne du h1.
18. Descriptions de plats reprises en minuscule initiale (« nouilles sautées… », « tous nos dim sum… ») sous des notes en phrase. Mettre la capitale dans `propre()`.

## Ce qui est bien (à ne pas casser)
- Données : 278 entrées et prix tirés directement de `donnees.json`, avis et témoignages absents plutôt qu'inventés ; mention, logo KYW, `noindex`, JSON-LD adresse et horaires présents.
- Carte : familles repliables, index collant qui suit la lecture, recherche avec compteur et message vide utile.
- Robustesse : 0 erreur console, 0 débordement (390 et 1440 px), 0 texte caché en `reduced-motion`, CLS 0, lien d'évitement au premier Tab.

## Méthode et limites
- QA-revue1.md et ses deux planches (accueil, carte), puis captures ciblées de Maison, Infos et 404, axe sur 5 pages × 2 largeurs, hero à 360, 390, 768 et 1440 px, recherche, index et clavier.
- Liens externes (réservation, réseaux, presse) confrontés au dossier quand il les donne, non interrogés.
- Deux points du QA écartés : le sitemap existe (`dist/…/sitemap-index.xml`) et le premier arrêt clavier est bien « Aller au contenu ».
