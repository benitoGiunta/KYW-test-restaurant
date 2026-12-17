# Revue portfolio · La Cittadella Pizzeria · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans relecture de DESIGN.md) : une pizzeria de quartier en « guinguette » italienne (crème, vert basilic, corail), pictos au trait flottants, polaroïds de photos à attraper, bandeau d'état « ouvert maintenant » calculé, carte complète (87 lignes) et livraison par zones.

Scores /10 :
- Design 7 : palette et typographie cohérentes, carte lisible, pages histoire/livraison/réservation sobres ; hero toujours sans photo de plat (`home/d-01-hero.png`, `home/m-01-hero.png`) et mur de photos affaibli par les visuels promo (`cit2p-1440-livraison-2.png`).
- Usabilité 8 : 0 débordement (6 pages x 1440 et 390, scrollWidth = fenêtre), 0 cible < 24 px, 12 arrêts de tabulation sans piège (QA), appel et réservation à un geste, formulaire honnête (« sans envoi »).
- Créativité 7 : polaroïds déplaçables, bandeau d'état à l'heure de Namur, zones de livraison de tailles différentes ; formule de titres encore répétée (F3-1 ci-dessous).
- Contenu 8 : 0 note interne, 0 « par téléphone », 0 procédure inventée ; reste une phrase recopiée entre accueil et histoire (F2-1).
- Technique 9 : build OK (QA, exit 0), 0 erreur console, 0 requête en échec, 0 violation axe color-contrast (5 positions de défilement x 6 pages x 2 largeurs), LCP mobile 1,1 s ; seuls restent `region` (moderate) et CLS 0,053.

Méthode : dist (16:35) postérieur à `src/` et `public/` (`find -newer` vide), QA-revue2 et captures (16:42) postérieures au dist : réutilisés (accueil, carte, 404 brute lus par planche). Script maison sur serveur propre (port 4781, arrêté) : axe-core de `node_modules` à 5 positions de défilement, 6 pages dont `404.html` réel x 1440/390, console, requêtes 4xx, débordement, cibles, h1, contentinfo, logo, mention, noindex, JSON-LD, titres ; extraction du texte du dist ; contraste canvas 1x1 sur le corail ; CLS/LCP CDP (CPU x4, 1,6 Mbit/s, 150 ms) en 2 passes ; captures de fenêtre à 5 positions de histoire, livraison, réservation en 1440 et 390 (non couvertes par le QA), lues par planche. Non vérifié : loader, hovers de histoire/livraison/réservation.

## Vérification des corrections annoncées (REVISION-1)
| id | annoncé | constaté |
|---|---|---|
| F1-1 | corrigé | OK : 0 « dossier », 0 « pizzaïolo n'est pas nommé » sur les 6 pages ; histoire dit « Chiffres comptés sur la carte en ligne. » |
| F1-2 | corrigé | OK : `.formule__prix`, `.lead` et titres du bandeau corail = encre `#1f1a17` sur `#f0624f`, 5,39:1 mesuré (seuil 4,5) ; 0 `color-contrast` en violation sur 12 cas ; 17 à 22 « à vérifier » d'axe par page sont des fonds en pseudo-éléments ou en fondu, les nœuds corail mesurés à la main passent |
| F2-1 | corrigé | OK : « Réservation en ligne via GloriaFood. », 0 « par téléphone » ; boutons « Réserver sur GloriaFood » et « Appeler » conservés |
| F2-2 | corrigé | OK : « Code ECO-10 », « 10 % de réduction. » (accueil et livraison), 0 « saisir », 0 « sur votre commande » ; « code promotionnel » reste en légende (neutre) |
| F2-3 | corrigé | OK : « au 2, avenue des Combattants » (livraison) |
| F2-4 | corrigé | PARTIEL : « savoir-faire unique » n'est plus que sur /histoire/ (1 occurrence), mais la phrase « Après dix ans de carrière en Italie, notre pizzaïolo a réalisé son rêve : vous ramener de véritables pizzas italiennes, avenue des Combattants à Namur. » est recopiée mot pour mot sur l'accueil (texte ligne 35) et sur /histoire/ (ligne 27), et l'accueil dit trois fois « dix ans » (titre, paragraphe, bandeau corail) : voir F2-1 |
| F2-5 | corrigé (contentinfo) | OK : 1 seul `footer`/contentinfo par page, `landmark-no-duplicate-contentinfo` absent ; `region` (moderate) subsiste sur `.marquee` et `.footer__cols` (annoncé « non traité ») |
| F2-6 | refusé | maintenu, rétrogradé F3 (voir F3-1) : justifié par la signature du gabarit |
| F2-7 | impossible | contrôlé : les visuels promo (« -10 % », bouton « Commander » dessiné) sont toujours dans le mur de photos, la livraison et l'histoire ; seule vraie photo de plat toujours exploitée en doublon : maintenu F2-2 |
| F2-8 | refusé | maintenu F2-3 ; la photo de plat existe (utilisée plus bas) |

