# Revue legacy · Loco (Loco Lunch) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un menu de comptoir « un peu fou » sur papier crème, titres en Ultra noir, une bande de quatre lettres L-O-C-O du client comme signature, carte lisible en trois paliers de prix, appel téléphonique comme seule réservation.

Scores /10 :
- Design 7 : hero photo + puits crème, bande L-O-C-O pleine largeur et rythme encre/crème cohérents (`rv1-pl-home-d0.png`) ; pages internes sobres et un peu vides, trois colonnes égales sur Loco et Business, aucune photo de plat (aucune n'existe).
- Usabilité 6 : menu mobile Popover correct (Menu/Fermer, Échap), jour courant marqué, focus 2 px visible ; mais le CTA du bandeau est coupé entre 980 et 1040 px (F1) et des liens de 19 px de haut au bureau (F2).
- Créativité 6 : la signature des lettres et le « Cette page est partie au lunch. » sont de vrais choix ; le reste suit le patron habituel (hero, bande, sections alternées).
- Contenu 7 : 15 plats et 3 paliers de prix conformes à `donnees.json` (15 noms, 15 descriptions, 9 prix, 0 écart), vouvoiement, pas de tiret cadratin ; mais une procédure inventée sur la page Business (F1) et des répétitions (F3).
- Technique 8 : build OK, 0 erreur console, 0 requête en échec, 25 liens et ressources internes 200, 0 violation axe ni « à vérifier » sur 6 pages × 2 largeurs, LCP mobile 760-776 ms (CPU x4, 4G lente, 2 passes), CLS 0,019 (cause : `DIV.actions` au swap de police), photos ≤ 80 Ko, reduced-motion sans texte caché.

Méthode : `QA-revue1.md` et `.shots/` absents (l'agent captures n'a pas livré) ; mesures refaites par script maison (launch, axe-core de `node_modules`, console, requêtes, débordement, cibles, contraste via axe) sur 6 pages × 1440 et 390 px, puis 320, 768, 1024, 1920 sur 3 pages, plus Tab, menu, reduced-motion, LCP/CLS CDP. `dist/` (18:16) est postérieur à tout `src/`. Planches : `rv1-pl-home-d0/d1.png`, `rv1-pl-d-loco-carte.png`, `rv1-pl-d-bus-contact-404.png`, `rv1-pl-m-home.png`, `rv1-pl-m-menu.png`, `rv1-pl-m-pages.png`, `rv1-1024.png` (scratchpad de la session, préfixe `rv1-`).

## Findings

**F1-1 · Fonctionnel · CTA « Réserver au 081/24.10.21 » du bandeau coupé hors de l'écran entre 980 et 1040 px**
Preuve : `rv1-1024.png` (bouton collé et rogné au bord droit) ; `getBoundingClientRect().right` du `.nav__cta` moins la largeur : 980 px = +63, 1000 = +43, 1020 = +23, 1024 = +19, 1040 = +3 ; propre à 1060 px et au-delà. Invisible pour axe, shoot et `scrollWidth` (égal à la fenêtre) parce que `html, body { overflow-x: clip }` (`base.css:2`) rogne le débordement. Largeurs tablette paysage courantes.
Correction attendue : `page.css:59` passer le point de bascule burger de `60rem` à 68rem (1088 px), ou réduire l'écart des liens / libeller le bouton « Appeler » sous 1100 px ; relever `.nav__cta` à 980, 1024, 1040 et 1060 px après correction (aussi la variable `--nav-h` et les `@media` de même seuil dans `base.css:26-27`).

**F1-2 · Contenu · T-invente : procédure de livraison et recours au téléphone pour les plateaux**
Preuve : `business-lunch-event.astro:8` « Retrait au comptoir, ou livraison possible : demandez-la dans votre e-mail. » ; `business-lunch-event.astro:34` « Écrivez-nous ou appelez le 081/24.10.21. ». Le dossier dit seulement « assortiments dès 5 personnes, commande par e-mail avant 14h la veille, livraison possible » (`donnees.json` menus[0]) : ni retrait au comptoir pour les plateaux, ni demande de livraison dans l'e-mail, ni téléphone pour les questions de plateau n'y figurent. Règle `lecons/commun.md` : une procédure non prouvée est une invention.
Correction attendue : « Livraison possible. » seul, et « Écrivez-nous à info@loco-lunch.be. » (ou ajouter la mention « illustratif »).

**F2-1 · Accessibilité · cibles de clic de 19 px de haut au bureau**
Preuve : mesure à 1440 px : « Lire la suite » (accueil) 91 × 19, et sur Contact « Voir sur la carte » 124 × 19, « 081/24.10.21 » 107 × 19, « info@loco-lunch.be » 146 × 19, « Facebook » 73 × 19, « Instagram » 80 × 19 ; 0 cible sous 24 px à 390 px. Hors phrase, donc sans l'exception WCAG 2.5.8.
Correction attendue : `min-height: 24px` (idéalement 32 px) avec `display: inline-flex; align-items: center` sur ces liens autonomes, ou marge verticale pour l'espacement.

**F2-2 · SEO/méta · ni `og:image` ni `twitter:card` sur les 6 pages**
Preuve : `<head>` de `index.html` et `404.html` (og:title, description, site_name, locale seulement) ; l'audit du build signale le même manque.
Correction attendue : ajouter `og:image` (une photo du client, 1200 × 630) et `twitter:card`.

**F3-1 · Contenu · ajout non prouvé** `loco.astro:7` « Des produits cherchés le plus près possible de Namur. » ; le dossier dit « le plus près possible » sans « de Namur ». Retirer « de Namur ».

**F3-2 · Contenu · répétitions** « 11 h 00 à 14 h 00 » apparaît 5 fois dans l'accueil (liste des jours + colophon) et 2 fois sur chaque page ; « Quinze recettes » 3 fois (hero, h2, Loco « Goûtez la folie ») ; l'histoire « 3 amis » recopiée presque mot pour mot sur l'accueil et Loco ; « sans faire la file » sur accueil, Loco et la phrase « Passez au comptoir ». Format d'heure incohérent : « 11 h 00 à 14 h 00 » contre « avant 11 h » et « 14 h ».

**F3-3 · Contenu · saison en dur** « suggestions d'hiver » (accueil) et « pour cet hiver » (`la-carte.astro:24`) : date relative figée dans le texte, à neutraliser (« suggestions de saison »).

**F3-4 · Design · trames répétées** `rv1-pl-d-loco-carte.png` et `rv1-pl-d-bus-contact-404.png` : « Loco en quatre adjectifs » (4 colonnes égales) et « Comment commander » (3 colonnes égales) suivent le patron « cartes égales » ; le champ de points vermillon du bandeau encre (accueil, Business) est décoratif, sans contenu.

**F3-5 · Contenu · libellé ambigu** Contact, « Voir sur la carte » mène à OpenStreetMap (`contact.astro:23`) alors que « La carte » désigne le menu ; écrire « Voir le plan » et signaler le lien externe.

**F3-6 · Contenu · étiquette** le pied de page intitule la colonne des horaires « Ouvert » (statique, pas un état) : préférer « Horaires ».

**F3-7 · Design · doublon de CTA** à 1440 px l'accueil montre deux boutons identiques « Réserver au 081/24.10.21 » (bandeau et hero) ; garder un seul rempli. Les légendes « rue de Bruxelles » du hero et de la photo des deux cuisiniers supposent le lieu de prise de vue (non prouvé par `photos/index.json`) : « en cuisine » suffit.

**F3-8 · Technique · nommage** la feuille de style partagée par toutes les pages s'appelle `_astro/business-lunch-event.DY736fxg.css` (nom hérité d'une page) ; sans effet visible.

