# Revue awwwards · Dumont Bouge · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une journée de comptoir lue sur une règle 7 h → 18 h (rail de défilement horaire), grandes capitales noires, pinceau rose du logo en signature, photos du client en cadres francs.

Build OK (QA : exit 0, 5 pages). Preuves : QA-revue1.md et ses 3 planches (accueil, carte, 404 brute), plus une mesure maison sur les 5 pages réelles (`/`, `carte/`, `histoire/`, `reservation/`, `404.html`) à 1440 et 390 px (serveur propre port 4811, arrêté) : axe-core complet, console, requêtes, débordement, cibles, contraste par nœud, liens, méta, JSON-LD ; planches PIL des pages histoire, réservation, 404.

Scores /10
- Design 8 : hero « Dumont / Bouge » sur pinceau rose, palette rose-aubergine tenue sur toutes les pages (d-01-hero, planche histoire/réservation), mobile recomposé (m-01 à m-06). Retenu à 8 par le titre de rubrique tronqué de la carte (F1) et les grands vides de l'accueil.
- Usabilité 8 : en-tête fixe avec Réserver, appel et formulaire en 3 boutons sur Réserver, menu mobile, liste de carte lisible ; 12 arrêts de tabulation, aucun focus invisible (QA). Rail de rubriques à 390 px à vérifier (voir F3).
- Créativité 8 : rail horaire qui suit le défilement, transition rose entre pages, 404 « 18 h 01 / La fournée est vendue » sur le thème du comptoir.
- Contenu 6 : tous les prix et noms de la carte concordent avec donnees.json (211 lignes, 0 écart de prix ; seul écart de forme : « — » devenu « - » dans deux lignes de vin) ; mais trois phrases de remplissage ou de procédure non prouvées (F2) et des aveux de lacunes affichés au visiteur.
- Technique 8 : 0 erreur console, 0 requête en échec, 0 violation axe sur 10 cas, scrollWidth = fenêtre partout, LCP mobile 1,9 s (accueil) et 2,4 s (carte, limite), CLS 0, `lang=fr`, un `h1`, noindex, JSON-LD Restaurant avec adresse et horaires, og.png composé.

## Findings

### F1
- **F1-1 · Titres de rubrique de la carte tronqués en bureau (1024 à 1920 px)**. `src/pages/carte.astro` (colonne collante de gauche). Preuve : capture `dumont-bouge-item/d-02-scroll.png` : « À emporter » affiché « À / emporte » (le « r » rogné à x≈470). Mesure `Range` contre la boîte du h2 (axe : largeur du texte / largeur de la boîte) : « À emporter » 402/307 à 1024, 476/387 à 1280, 523/437 à 1440, 597/501 à 1920 ; « La pâtisserie » 416/307, 493/387, 541/437, 618/501. À 390 et 768 px : texte = boîte (OK). scrollWidth intact, donc invisible à axe et à shoot. Correction attendue : réduire la taille de ces h2 (clamp sur la largeur de colonne, environ 80 px à 1440) ou élargir la colonne, puis remesurer à 1024, 1280, 1440, 1920 que `Range.width <= boîte` pour « La pâtisserie » et « À emporter ».

### F2
- **F2-1 · Procédure de réservation par e-mail non prouvée**. `src/pages/reservation.astro` (bouton « Écrire un e-mail ») et `<meta description>` de la page (« par téléphone au 081 22 96 02, sur le site de la maison ou par e-mail »). Preuve : dossier.md § Pratique et donnees.json `reservation` : formulaire Wix et téléphone seulement ; l'e-mail est le contact public, pas un canal de réservation. Correction : retirer l'e-mail de la méthode de réservation (le garder en contact dans le pied), reformuler la description en « par téléphone ou sur le site de la maison ».
- **F2-2 · Lacunes du dossier affichées au visiteur**. Preuve (texte du dist) : histoire : « Les fondateurs et l'équipe n'ont pas encore été présentés sur ce site : on les rencontre au comptoir. » (la deuxième moitié est inventée) ; réservation : « Le nombre de places et de couverts n'est pas précisé. » ; carte : « Prix non publiés. » en tête des gâteaux. Un client ne lit pas ses propres trous. Correction : supprimer ces trois phrases (ou « Gâteaux préparés à la main, à commander au 081 22 96 02 » sans la mention de prix) ; les trous sont couverts par la mention de maquette.
- **F2-3 · Texte générique ou déduit**. Preuve : histoire « on entre pour le pain et on reste pour le reste. Une maison de quartier qui… » (« maison de quartier » absent du dossier), accueil « Croques gratinés… servis à table » (« à table » non prouvé pour le brunch ; le dossier dit seulement « brunch 11h30-15h »), histoire « Deux adresses » alors que le dossier parle d'un second point de vente listé (Rue de Marchovelette porte aussi la TVA : possible siège). Correction : neutraliser ces trois formulations (« Pain, pâtisserie, sandwicherie et tea-room à la même adresse. », retirer « servis à table », « Deux adresses » → « Les adresses de la maison » sans présenter Namur comme tea-room).
- **F2-4 · Grands vides sur l'accueil en bureau**. Preuve : `home/d-04-scroll.png` (1440) : environ 370 px de fond vide sous les deux photos de la section « Préparé à la commande », puis section sombre. Les photos ne se chevauchent pas ni ne se remplissent. Correction : resserrer l'espacement vertical de cette section (≤ 120 px) ou faire chevaucher les deux cadres.

