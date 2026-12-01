# Revue portfolio · Brasserie Entre Nous · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une brasserie belge « sans chichi » rendue par des pictogrammes tombants et des tirages photo (polaroïds) que l'on attrape, sur un fond crème, vert bouteille et rouge-orangé, avec une carte lisible et un statut ouvert/fermé calculé dans un bandeau défilant.

Périmètre : 7 pages (accueil, carte, la maison, terrasse, à emporter, réservation, 404.html réelle) lues dans `dist/brasserie-entre-nous/portfolio/` (build OK, 0 lien mort sur 139 liens internes). Captures du QA (accueil, carte) relues ; pages non couvertes par le QA (la maison, terrasse, à emporter, réservation, vraie 404) capturées par un script ciblé (4 vues bureau + 4 vues mobile chacune). La « 404 » de la planche du QA est la réponse brute de `serve.mjs` (leçon commun.md) : le défaut de contraste « 404 » du QA et de l'ETAT.md n'existe pas sur la vraie `404.html` (axe : 0 violation serious/critical).

## Scores /10
- Design 8 : identité cohérente (pictogrammes au trait rouge/vert, polaroïds, pastilles de prix cerclées), hero plein écran lisible (`home/d-01-hero.png`), mobile pensé (pile de boutons, tirages en rail, barre de navigation flottante, `home/m-01-hero.png`). Retenue : eyebrows et cartes d'avis un peu génériques.
- Usabilité 8 : 6 liens d'en-tête fonctionnels, CTA Réserver partout, tel/mail cliquables, 0 cible < 24 px sur 7 pages x 3 largeurs, focus visible (outline 2 à 3 px, lien d'évitement en premier arrêt de Tab), états d'ouverture justes sous 11 horloges (mar 11 h ouvert ; mar 16 h fermé ; jeu 16 h ouvert ; ven 21 h 30 fermé ; sam 21 h 30 « prochain service lundi » ; dim « demain »).
- Créativité 8 : objets qui tombent et se saisissent, signature « chope » ajoutée, 404 « Cette table n'existe pas » dessinée. Le gabarit guinguette reste reconnaissable.
- Contenu 6 : 46 plats et prix = `donnees.json` (0 écart), horaires, tel, mail, réseaux, adresse conformes ; mais notes de suivi internes affichées au visiteur (F1-1), pages « la maison » et « terrasse » minces, photo « En terrasse » incohérente (F2-3).
- Technique 8 : 0 erreur console, 0 requête en échec, 0 débordement (390, 320, 1440), 0 `alt` manquant, 0 image cassée, `lang="fr"`, un `h1`, noindex sur 7 pages, JSON-LD Restaurant avec adresse et horaires, `robots.txt` et sitemap présents. LCP mobile 2,32 et 2,37 s (CPU x4, 1,6 Mbit/s, 2 passes), CLS 0,010, accueil 147 Ko d'images, aucun fichier > 300 Ko. Reste 2 violations axe moderate (F2-2).

## Findings

### F0 bloquant
Aucun. Build OK, 0 fait faux, 0 débordement, 0 violation axe critical/serious, mention + logo KYW + noindex présents sur les 7 pages.

### F1 majeur
- **F1-1 · T-brouillon · notes de suivi du dossier copiées dans le texte client.** Visibles par le visiteur :
  - `/carte/` : « Carte transcrite des vignettes du site actuel, prix à confirmer. Entrecôte irlandaise : deux prix lisibles sur la source, 23,00 € retenu. » (`carte/m-04-scroll.png` du QA) ; ligne « Tagliatelles au pesto et roquette » avec la mention « prix non lisible sur l'image » et une pastille de prix « inconnu » ; « Penne Tartufatta … (à confirmer) ».
  - `/` (accueil) : « Carte transcrite des vignettes du site actuel : prix à confirmer par le restaurant. »
  - `/emporter/` : « la liste des plats disponibles à emporter reste à confirmer » et « Penne Tartufatta (à confirmer) ».
  - `/histoire/` : « Équipe, histoire et date d'ouverture ne sont pas documentées pour ce restaurant : cette page s'en tient aux faits connus. »
  - `/terrasse/` : « Formules, capacité et tarifs ne sont pas connus à ce stade », « à confirmer auprès du restaurant ».
  - `/reservation/` : « d'autres sources les donnent plus larges, à confirmer ».
  Correction attendue : retirer ces phrases de travail du texte client (src/data/carte.ts, site.ts, pages). Le doute sur les données est déjà couvert par la mention « Maquette KYW, certaines données sont illustratives » ; pour la ligne sans prix, ne pas afficher de pastille « inconnu » (champ `null`, rien rendu) ou retirer la ligne. Garder les « à confirmer » dans ETAT.md et RAPPORT.md.

