# Revue awwwards · Pizzeria Roma · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une pizzeria de livraison racontée comme une tournée, avec un cadran en orbite autour du numéro 23 (l'adresse), des quartiers livrés en schéma et une carte à deux colonnes de prix (33 cm / maxi 50 cm).

Base : `dist/` (02:55) postérieur à `src/` (02:52) : captures et QA-revue2 réutilisables ; QA couvre accueil, carte et 404 brute seulement, donc mesures maison sur les 5 pages (accueil, carte, histoire, réservation, vrai `404.html`) à 1440, 1024, 768, 390 et 320 px (axe-core complet, débordement, enfants hors fenêtre, cibles < 24 px, console, requêtes, h1, noindex, mention, logo, JSON-LD), puis LCP/CLS mobile (CPU x4 + 4G, 2 passes), reduced-motion, 16 liens internes, planches lues (home, carte, captures ciblées histoire / accueil 320 / réservation). Serveur propre sur le port 4871, tué par PID.

## Vérification des corrections annoncées (REVISION-1)
| id | verdict | preuve |
|---|---|---|
| F1-1 paires de photos | CORRIGÉ | img = cadre à 1440 (788x591 et 437x546), 1024, 768, 390 (265x198 et 202x253), 320 (212x159 et 161x202) sur accueil ET histoire ; plus de vignettes de 85 px ; planche accueil m-05 et capture histoire 1440 lues |
| F2-1 débordement 320 | CORRIGÉ | `scrollWidth` = 320 sur 5 pages ; 0 enfant hors fenêtre à 5 largeurs ; en-tête « Appeler » + « Menu » entier (capture accueil 320) ; axe 0 sur le bouton |
| F2-2 procédure déduite | CORRIGÉ | « prêts à votre » : 0 occurrence dans `dist/` ; nouveau texte « Vente à emporter : commandez au 081 73 49 38, rue Général Michel 23. » (insécables), cohérent avec le dossier (commande par téléphone, vente à emporter) |
| F2-3 coquilles | CORRIGÉ | `chaire`, `olives noire` (sans s), `pinon`, `,braisé` : 0 ; « chair de saucisse », « olives noires » x2, « pignon de pin », « veau, braisé » présents ; noms et prix inchangés |
| F2-4 cible « Ouvrir le plan » | CORRIGÉ | 110x49 (1440), 107x48, 104x48, 99x47, 98x46 (320) ; 0 cible < 24 px sur les 5 pages x 5 largeurs |

Aucune régression : DESIGN.md inchangé (aucun diff), 0 erreur console, 0 requête en échec, 0 lien interne mort (16), liens externes = téléphone, plan Google Maps, formulaire du restaurant, Instagram, Facebook, kyngroup.be.

Scores /10
- Design 8 : hero ROMA + cadran intact, les deux paires de photos (accueil et histoire) occupent enfin leur cadre et rythment la page (`histoire` 1440, `home/m-05`) ; reste une photo de salle tournée (F2-1).
- Usabilité 8,5 : appel et formulaire en haut de chaque page, menu dialog, 0 cible sous 24 px, 0 débordement de 320 à 1440.
- Créativité 8 : concept « La tournée » tenu de la transition « ROMA 23 » à la 404 ; inchangé depuis la passe 1.
- Contenu 8 : 0 fait faux, 0 invention nouvelle ; la procédure déduite a disparu ; bloc « Ce que la maison revendique » repris du site actuel et signalé comme tel.
- Technique 8,5 : axe 0 violation sauf `heading-order` (404, moderate) ; LCP mobile 980 ms (accueil), 916 ms (histoire), 2020 ms (réservation) ; CLS 0 / 0,007 / 0,003 ; reduced-motion : 0 nœud texte à opacité < 0,5 sur 5 pages ; page la plus lourde ~322 Ko.

## Findings (par gravité)
Aucun F0, aucun F1. Critères PUBLIABLE réunis : build OK (QA-revue2, exit 0, 5 pages), 0 console, 0 lien mort, 0 fait faux, 0 invention non marquée, 0 débordement, 0 axe critique ou sérieux sur les vraies pages, mention « Maquette KYW, certaines données sont illustratives » + un seul logo KYW + `noindex, nofollow` + `lang="fr"` + un seul h1 + JSON-LD sur les 5 pages.

**F2-1 · Photo de salle tournée de 90 degrés (page Histoire, `paire__b` et une tuile de la mosaïque)**
- Preuve : capture histoire 1440 : l'horloge, les cadres et la chaise sont couchés sur le côté dans la photo de droite (`salle`, boîte 437x546) et dans la tuile centrale de la mosaïque de gauche ; la source `07-salle-entree.jpg` (1140x642, sans EXIF d'orientation) est elle-même tournée. REVISION-1 l'avait vue (« hypothèse ») sans la corriger.
- Correction attendue : pivoter la source de 90 degrés (PIL, ou `rotate` au traitement des photos) pour `salle` ; pour la mosaïque, recadrer sans la tuile tournée ou la retirer. Sinon ne pas utiliser cette image en cadre portrait.

**F3-1 · `heading-order` sur le vrai `404.html`** (axe moderate, 1 nœud, 5 largeurs) : le pied de page de la 404 commence par des `h3` sans `h2`. Passer en `h2` ou `p`. Non traité par la révision (hors périmètre annoncé).

**F3-2 · Typographie française** : 404, « desservie : la page… » avec une espace ordinaire avant les deux-points (`dist/404.html`) ; accueil à 320 px, le bouton « Commander au 081 73 49 38 » se coupe entre « 081 73 » et « 49 38 » (capture accueil 320, haut de page) : le numéro n'est insécable que dans l'en-tête et la réservation. Mettre des U+00A0 dans le bouton du hero.

**F3-3 · Badge « Nouveau »** sur Mortadella et Salsiccia (accueil, carte) : date de fin de la nouveauté inconnue ; à rendre neutre ou à retirer.

**F3-4 · Répétitions et finition** : « Six pièces. » au-dessus de la ligne « Pain · 6 pièces » ; phrase d'horaires répétée entre réservation et pied de page (WARN audit) ; « Pizzeria dans le centre de Namur. » (réservation) redit le chapeau ; la photo `camionnettes` (1440x480) est agrandie à 1440x544 sur la réservation et paraît molle.

## Faux positifs du QA à ne pas corriger
- « pas de robots.txt / sitemap » : présents dans `dist/pizzeria-roma/awwwards/` (Disallow cohérent avec le noindex).
- « 404 » capturée dans `.shots-…/404/` : réponse brute de `serve.mjs` ; la violation `color-contrast` et la cible 128x20 en viennent. Le vrai `404.html` n'a que le `heading-order` ci-dessus.
- `skipLinkFirst: false` : faux positif connu. Une bande blanche sous la photo des camionnettes (réservation) sur une capture prise 1,5 s après défilement est un reveal en cours : `elementFromPoint` donne bien l'image à 0,5 s, 1,5 s et 4 s.

## Ce qui est bien (à ne pas casser)
1. Le hero « ROMA » + cadran autour du 23, tenu jusqu'à la 404 « Hors tournée » et la transition « ROMA 23 ».
2. Contenu honnête : 94 plats et prix confrontés au dossier, quartiers et seuils 2 / 3 plats fidèles, pas d'avis, d'équipe ni d'e-mail inventés ; formulaire remplacé par le lien officiel du restaurant.
3. Robustesse mesurée : 0 débordement de 320 à 1440, 0 cible < 24 px, reduced-motion sans texte caché, LCP et CLS bas, menu mobile en dialog.