Aucune régression introduite : pied de page unique, mention et logo présents sur 6/6 pages, `noindex, nofollow` 6/6, JSON-LD avec horaires 6/6, `lang="fr"`, 1 h1 par page, titres uniques, 0 débordement, 0 lien interne mort (5 internes + ancre `#main`, 5 externes tous issus du dossier : site, réservation, menu, Facebook, tel).

## Findings

Aucun F0 ni F1 : build OK, 0 fait faux, 0 invention non marquée, 0 lien mort, 0 erreur console, 0 violation axe sérieuse ou critique.

### F2 (mineurs)
- **F2-1 · Répétition entre pages (reste de F2-4 passe 1).** `src/pages/index.astro` (paragraphe de la section « La maison ») et `src/pages/histoire.astro` : même phrase « Après dix ans de carrière en Italie, notre pizzaïolo a réalisé son rêve… » ; « dix ans » dit 3 fois sur l'accueil (« Dix ans d'Italie, un rêve », ce paragraphe, bandeau corail « dix ans de métier en Italie »). Preuve : extraction du texte du dist. Correction : sur l'accueil, une seule mention ; sur /histoire/, reformuler avec un autre fait du dossier (lasagne maison, commande à emporter) ou ne pas répéter le paragraphe de l'accueil ; remplacer « Un pizzaïolo passionné, dix ans de métier… » du bandeau corail par un fait différent.
- **F2-2 · Images : visuels promo servis comme photos (maintenu, F2-7 passe 1).** `lc` planche `cit2p-1440-histoire-2.png`, `cit2p-1440-livraison-2.png`, `cit2p-390-histoire-2.png` : 3 polaroïds sur 4 de « Les pizzas, à emporter » et la photo de la section « Votre boîte, à la porte » sont des boîtes à pizza avec « -10 % » et un bouton « Commander » (curseur main compris) dessinés ; l'étiquette « mise en scène » est honnête mais l'image imite un bouton cliquable et redit le code promo. Correction : retirer les polaroïds à bouton du mur de l'histoire, ne les garder que sur la page livraison avec la légende « visuel promotionnel du site actuel » ; compléter par des cadrages de la seule vraie photo de plat.
- **F2-3 · Design : hero sans plat (maintenu, F2-8 passe 1).** `home/d-01-hero.png`, `home/m-01-hero.png` : titre, sous-titre, deux boutons, pictos ; la première photo de plat arrive à ~1,3 écran. Correction : cadre polaroïd « Pizza viande » dans le hero. Non bloquant.

### F3 (finitions)
- **F3-1 · Formule de titres (ex F2-6, refusé par la révision, rétrogradé).** Eyebrow capitales + mot en italique dans presque chaque `h2` (« La carte en chiffres », « Trois zones », « Votre demande », « Quand venir »). Assumé comme signature du gabarit ; à alléger sur la réservation et l'histoire si une passe est faite.
- **F3-2 · « Buon appetit ! » coupé (inchangé).** `styles/base.css` `.footer__finale` : texte 1694 px dans une boîte de 1440 (818 px dans 390), hauteur 0,52 em en `overflow: clip` et recouvert par la barre KYW : on lit « Ruon appetit » (`cit2p-1440-livraison-3.png`, `cit2p-1440-reservation-3.png`, 390 idem). `aria-hidden`, décoratif. Correction : `font-size` en `vw` pour tenir dans la largeur.
- **F3-3 · CLS mobile accueil 0,053** (2 passes x4 CPU + 4G : 0,053 et 0,053 ; seuil 0,05). Source : `actions + hero__slogan + hero__adresse` (0,046), le bloc d'actions du hero qui bouge à l'écriture du bandeau d'état en JS. Correction : réserver la hauteur du bandeau.
- **F3-4 · Bandeau « Ouvert maintenant » affirmé alors que les horaires sont « à confirmer, sources divergentes »** (réservation). Ajouter « selon nos horaires ».
- **F3-5 · Carte** : casse « Sauce Tomate » (53 occurrences) mêlée à « Sauce tomate » ; « 9 recettes » pour les boissons et « 3 recettes » pour le pain (accueil).
- **F3-6 · `region` (moderate)** sur `.marquee` et `.footer__cols` (6 pages, 2 largeurs) : mettre le bandeau dans un `<header>`/`aria-label`. `aria-prohibited-attr` x1 en « à vérifier ».
- **F3-7** Horaires répétés 5 à 10 fois par page (bandeau doublé + pied de page) : 12 WARN de l'audit, acceptable.

## Ce qui est bien (à ne pas casser)
1. Données exactes et prudentes : carte, zones, minima, code ECO-10 sans procédure déduite, réservation GloriaFood, horaires avec leur divergence signalée.
2. Contraste désormais propre sans changer l'identité (corail éclairci `#f0624f`, 5,39:1) et un seul contentinfo (`kyw-footer`) avec logo et mention sur chaque page.
3. Mobile pensé : barre d'onglets en pastille, zones de livraison de tailles différentes, tableau d'horaires lisible à 390 px, 0 débordement.
