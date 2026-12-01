# Revue awwwards · Pizzeria Roma · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une pizzeria de livraison racontée comme une tournée, avec un cadran-orbite qui tourne autour du numéro 23 (l'adresse), des quartiers livrés en schéma et une carte à deux colonnes de prix (33 cm / maxi 50 cm).

Base : build OK (QA-revue1), planches home / carte lues, plus mesures maison (axe-core complet, débordement, contraste par nœud, liens, reduced-motion, menu) sur 5 pages (accueil, carte, histoire, réservation, vrai `404.html`) à 1440, 1024, 768, 390 et 320 px. `dist/` (02:35) est postérieur à `src/` (02:19) : captures du QA réutilisables.

Scores /10
- Design 7,5 : hero très fort (ROMA en Big Shoulders + cadran, `home/d-01-hero.png`), carte lisible ; gâché par les deux paires de photos réduites à des vignettes (F1).
- Usabilité 8 : appel et formulaire en haut de chaque page, menu mobile en dialog fermé par Échap, 16 liens internes, 0 mort ; une cible à 21 px et un débordement à 320 px.
- Créativité 8 : le cadran, la transition « ROMA 23 » et la 404 « Hors tournée » (`404r-d-1.png`) tiennent le concept de bout en bout ; peu de slop (pas de dégradé, pas de trois cartes égales).
- Contenu 7 : aucun fait faux, aucune invention majeure (94 plats, prix et descriptions confrontés à `donnees.json`, 0 écart) ; coquilles du client reprises et une procédure déduite.
- Technique 7,5 : 0 erreur console, 0 requête en échec, axe 0 violation sauf `heading-order` sur la 404, LCP mobile 960 ms (accueil) et 1912 ms (carte), CLS 0 à 0,002, page la plus lourde 322 Ko ; mais le défaut d'image ci-dessous.

## Findings (par gravité)

Aucun F0 : build OK, 0 console, 0 lien mort, 0 fait faux, mention + logo KYW + `noindex, nofollow` sur les 5 pages, `lang="fr"`, un seul `h1`, JSON-LD `Restaurant` avec adresse et horaires sur chaque page.

**F1-1 · Paires de photos effondrées (accueil et histoire)**
- Où : `src/pages/index.astro:73-74` (`comptoir`, `pates`), `src/pages/histoire.astro:23-24` (`salleMosaique`, `salle`), `src/styles/site.css:110-113` et `:176`, `src/components/Photo.astro` (la classe est posée sur l'`<img>` d'un `<picture>` inline).
- Preuve : mesure à 1440 px, `img` 85 x 63 et 85 x 106 px dans un cadre `.paire` de 1440 x 191 ; à 390 px, 15 x 11 et 15 x 19 px (cadre 390 x 11). Captures : `cible/his-img.png` (deux vignettes de 85 px dans un grand vide), `home/planche.png` vignettes d-06 et m-05. Les fichiers sources font 1140 x 642 : les images sont bonnes, c'est leur boîte qui ne suit pas.
- Cause : `grid-column`, `aspect-ratio` et `width: 100%` de `.paire__a/b` s'appliquent à l'`<img>`, enfant d'un `<picture>` inline, lui-même seul enfant de grille ; la grille de 12 colonnes ne reçoit jamais les deux blocs. Même piège que dans les leçons `le-54`, `li-micougni`.
- Correction attendue : mettre `.paire__a/b` sur un wrapper (`<figure>` ou `picture` en `display: block`) et laisser `img { width: 100%; height: 100%; object-fit: cover }` ; contrôler ensuite `img` contre le cadre à 390, 768 et 1440 px sur accueil et histoire. Deux sections de page « montrent » aujourd'hui du blanc.

**F2-1 · Débordement horizontal à 320 px (toutes les pages)**
- Preuve : `scrollWidth` 337 pour 320 sur accueil, carte, histoire, réservation, 404 ; coupables `nav` (121 à 337 px) et bouton « Menu » (265 à 337 px) de l'en-tête, visible sur `cible/home-320-1.png` (bouton « Menu » rogné). 0 débordement à 390, 768, 1024 et 1440.
- Correction attendue : réduire le gabarit de l'en-tête sous 360 px (logo, bouton téléphone `081 73 49 38` et « Menu » dans 320 px : passer le numéro en icône ou en `Appeler`, ou diminuer padding et `gap`).

