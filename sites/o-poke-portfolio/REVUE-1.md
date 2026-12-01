# Revue portfolio · O'Poké · passe 1
Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un site de guinguette japonaise, objets dessinés au trait (bol, baguettes, bouteille, takoyaki) sur aplats crème, rouge et bleu-vert, avec une scène « sur la table » où l'on attrape des cartes de plats et une carte lisible, le tout tourné vers un seul geste : commander sur Takeaway.com.

Fraîcheur des preuves : `dist/` (22:44) postérieur à `src/` (22:23) ; captures du QA (22:45 à 22:51) postérieures au `dist/`, donc réutilisées. Le QA ne couvrait que l'accueil, la carte et une « 404 » qui est la réponse brute de `serve.mjs` (sans h1 ni title) : commander, contact et le vrai `404.html` ont été mesurés ici (5 pages x 1440, 768, 390, 320 px, axe-core de `node_modules` à 4 positions de défilement avec 2,3 s de repos, débordement, console, requêtes, cibles, balises) et capturés (viewport, 1440 et 390 px).

Hypothèses : « 0 écart de prix » jugé sur les 41 lignes de `donnees.json` (noms et prix retrouvés sur la carte du site ; les sauces sont portées par l'en-tête « Onze sauces, 0,80 € pièce », voulu). `og.jpg`, `robots.txt` et `sitemap-index.xml` existent dans `dist/` : le WARN « pas de robots/sitemap » du QA est un faux positif connu.

## Scores /10
- Design 7 : identité nette et cohérente (objets au trait, trois aplats, serif Zodiak) sur `d-01-hero.png`, mais la section Avis est confuse (mot géant « Avis » coupé par la carte jaune, `d-05-scroll.png`) et la scène « Sur la table » laisse de grands vides à 1440 px (`d-03-scroll.png`).
- Usabilité 7,5 : un CTA Commander toujours visible (en-tête, héros, pied), barre d'onglets mobile, 0 cible < 24 px, 0 débordement de page à 1440/768/390/320 ; points retirés : contraste du chapeau rouge et notes internes visibles.
- Créativité 7 : la scène de cartes à attraper et le 404 « Ce bol est vide » sont de vraies idées ; le reste suit le gabarit Guinguette.
- Contenu 6 : faits exacts (0 écart sur adresse, téléphone, horaires, 41 prix, 276 avis, avis « Incroyable » du 7 août 2026), mais phrase de notes de travail adressée au visiteur (F1), procédures déduites (F2) et horaires répétés 4 à 5 fois sur l'accueil.
- Technique 8 : build OK, 0 erreur console, 0 requête en échec, CLS 0,034 / 0,049, LCP mobile 1,1 s, 343 Ko, JSON-LD `Restaurant` avec adresse et horaires, `lang="fr"`, 1 seul h1, noindex, mention et logo KYW sur les 5 pages (mesurés) ; réserves : 1 violation axe sérieuse et 2 modérées sur toutes les pages.

## Findings

Gravité : F0 bloquant (0), F1 majeur (2), F2 mineur (5), F3 finition (4).

### F1-1 · Contraste du chapeau de la section rouge (axe `color-contrast`, serious)
- Où : `.lead` de la section rouge « Un bol, des baguettes, et vous » de l'accueil : « Du mercredi au dimanche, midi et soir. La commande se fait en ligne, sur Takeaway.com. »
- Preuve : axe à 390, 768 et 320 px : texte `#1f1a17` sur fond `#e8392e` = 4,14:1 pour 20 px normal (4,5:1 exigé) ; capture `opoke-rev1-lead390.png` (scratchpad) et `m-05-scroll.png`. À 1440 px la taille passe en « grand texte » : non signalé.
- Correction attendue : éclaircir légèrement le rouge de fond de cette section (par exemple vers `#f04a3e`, à vérifier à ≥ 4,5:1 pour le texte `#1f1a17`) ou passer le chapeau à ≥ 24 px ou en gras 19 px ; recontrôler le bouton « Commander » posé sur le même fond.

### F1-2 · Note de travail visible et procédure déduite dans le texte client
- Où : `src/pages/index.astro:48` : « La composition des bowls n'est pas détaillée dans ce dossier : elle se choisit à la commande, sur Takeaway.com. » suivi de l'étiquette « à confirmer » (capture `d-02-scroll.png`).
- Problème : « ce dossier » parle de notre fichier de recherche, pas du restaurant ; un visiteur lit un message interne. De plus « elle se choisit à la commande » est une procédure déduite (le dossier dit : composition des bowls inconnue, aucune mention de composition sur Takeaway.com). Tout est déjà balisé « à confirmer », mais le marquage ne remplace pas une phrase écrite pour le client.
- Correction attendue : phrase neutre sans « dossier » et sans procédure, par exemple « Le choix des bases, protéines et garnitures se fait au moment de commander. » (à marquer illustratif) ou, mieux, retirer la phrase et garder seulement les trois prix ; une seule étiquette suffit.

### F2-1 · Procédures et libellés déduits sur la page Commander
- Où : `src/pages/commander.astro:24-25, 29`.
- Preuves (`opoke-rev1-commander-d2.png`) : l'étape « Récupérer » affirme un retrait alors que le dossier dit « sur place / à emporter : à confirmer » ; le texte écrit « Mode de retrait ou de livraison : à confirmer. » puis l'étiquette « À CONFIRMER » (doublon) ; le bouton « Appeler le +32 493 99 85 99 » présente le téléphone comme canal de commande, ce que le dossier ne dit pas (le numéro vient de `restaurants.json`, absent du site client, et seule la commande en ligne Takeaway est établie).
- Correction attendue : retitrer l'étape « Venir », ne garder que « Le restaurant se trouve au Marché Saint-Rémy 4, à Namur. » ; supprimer la phrase « à confirmer » redondante ; renommer le bouton « Téléphone » (ou le retirer de ce bloc d'actions et le laisser sur Contact).