### F2 mineur
- **F2-1 · statut d'ouverture : la fermeture devient « dernière arrivée ».** Le bandeau écrit « Ouvert, arrivée jusqu'à 15 h 30 » (mar 11 h), « jusqu'à 16 h 30 » (jeu), « jusqu'à 21 h » (sam 20 h) alors que `donnees.json` donne des horaires 09:00-15:30 / 16:30 / 21:00 sans notion d'arrivée. Procédure déduite. Remplacer par « Ouvert, jusqu'à 15 h 30 ».
- **F2-2 · axe moderate sur 7 pages x 3 largeurs.** `landmark-no-duplicate-contentinfo` (le pied du site `.footer` + le pied du paquet `kyw-footer` sont deux `<footer>` de premier niveau) et `region` sur `.marquee` (bandeau hors landmark). Correction : passer le pied du site en `<div role="group">`/`<section aria-label>` ou envelopper le marquee dans un `<aside aria-label="Horaires du jour">` (vérifier qu'un `div` ne fait pas apparaître `region`), sans toucher au paquet KYW.
- **F2-3 · photo « En terrasse » inadaptée.** Le tirage (`photos/terrasse-cafe.webp`, accueil `d-02-scroll.png`, mobile `m-02-scroll.png`, `/histoire/`, `/terrasse/`) montre une peluche en toque et un panneau en allemand (« Lokal ab 18 Uhr geöffnet ») : incohérent avec une brasserie de Namur et légendé « En terrasse ». Remplacer par une photo libre neutre de terrasse ou la retirer de la home ; idem « Biscuits » (`/histoire/`) hors sujet pour une brasserie à viande et pâtes.
- **F2-4 · lien Itinéraire et JSON-LD `geo` issus de Rankeat.** `reservation/index.html` : `openstreetmap.org/?mlat=50.4676719&mlon=4.8633518`. Le dossier note ces coordonnées comme venant de Rankeat pour la « rue de l'Inquiétude » (« à confirmer »), pas de Rue des Carmes 83. Utiliser une recherche par adresse (`?query=Rue des Carmes 83, 5000 Namur`) et retirer `geo` du JSON-LD tant que non confirmé.
- **F2-5 · baseline non marquée.** `site.ts:47` « Brasserie belge au centre de Namur » (chapeau de `/histoire/`, méta) vient de la description IA de Rankeat « centre historique » (dossier : « à confirmer », baseline « inconnue »). Le slogan de l'accueil est marqué « exemple », pas ce chapeau : marquer `placeholder` ou reformuler sans « centre » (« Brasserie belge à Namur, Rue des Carmes »).

### F3 finition
- **F3-1** Eyebrows répétés au-dessus des titres (« LE MENU », « HORAIRES », « ILS EN PARLENT », « HORAIRES ET ADRESSE », « ERREUR 404 ») : motif de gabarit ; en retirer au moins la moitié.
- **F3-2** Section avis : titre « Ils en parlent » au-dessus de trois citations d'exemple (marquées « Exemple d'avis », conforme) ; une carte reprend la paraphrase Wanderlog du dossier. Le titre laisse croire à des citations réelles : « Exemples d'avis » ou « Note Google » seul.
- **F3-3** JSON-LD : `acceptsReservations: "tel:+3281221631"` (attendu : booléen ou URL http) ; mettre `true`.
- **F3-4** Textes de remplissage : « On vient pour le plat, on reste pour la terrasse », « lisible et généreuse » ; `/terrasse/` : « Pour en parler, appelez le … » (procédure déduite, le dossier ne dit pas que les événements se traitent par téléphone) ; `/histoire/` n'a aucun contenu d'histoire (page mince, section « À la maison » vide hormis puces).
- **F3-5** Mobile : la barre de navigation flottante (6 liens) recouvre le bas de l'écran en permanence et masque « Réserver une table / La carte » en fin de page (`emporter m2`) ; prévoir un `padding-bottom` en fin de pied de page. Le bloc « La maison » (accueil) n'a qu'un fichier 1600 px sans `srcset` (65 Ko, sans effet mesurable sur le LCP 2,3 s).
- **F3-6** « Dimanche » fermé affiché deux fois sur l'accueil (bloc horaires + pied de page) : répétition voulue (WARN du QA « texte répété », sans gravité).

## Ce qui est bien (à ne pas casser à la révision)
1. Hero desktop et mobile : titre « À table, entre nous » et pictogrammes saisissables (corrigés en phase 2, 0 boîte qui intercepte le glisser) ; la composition mobile est repensée, pas écrasée.
2. Données exactes : 46 plats / 46 prix confrontés à `donnees.json` sans écart, horaires, téléphone, e-mail, réseaux conformes ; slogan et avis explicitement étiquetés « exemple ».
3. Robustesse technique : 0 erreur console, 0 débordement à 320/390/1440, reduced-motion sans texte caché, états d'ouverture corrects sur 11 horloges, 404 conçue avec la charte.

## Méthode et réserves
- Serveur local propre sur le port 4871 (PID 24505), arrêté par `kill`. Scripts : mesure axe-core complet (7 pages x 1440/390/320, après défilement par 300 px), débordement par `getBoundingClientRect` (les 23 éléments « hors fenêtre » de l'accueil à 390/320 sont le rail de tirages `div.table__rail[role=region][tabindex=0]`, défilant par construction), horloges `page.clock` (fuseau Europe/Brussels), LCP/CLS sous CDP, poids d'images.
- Non vérifié : coordonnées réelles de la Rue des Carmes 83 (F2-4), rendu sur appareil tactile réel, `sloplint` (non demandé pour portfolio).