**F2-2 · Procédure déduite non présente dans le dossier (page Réservation)**
- Texte : « Les plats sont prêts à votre arrivée : appelez, passez au 23, repartez. » (bloc « À emporter », `src/pages/reservation.astro`). Le dossier dit seulement que la vente à emporter existe ; ni délai ni « prêt à l'arrivée » (règle commun.md : procédure déduite = invention).
- Correction attendue : remplacer par un fait du dossier (« Vente à emporter : commandez au 081 73 49 38, rue Général Michel 23 ») ou supprimer la phrase.

**F2-3 · Coquilles du client reprises dans la carte**
- Preuve : `dist/.../carte/` et accueil : « chaire de saucisse », « olives noire » (Salsiccia, aussi sur l'accueil), « pinon de pin grillé » (Tortelli), « ,braisé » sans espace (Ossobuco). `donnees.json` signale déjà « chaire de saucisse » comme coquille des PDF.
- Correction attendue dans `src/data/carte.json` : « chair de saucisse », « olives noires », « pignon de pin », « , braisé ». Les noms et prix restent inchangés.

**F2-4 · Cible tactile sous 24 px**
- Preuve : lien « Ouvrir le plan » de la page Réservation, 107 x 23 (1024), 104 x 22 (768), 99 x 21 (390), 98 x 21 (320). Les autres pages : 0.
- Correction attendue : `min-height: 24px` (idéalement 44 px) avec padding vertical sur ce lien.

**F3-1 · `heading-order` sur le vrai `404.html`** : `h3` de la signature de pied de page sans `h2` précédent (axe moderate, 1 nœud, 5 largeurs). Passer en `h2` ou en `p`.

**F3-2 · Typographie française** : sur la 404, « desservie : la page… » casse avant le deux-points à 390 px (ligne qui commence par « : », `cible/404r-m-1.png`) ; à 320 px le bouton « Commander au 081 73 49 38 » se coupe entre « 081 73 » et « 49 38 » (`home-320-1.png`). Mettre des espaces insécables avant « : » et dans le numéro.

**F3-3 · Badge « Nouveau »** sur Mortadella et Salsiccia : le flyer du site actuel donnait la Salsiccia en nouveauté « du 09/11 au 22/11/2026 ». Le dossier cite deux nouveautés sans date de fin ; à la date de la revue (01/12) le badge peut être périmé. À rendre neutre (« Nouveauté de la carte ») ou à retirer.

**F3-4 · Répétitions mineures** : le chapeau « Six pièces. » au-dessus de la ligne « Pain · 6 pièces » (carte) ; le bloc horaires complet apparaît dans la page Réservation et dans le pied de page (WARN audit « phrase répétée 2 fois »). Garder une seule occurrence de « 6 pièces ».

## Faux positifs du QA à ne pas corriger
- « pas de robots.txt / sitemap » : `dist/pizzeria-roma/awwwards/robots.txt` (Disallow, cohérent avec le noindex) et `sitemap-index.xml` existent.
- La « 404 » capturée (`.shots-…/404/`) est la réponse brute de `serve.mjs` : le vrai `404.html` est conforme (lang, title, h1, mention, logo ; `cible/404r-d-1.png`). Les « 2 éléments sans survol » et la cible 128 x 20 en viennent.
- 5 « contraste à vérifier » à 1440 et 390 px : contrôlés nœud par nœud après défilement (opacité cumulée, fond réel), 0 texte sous 4,5:1 (3:1 pour le grand texte) sur 5 pages x 2 largeurs.
- `skipLinkFirst: false` : faux positif connu (lire `keyboard.stops[0]`), 0 focus invisible.

## Ce qui est bien (à ne pas casser)
1. Le hero « ROMA » + cadran en orbite autour du 23 (`home/d-01-hero.png`) : une seule idée, tenue sur la 404 (« Hors tournée »), le menu mobile et la transition « ROMA 23 ».
2. Contenu honnête : 94 plats et prix exacts (0 écart au dossier), 16 quartiers et seuils 2 / 3 plats fidèles à la page Livraison, aucun avis, aucune équipe ni e-mail inventé, e-mail inconnu donc pas de `mailto`.
3. Robustesse : reduced-motion sans texte caché (0 nœud à opacité < 0,5 sur 5 pages), menu en dialog fermé par Échap, formulaire remplacé par le lien officiel du restaurant (pas de faux « merci »), poids et LCP bas.
