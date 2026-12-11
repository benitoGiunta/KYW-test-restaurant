# Revue legacy · Pizza Mania Florennes · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la carte est la page d'accueil, un index typographique (slab brun, rouge, crème) donne le prix de départ de chaque rubrique et mène à la carte complète, avec un seul bouton rouge « Commander sur Takeaway ».

Périmètre et méthode : build déjà fait (QA-revue1.md, dist 09:35 postérieur à src, `find -newer` vide) ; captures du QA réutilisées (accueil, avis, 404 brute) ; pages non couvertes par le QA mesurées par un script maison (serveur propre port 4793, axe-core complet de node_modules, console, requêtes, débordement, cibles, liens) sur 5 pages dont la vraie `404.html`, à 1440 et 390 px ; captures ciblées du contact, de la 404 réelle et du menu mobile ; texte extrait du `dist/` confronté à `donnees.json` et `dossier.md`.

## Scores /10
- Design 7 : hero « 40 pizzas, de 10 à 15 € » + index des rubriques à droite (d-01-hero) est identifiable et propre ; bande rouge Mini Mania à 8,90 € forte (d-05-scroll) ; en contrepartie le bas de la bande et du hero reste vide (~130 px) et la carte de 75 lignes est longue.
- Usabilité 8 : un seul primaire par page, téléphone en lien, menu mobile Popover fonctionnel (menu.png : 4 liens, `:popover-open`), 12 arrêts clavier, 0 focus invisible, `aujourd'hui` calculé.
- Créativité 6 : parti pris typographique net mais sobre ; pas de photo propre au restaurant (deux photos de remplacement créditées), la colonne de points demi-teinte est le seul ornement.
- Contenu 7 : 75 plats, 0 écart de nom ou de prix contre donnees.json (script : 75 lignes, 0 prix faux, 0 absent hors « Mini Mania » rendu à part) ; 6 avis mot pour mot, 4,5/5 sur 92 avis conforme ; mais libellés de boissons en anglais et coquilles du client recopiées.
- Technique 8 : 0 erreur console, 0 requête en échec, 0 lien mort (67 liens locaux contrôlés), `scrollWidth` = fenêtre sur 5 pages x 2 largeurs, LCP mobile 804 ms et CLS 0,013 (QA), 1 h1 par page, `lang="fr"`, noindex ; manque JSON-LD, OG, canonical.

## Findings

### F2 (majeurs à corriger)
- **F2-1 · JSON-LD absent** (`src/layouts/Base.astro`). `grep -c ld+json` = 0 sur les 5 pages du `dist/`. Le prompt § C exige un JSON-LD `Restaurant` avec adresse et horaires. Correction : ajouter un bloc `Restaurant` (nom, adresse Place Baurain 3 / 5620 Florennes, téléphone, `openingHoursSpecification` 17:30-22:00 sept jours, `url` de commande) sur l'accueil et le contact, sans `aggregateRating` inventé ; si l'on veut la note, la source est Takeaway, 4,5 sur 92 avis, déjà affichée.
- **F2-2 · Libellés de boissons en anglais et jargon de flux produit** (`src/data/carte.ts`, accueil, section Boissons ; m-05-scroll). Rendus tels quels : « FANTA EXOTIC Lemonade SLEEKCAN 330 ML », « FANTA LEMON Lemonade SLEEKCAN 330ML », « SPRITE Lemonade SLEEKCAN 330 ML » (3 occurrences de SLEEKCAN), « Coca-Cola Coke Soft drink 330 ml » (3 occurrences de « Soft drink »), « Fanta Orange Lemonade 330 ml » avec la description « Orange ». Lisibles par personne, tirés d'un flux Takeaway. Correction : normaliser en français, sans changer prix ni volumes (« Fanta Exotic 33 cl », « Fanta Citron 33 cl », « Sprite 33 cl », « Coca-Cola 33 cl », « Coca-Cola Zero 33 cl », « Coca-Cola Cherry 33 cl », « Coca-Cola 1,5 L ») ; supprimer les descriptions réglementaires répétées (« Boisson rafraîchissante aux extraits végétaux ») ou n'en garder qu'une note unique ; vérifier que la description « Orange » disparaît.
- **F2-3 · Dimanche et « chaque soir » présentés comme acquis** (accueil hero « chaque soir » ; ligne Dimanche des horaires accueil et contact). Le dossier dit : site client 17:30-22:00 tous les jours, Facebook lundi-samedi, dimanche « à confirmer ». Aucune mention de doute sur le site (ETAT.md le note seulement en interne). Correction : garder la donnée du site client mais marquer le dimanche (« à confirmer » discret dans la ligne, comme les slots `.fill`) ou retirer « chaque soir » du hero au profit de « tous les jours de 17 h 30 à 22 h ».
- **F2-4 · `landmark-no-duplicate-contentinfo` (axe, moderate) sur les 5 pages** (script maison : 1 nœud par page, 1440 et 390 px). Cause : pied du site et `kyw-footer` sont deux `<footer>` de premier niveau (`footers: 2`). Absent du QA (axe lancé par shoot ne le signale pas). Correction : passer le pied du site en `<div role="presentation">`/`<section aria-label="Coordonnées">` ou en `<footer>` imbriqué dans un `<main>` frère ; ne pas toucher au composant `packages/kyw-footer`.