### F2-2 · Violations axe sur toutes les pages (20 cas sur 20)
- `landmark-no-duplicate-contentinfo` (moderate) : `.footer` du site + `kyw-footer` deux `<footer>` de premier niveau. Correction : passer le pied du site en `<div>` (avec son contenu dans un `<section aria-label>` si besoin) ou garder un seul `contentinfo`.
- `region` (moderate) sur `.marquee` (bandeau défilant au-dessus du header, hors landmark) ; `aria-prohibited-attr` signalé en « à vérifier » sur `.marquee` (un `aria-label` sur un conteneur sans rôle). Correction : placer le bandeau dans un `<aside aria-label="Horaires du jour">` ou en `role="region"`, et supprimer l'`aria-label` posé sur un `div`.
- Les « 25 contrastes à vérifier » du QA sont tous sur `.marquee` (texte en mouvement, mesure impossible pour axe) : pas de défaut démontré ; vérifier à l'œil que « FERMÉ AUJOURD'HUI » saumon sur noir reste ≥ 4,5:1 (visible sur `d-01-hero.png`, lisible).

### F2-3 · Horaires répétés partout
- Preuve : audit WARN (« 11:30 à 14:15, 17:30 à 21:15 » 5 à 10 fois par page) ; sur l'accueil le même tableau d'horaires apparaît dans « Quand venir » (`d-06`) et dans le pied (`d-07-scroll.png`), plus deux fois dans le bandeau ; sur Contact, la carte « Quand venir » et le pied répètent le même tableau en 400 px d'écart.
- Correction attendue : sur Accueil et Contact, retirer le tableau du pied (garder adresse, téléphone, liens) ou n'afficher dans le pied que « Mer. à dim., midi et soir ».

