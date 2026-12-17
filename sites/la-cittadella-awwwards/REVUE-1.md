# Revue awwwards · La Cittadella Pizzeria · passe 1

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la livraison par zones devient un système d'anneaux orange et crème autour d'un « four » central (hero, section des zones, 404 « Hors zone »), sur fond vert forêt, avec une carte en grandes lignes typographiques sur fond crème.

Scores /10
- Design : 7,5. Palette vert/orange/crème tenue, serif Rozha One contre grotesque, hero lisible (`d-01-hero.png`) ; mais seulement deux photos, floues dès qu'elles sont agrandies (`histoire-d-0.png`, `histoire-m-0.png`), et un en-tête translucide qui laisse lire les titres dessous (`m-02-scroll.png`, `d-05-scroll.png`).
- Usabilité : 8. Appel et « Réserver ou commander » à chaque écran, rail de rubriques sur la carte mobile, 0 débordement (scrollWidth = fenêtre sur 5 pages x 2 largeurs), « Ouvrir le plan » à 21 px de haut.
- Créativité : 8. Un seul motif (les anneaux) relie hero, zones, tarifs de livraison et 404 ; le survol du logo ne change rien (QA : `h-05`, `h-03`).
- Contenu : 6,5. Les faits de la carte sont exacts (87 lignes confrontées à `donnees.json`, 0 écart réel), mais un numéro mobile hors dossier est affiché et plusieurs phrases racontent la recherche au lieu de parler au client (F1-1, F1-2).
- Technique : 8,5. Build OK, 0 erreur console, 0 requête en échec, axe 0 violation sur les 10 cas mesurés (accueil, carte, histoire, réservation, 404.html x 1440 et 390 px), CLS 0, LCP mobile 1 080 ms (QA), page la plus lourde ~260 Ko, un seul `h1`, `lang="fr"`, JSON-LD `Restaurant` avec adresse, géo et horaires.

Méthode : QA-revue1.md et planches (accueil, carte) réutilisés ; dist (16:07) antérieur aux captures (16:13) et aucun fichier de `src/` plus récent. La QA n'avait capturé ni histoire, ni réservation, ni la vraie `404.html` (la « 404 » de sa planche est la réponse brute de `serve.mjs`) : mesures et captures faites par un script ciblé, port 4871 (PID 28895, arrêté). Texte extrait du `dist` et confronté à `dossier.md` et `donnees.json`.

## Findings

### F1 majeur

**F1-1 · T-invente · numéro mobile hors dossier** — `src/data/site.ts:18-19` (`mobile: '+32 487 38 66 75'`), affiché sur la page Réservation (bouton « 0487 38 66 75 », `tel:+32487386675`) ; preuve : `reservation-d-0.png`, `reservation-m-0.png`. `donnees.json` ne donne que `+32 81 51 27 04` ; le 0487 vient de `data/restaurants.json`, où il est associé à une adresse Gmail personnelle que le dossier exclut. Absent de `site-actuel/`. Correction : retirer le bouton (et `mobile` / `mobileAffiche`), garder le seul 081 51 27 04.

**F1-2 · Pertinence · le texte parle de la recherche, pas du restaurant** — des phrases qu'un restaurateur ne publierait pas :
- `src/data/site.ts:73` et page Histoire : « C'est ce qu'il écrit lui-même : son nom, lui, n'est pas donné. » ;
- Histoire : « Les produits frais, dit le site, viennent d'Italie. » ;
- accueil (zones) : « Le site de la maison cite Jambes, Saint-Marc… » ; réservation : « Quartiers cités par le site de la maison : … » ;
Correction : écrire sans renvoi à une source (« Dix ans de carrière en Italie avant d'ouvrir à Namur », « Produits frais d'origine italienne », « Nous livrons à Jambes, Saint-Marc, Vedrin… ») ; supprimer la phrase sur le nom du pizzaïolo. Les faits restent ceux du dossier.

### F2 mineur

**F2-1 · T-faux (nuance) · « du midi au soir, sauf le mercredi »** — hero d'accueil (`d-01-hero.png`, `m-01-hero.png`). Le samedi la maison n'ouvre que le soir (17 h à 22 h 45). Correction : « midi et soir, soir seulement le samedi, fermé le mercredi », ou retirer « du midi au soir ».

**F2-2 · T-invente · « autour de la Citadelle »** — `src/data/site.ts:12`, qui alimente le champ `description` du JSON-LD de chaque page. Le dossier ne dit pas que les zones entourent la Citadelle de Namur ; c'est une déduction du nom. Correction : « dans trois zones autour de l'avenue des Combattants ».

**F2-3 · Horaires non confirmés présentés comme certains** — le dossier note trois sources divergentes (10:30 à 14:15 sur /contact, 11:30 à 14:15 sur pizzerialacittadella.be, 11:30 à 14:30 sur le visuel du site) ; le site affiche partout la seule version /contact, sans « à confirmer ». Correction : garder la version /contact mais l'annoncer « horaires à confirmer » dans le bloc `Horaires` (une ligne), la mention de pied de page ne la remplace pas.