## Vérifié sans défaut
Build servi ; mention « Maquette KYW, certaines données sont illustratives », `meta robots noindex` et un seul logo KYW sur les 6 pages ; `lang="fr"`, un `h1`, un `main`, ordre des titres, JSON-LD `Restaurant` avec adresse, géo et `openingHoursSpecification` (lun.-ven. 11:00-14:00) ; adresse, téléphone, e-mail, Facebook, Instagram conformes au dossier ; `404.html` dédiée ; aucun débordement à 320, 390, 768, 1440, 1920 px (hors F1-1) ; menu mobile : `aria-expanded` false, true, false après Échap ; ordre Tab logique avec contour 2 px sur tous les arrêts. Le sloplint HTML seul et son tier `--render` sur `dist/` rapportent des FAIL (focus, :active, image KYW « non chargée », feuille non chargée) qui sont des artefacts de lecture hors serveur (le focus 2 px, la feuille et l'image sont servis et mesurés) : non retenus.

## Ce qui est bien (à ne pas casser à la révision)
1. La bande L-O-C-O pleine largeur sous le hero, signature du client réutilisée sans filtre, et le puits crème sur la photo de comptoir (accueil, 1440 et 390).
2. La carte : trois paliers de prix en puits tabulaires, nom en gras puis composition, 15 plats exacts, lisible à 390 px (`rv1-pl-m-pages.png`).
3. Le menu mobile Popover, le jour courant marqué par script côté client (valable chaque jour) et un reveal unique respectueux de `prefers-reduced-motion`.