### F2-4 · Prix et plats répétés trois fois sur l'accueil
- Preuve : les prix du poké bowl, du bento, des gyoza, takoyaki, tempura, brochettes et des sauces figurent dans le texte « Petit ou grand » (`d-02`), dans la scène de cartes « Sur la table » (`d-03`) puis dans « Ce qu'on pose sur la table » (`d-04`), avant de resservir sur la carte.
- Correction attendue : ne garder que la scène (ou que l'extrait de carte) sur l'accueil ; supprimer la liste des tarifs du paragraphe « Petit ou grand ».

### F2-5 · Une seule citation d'avis, présentée comme une section entière
- Preuve : `d-05-scroll.png` : un seul avis d'un mot (« Incroyable », Héloïse) et la note « 276 avis de clients » sont fidèles au dossier, mais le mot géant « Avis » en filigrane est coupé par les deux cartes (on lit « Avi »), la carte jaune cache sa fin, et le nom « Héloïse » est en gris petit corps.
- Correction attendue : retirer le filigrane ou le placer derrière sans chevauchement ; mettre le nom d'auteur en couleur de texte pleine (≥ 4,5:1) ; ne pas ajouter d'autre avis (le second extrait du dossier, « Oubli de boissons », est négatif et daté « jui 2026 » : à ne pas inventer).

### F3-1 · En-tête translucide : le titre passe derrière
- Preuve : `d-02-scroll.png` : « Petit ou grand, à » est lisible à travers la barre du haut (fond crème semi-transparent) ; même effet sur `d-03-scroll.png` (titre vert sous le menu). Correction : fond d'en-tête opaque ou flou plus fort une fois défilé.

### F3-2 · Eyebrows au-dessus des titres
- Preuve : « LE MENU », « ILS EN PARLENT », « HORAIRES », « NOUS TROUVER », « ERREUR 404 » (capture `404html-d1`) au-dessus de chaque titre ; plusieurs doublonnent le titre (« Horaires » puis « Quand venir »). Correction : n'en garder que là où ils apportent un fait.

### F3-3 · Légende de la photo
- Preuve : `d-02-scroll.png` : « Image générique fournie par la plateforme de commande » + « ILLUSTRATIF » est une note de production dans la légende ; la photo est un bandeau 1600 x 360 recadré sur un bol, sans lien avec le restaurant (aucune photo propre au dossier). L'alt est conforme au `sujet` de `photos/index.json`. Correction : légende « Photo illustrative » seule.

### F3-4 · Scène « Sur la table » : grands vides à 1440 px
- Preuve : `d-03-scroll.png` : quatre cartes égales inclinées en haut d'un bloc bleu-vert de 540 px, ~250 px vides sous elles, pastille « ATTRAPEZ-MOI » isolée à droite ; sur mobile (`m-02`) la scène est mieux composée. Correction : réduire la hauteur du bloc à 1440 px ou répartir les cartes sur deux rangs.

## Contrôles sans défaut (preuves)
- Faits : adresse (Marché Saint-Rémy 4, 5000 Namur), téléphone `+32 493 99 85 99` / `tel:+32493998599`, horaires (lundi et mardi fermés, 11:30 à 14:15 et 17:30 à 21:15), « 276 avis » et « 5 étoiles » (site client), prix : 0 écart ; lien Takeaway `https://www.takeaway.com/be/menu/o-poke` retrouvé dans `site-actuel/page.html:9` ; pas de réseaux sociaux, pas d'e-mail, pas de note Google inventés.
- Méta : titres uniques par page, descriptions uniques, OG image `og.jpg`, favicon, `robots` `noindex, nofollow` (conforme au prompt de la variante), JSON-LD `Restaurant` avec adresse et `openingHoursSpecification` sur chaque page, `lang="fr"`, 1 h1 et 1 `main` par page.
- 404 : le vrai `404.html` (« Ce bol est vide », boutons Retour à l'accueil et La carte) est conforme ; les ancres du menu pointent bien sous `/o-poke/portfolio/`.
- Liens internes : les 5 pages se chargent (0 requête en échec, 0 console error sur 20 cas) ; liens externes (Takeaway, OpenStreetMap, kyngroup.be) non testés par curl (hors proxy sobriété) ; le lien OSM est une recherche d'adresse (pas de coordonnées au dossier).
- Débordement : `scrollWidth` = fenêtre à 1440, 768, 390 et 320 sur les 5 pages ; seuls éléments hors fenêtre : le rail de la scène « Sur la table » (voulu, -17 à 407 px à 390) et la boîte (pas le texte) du slogan à 768 px (texte à 197..672 px, rien de coupé).
- Performance (QA) : LCP mobile 1 104 ms, CLS 0,049 mobile (limite 0,05), poids 343 Ko, polices 69 Ko, 0 image > 300 Ko.

## Ce qui est bien (à ne pas casser)
1. Le héros `d-01-hero.png` : titre serif Zodiak, slogan italique rouge marqué « exemple », objets dessinés qui flottent autour : identité immédiate, un seul CTA principal.
2. La carte (`o-poke-item/planche.png`) : sections nettes, prix en pastilles cerclées de rouge, lisible à 390 px, 100 % des prix conformes, sauces en pastilles avec leur piquant.
3. La page 404 « Ce bol est vide » et le bandeau d'état du jour (« Fermé aujourd'hui, prochain service mercredi à 11:30 », correct pour un mardi) : détails propres au restaurant, bien calculés.