### F3 (finitions)
- **F3-1 · Coquilles du client recopiées** (accueil, carte) : « Pizza proscuitto » (prosciutto), « Pizza maredsous Sp », « 3 ingrédient au choix » (Pizza calzone), « oeuf » (œuf, 1 page), « jambon,champignon » (espace manquante, Pizza capricciosa). Le dossier ne demandait de corriger que préstigieuses, amende, viande haché (faits). Correction à la copie dans `carte.ts` (données client intactes).
- **F3-2 · Alt de la photo du four** (`site.ts`, `photos.four.alt` et légende mobile m-04-scroll) : « Un pizzaïolo enfourne… » alors que la photo montre une femme (fichier source « Pizza baker woman »). Correction : « Une pizzaïola enfourne une pizza… » ou formule neutre.
- **F3-3 · Méta de partage manquantes** : 0 `og:*`, 0 canonical sur les 5 pages (audit : 12 « missing og », 4 « no canonical »). Faible enjeu en maquette noindex, mais `og:title`, `og:description`, `og:image` et canonical coûtent 5 lignes dans `Base.astro`.
- **F3-4 · Ligne « aujourd'hui » plus large que ses filets** (d-07-scroll et contact pleine page) : le fond papier-2 déborde de 12 px de chaque côté des filets de la table. Correction : `margin-inline: -12px; padding-inline: 12px` sur toutes les lignes, ou fond limité à la cellule.
- **F3-5 · Cible du crédit photo de 17 px de haut** (« Øyvind Holmstad » 111 x 17, « Shixart1985 » 83 x 17, pied de page, desktop et mobile) : sous 24 px. Correction : `display: inline-block; min-height: 24px; line-height: 24px` sur ces liens.
- Remarques sans finding : bande Mini Mania avec ~120 px vides sous le texte (d-05-scroll) ; polices servies en ttf/otf (audit : 4 par page, ~281 Ko sur le contact, 463 Ko au total, sous le seuil de 300 Ko par image) : passer en woff2 si le temps le permet.

## Vérifications sans écart
- Faits : nom, adresse, téléphone +32 71 71 28 92, horaires 17:30-22:00, BCE et TVA, lien Takeaway, lien Facebook, 4,5/5 sur 92 avis : conformes à donnees.json ; 0 invention (e-mail et zone de livraison en slots « à renseigner par le restaurant »).
- Mention « Maquette KYW, certaines données sont illustratives », un seul logo KYW (`kyw-signature`), `noindex` : présents sur les 5 pages (la 404 capturée par le QA est la réponse brute de serve.mjs ; la vraie `404.html` a lang, title, h1, nav, pied, mention, noindex ; son « color-contrast » du QA n'existe pas, axe ne signale que F2-4).
- Fonctionnel : 0 erreur console, 0 requête en échec, 0 débordement (390 et 1440), liens et ancres du dist tous résolus, favicon présent, `rel="noopener"` sur les liens `_blank`, menu mobile OK, clavier 12 arrêts.
- Typographie : pas de tiret cadratin repéré dans le texte extrait, vouvoiement (« Appelez, passez ou commandez »), espaces avant `:` conformes, apostrophes U+2019.
- Slop : pas d'eyebrow, pas de trois cartes égales, pas de dégradé, pas de reveal ; la colonne de points demi-teinte est la signature du deal Halftone (sloplint 0 REFLEX d'après ETAT.md), non retenue comme défaut.

## Ce qui est bien (à ne pas casser)
1. Le hero-index : prix de départ par rubrique en face du titre « 40 pizzas, de 10 à 15 € » (nombre calculé, juste : 8+10+9+4+9).
2. Avis honnêtes : six extraits mot pour mot dont deux négatifs, note et source datées, phrase d'avertissement sur les avis réservés aux clients.
3. Boutons et mobile : un seul primaire par page, menu Popover propre à 390 px, cibles 44 px sauf les crédits, aucune cassure de titre.

## Hypothèses
- Les libellés Takeaway en anglais sont des données client brutes, pas une volonté de la marque : leur normalisation en français est permise (le prompt demande le français, le dossier invite à corriger les coquilles à la copie).
- Le serveur du QA (port 4503) était arrêté ; port 4781 occupé par un autre agent, serveur propre sur 4793 (PID 4801), tué par `kill 4801`.