**F2-4 · Photos : deux seulement, agrandies jusqu'au flou** — `02-boite-recadree.jpg` (830 x 650 px) est affichée en grand sur Histoire et l'accueil, avec un fond de bokeh qui rend la boîte illisible (`histoire-d-0.png`, `histoire-m-0.png`) ; la photo de pizza du hero (source 1600 x 700 px, recadrée en cercle de ~440 px) est molle et de type banque d'images. Correction : limiter la boîte à sa taille native (≤ 415 px à 2x) ou la recadrer sur le logo seul, et ajouter au moins un visuel placeholder marqué (le dossier prévoit des photos libres marquées).

**F2-5 · En-tête translucide : les titres se lisent à travers** — `m-02-scroll.png` (« Italie, puis l'avenue des Combattants. » visible sous « Appeler »), `d-05-scroll.png` (« Pizza végétarienne » coupé sous la barre). Correction : fond de l'en-tête opaque (ou `backdrop-filter: blur` + opacité ≥ 0,95).

**F2-6 · Typographie française** — aucune espace insécable avant « : », « % », « € » (3 à 5 U+00A0 par page seulement) : sur la 404 desktop, la ligne se coupe sur « anneau / : nous ne livrons » (`e404-d-0.png`, `404.astro:11`). Correction : U+00A0 avant `:` `;` `?` `!` et `%`, entre nombre et `€`, dans tous les `.astro` et `site.ts`.

**F2-7 · Répétitions** — QA (audit.mjs) : bloc d'horaires 5 fois par page (pied « À table, ou chez vous. » sur les 5 pages, dont la réservation qui a déjà ses horaires) ; « Code ECO-10 : 10 % de réduction. » deux fois sur l'accueil (hero et zones) et sur la réservation. Correction : retirer le pied « À table » de la page Réservation et de la 404 ; ECO-10 une seule fois par page.

### F3 finition

- **F3-1** `404.astro:11` : « jusque là » devient « jusque-là ».
- **F3-2** `site.ts:73` : « avant d'avoir ouvert à Namur » devient « avant d'ouvrir à Namur ».
- **F3-3** Cible « Ouvrir le plan » de 106 x 21 px (desktop) et 101 x 20 px (mobile) sur `/reservation/` (mesure du script ciblé), sous 24 px : donner `min-height: 24px` (idéalement 44 px sur mobile).
- **F3-4** Libellés repris du client : « Arabiata », « Talédgéo », « Tomate J-C », « Fruit de Mer », « Dessert » (singulier) ; cohérents avec le dossier, à corriger seulement si la maison le valide (« Arrabbiata »).
- **F3-5** « Photo : La Cittadella Pizzeria » : crédit non prouvé (le dossier juge la photo du hero « type banque d'images, à confirmer ») ; écrire « Visuel du site de la maison » ou marquer illustratif.
- **F3-6** Pas de `robots.txt` dans le `dist` (le `sitemap-index.xml` existe ; le « pas de sitemap » de la QA est faux). Sans effet : `noindex, nofollow` conforme au prompt § 3.3.
- **F3-7** Le survol du logo d'en-tête ne change rien (`noHoverChange`, `h-05` accueil, `h-03` carte) ; ajouter un état (soulignement ou rotation de l'anneau).

### Faux positifs écartés (QA)
`skipLinkFirst: false` : le premier Tab est bien « Aller au contenu » ; « 404 » de la planche : réponse brute de serve.mjs (la vraie `404.html` a lang, title, `h1` « Hors zone. », noindex, 0 violation axe) ; axe `color-contrast` de la 404 brute (`.kyw-footer__note`) : absent des pages réelles ; `body: focus left the page` en fin de tabulation ; débordements « LI/A » à 390 px sur la carte : rail de rubriques voulu (défilement horizontal).

## Vérifié sans écart
- Faits : nom, adresse, téléphone 081 51 27 04, horaires /contact, zones 14/22/40 € et livraison 0/3/5 €, code ECO-10, Namuroise (moules, crème, ail, persil, tomate cerise), lasagne et cannelloni 12 €.
- Carte : 87 lignes sur 87 identiques à `donnees.json` (noms, prix, « dès » seulement pour les « à partir de ») ; 51 pizzas = 14 + 10 + 27 ; Boissons (9 à 2 €) présentes sur la page Carte.
- Méta : `noindex, nofollow`, mention « Maquette KYW, certaines données sont illustratives. », un logo KYW (`kyw-footer__logo`) et un `<footer>` sur les 5 pages ; titres uniques ; OG image 1200 x 630 (205 Ko).
- Liens : internes cohérents avec la base `/la-cittadella/awwwards/` ; ancres de carte présentes ; boutons de commande et réservation vers `cittadellapizzeria-srl.be/menu` et `/reservations-de-tables` (pages citées par le dossier, non testées en ligne). Aucun lien d'avis, aucun réseau inventé (seul Facebook du dossier).

## Ce qui est bien (à ne pas casser)
1. Le motif des anneaux : hero (1-2-3 sur les orbites), section « Trois zones, trois anneaux autour du four », 404 « Hors zone » ; le concept s'appuie sur une vraie donnée (zones de livraison).
2. La carte : rubriques en grandes lignes crème avec nombre de recettes et « dès » exacts, rail de puces sur mobile, 87 lignes sans écart.
3. Mobile : hero recomposé (titre sur deux lignes, pizza dans ses anneaux, deux CTA), en-tête avec « Appeler » toujours visible, CLS 0, LCP 1,08 s.