### F3
- **F3-1** Rail horaire : le libellé du haut affiche « 7 h 7 h » (doublon du repère et de l'heure courante) sur `d-01-hero.png` et la planche de carte ; n'afficher qu'une fois « 7 h » au départ.
- **F3-2** `home/h-05` et `h-04` (carte) : le lien du logo ne réagit pas au survol (`react: none`) ; ajouter un état de survol discret (opacité ou soulignement).
- **F3-3** `mini-sandwichs` : fichier de 403 px affiché à 437 px (flou sur écran 2x) ; régénérer à ≥ 874 px de large si la source le permet.
- **F3-4** Logo d'en-tête à 1440 px : la baseline « Pâtisserie-Boulangerie-Restauration-Tearoom » est illisible (~6 px), élément du logo client ; l'afficher plus grand ou sans la baseline.
- **F3-5** Carte : la liste des thés Teatower (6 lignes) n'a ni prix ni mention ; ajouter « prix à demander » seulement si le dossier le dit, sinon laisser une seule ligne de note factuelle. Le tiret des deux vins (« - ¼ L » au lieu de « — ¼ l ») diffère de la source.
- **F3-6** « Dumont Bouge, sur son site » sous la citation de l'accueil : attribution orpheline, écrire « Dumont Bouge, site de la maison ».
- **F3-7** Rail de rubriques de la carte à 390 px : `LI.` et `A.puce` ont `right` = 509 px (conteneur à défilement horizontal, voulu) ; vérifier qu'un indice visuel de défilement existe (non vu sur la planche mobile).
- **F3-8** Pas de `robots.txt` dans `dist/dumont-bouge/awwwards/` (le sitemap existe) ; faible enjeu sous le préfixe, noindex porté par la méta.

Faux positifs écartés : `skipLinkFirst: false` (premier arrêt = « Aller au contenu »), « 404 » de la planche QA = réponse brute de `serve.mjs` (le vrai `404.html` a `lang`, titre, `h1`, noindex, mention, logo, 0 violation axe), 24 « contraste à vérifier » d'axe (mesure canvas par nœud : 0 écart sur 5 pages × 2 largeurs, sauf « Bouge » blanc sur pinceau rose, fond en image, 1,08 mesuré à tort, lisible en capture), WARN d'audit sur phrases répétées de la carte (suppléments de sauce et coupes réellement doublés dans la carte du client), cible de 128x20 px du lien de la 404 dans le QA (le vrai `404.html` : 0 cible < 24 px).

## Ce qui est bien (à ne pas casser)
1. La carte : 211 lignes fidèles à la source, prix alignés à droite, formats de sandwich lisibles (`carte/d-02-scroll.png`), 0 écart de prix.
2. Le pinceau rose du logo repris en hero et la bascule pleine page en rose à la transition (`d-90-transition-*`) : signature cohérente, sans slop (pas de dégradé violet, pas d'eyebrow systématique, pas de trois cartes égales).
3. Pied de page et mention : « Maquette KYW, certaines données sont illustratives » + logo KYW unique + noindex sur les 5 pages, JSON-LD Restaurant complet (adresse, horaires 7 h-18 h tous les jours, téléphone).

Décompte : F0 0 · F1 1 · F2 4 · F3 8.
