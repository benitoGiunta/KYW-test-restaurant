# Revue legacy · Dumont Bouge · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : inchangée depuis la passe 1, une façade photographiée plein cadre barrée du coup de pinceau rose du logo sur un bandeau charbon, puis un catalogue sobre à filets en serif sur papier crème (quatre « maisons », carte complète, horaires de Bouge et de Namur), avec réservation et téléphone toujours à portée.

Périmètre : `dist/` (17:10) postérieur à REVISION-1 (17:09) et à tout `src/` (aucun fichier `src/` ou `public/` plus récent) ; QA-revue2.md et ses planches (home, boulangerie, 404) lus comme référence, build non relancé. Mesures propres sur le port 4861 (serveur arrêté, PID noté) : script maison (axe-core de node_modules complet, console, requêtes, débordement, JSON-LD, balises) sur 7 pages x 1440 et 390 px, plus emporter à 360 et 412 px ; script ciblé (nœuds axe, JSON-LD, texte pâtisserie, `h()` des horaires, alt, scroll du tableau, logo KYW après défilement) ; test des liens internes (6 URL, 0 en erreur, tous sous `/dumont-bouge/legacy/`) ; planches PIL de `emporter` 390, accueil 1440, pâtisserie 1440, 404 et capture après `scrollLeft`.

Scores /10 :
- Design 7 : signature intacte (façade, pinceau, bandeau) et la citation d'accueil est désormais lisible (`home-1440` : 4 lignes de 630 px dans un bandeau de 1312 px au lieu d'une tour de 9 lignes) ; les pages intérieures restent un gabarit commun.
- Usabilité 7 : la Sandwicherie est enfin lisible à 390 px (`section.carte` 358 px, tableau défilant 564 px, `scrollLeft` atteint 206/206) ; mais le défilement n'a aucun indice et la colonne des noms disparaît (F2-1).
- Créativité 6 : inchangée, un seul geste fort sur l'accueil.
- Contenu 8 : faits identiques à la passe 1 (adresse, tél. 081 22 96 02, horaires Bouge 7 h à 18 h tous les jours et Namur dimanche fermé, e-mail, réseaux, liens), la page Pâtisserie ne répète plus l'absence de prix, la phrase de commande est celle du dossier ; 0 tiret cadratin, 0 invention.
- Technique 7 : 0 erreur console, 0 requête en échec, 0 lien mort, 0 débordement à 360, 390, 412, 1440 ; JSON-LD valide et conforme ; reste une violation axe moderate sur toutes les pages (F2-2) et les polices Google Fonts (F2-3).

## Vérification des corrections annoncées (REVISION-1)
| Id | Annonce | Constat |
|---|---|---|
| F1-1 | `.carte-wrap` en `minmax(0, 1fr)` | CONFIRMÉ. `/emporter/` : `section.carte` et `.carte__scroll` = 328, 358, 380 px à 360, 390, 412 px (avant 564), 1312 px à 1440 ; `scrollWidth` 564 donc cinq colonnes atteignables ; capture après `scrollLeft` : colonnes 1/2, 3/4, Pistolet, Sandwich lisibles ; `tabindex="0"` présent ; `html` et `body` à la largeur de la fenêtre, 0 enfant hors fenêtre hors du scroller. |
| F2-1 | citation d'accueil | CONFIRMÉ. blockquote 1312 px à 1440 (avant 287) et 358 px à 390 ; `<p>` 630 px sur 4 lignes à 1440, 4 lignes à 390. |
| F2-2 | pied de page en un seul `contentinfo` | PARTIEL. `footer` = 1 par page (kyw-footer seul) et `landmark-no-duplicate-contentinfo` disparu, mais axe relancé (« Axe non relancé » dans REVISION-1) remonte `region` moderate sur `<div class="foot" role="group">` sur les 7 pages x 2 largeurs : la violation a changé de nom (F2-2). |
| F2-3 | JSON-LD et og:image | CONFIRMÉ. 1 `ld+json` valide de type `Bakery` sur 7 pages : nom, téléphone, e-mail, `PostalAddress` Chaussée de Louvain 343, 5004 Bouge, `openingHoursSpecification` 7 h à 18 h les 7 jours (conforme au dossier, Bouge), `sameAs` Facebook et Instagram du dossier ; `og:image` (façade), `twitter:card`, `og:locale` `fr_BE`. Note : l'URL absolue pointe vers `kyw-test-restaurant.vercel.app`, domaine de production du dépôt (`scripts/suivi.mjs`). |
| F2-4 | page Pâtisserie | CONFIRMÉ. h2 « Nos gâteaux » (une ligne), « Commandez vos gâteaux dès maintenant au 081 22 96 02. » (texte du dossier), plus d'étiquette « à la commande » par ligne, 14 gâteaux, une seule mention « Prix des gâteaux : à confirmer par la maison. » en pied de liste. |
| F2-5 | images allégées | PARTIEL. facade.webp 191 Ko (1600 px), pains-torchon.webp 194 Ko (1200 px) mesurés par PIL ; plus aucune image au-dessus de 300 Ko ; LCP mobile boulangerie du QA 2508 ms (3516 avant, seuil 2500 dépassé de 8 ms), accueil 2108 ms ; polices toujours chargées depuis Google Fonts (1499 Ko, WARN `.ttf`/`.otf` de l'audit), non traitées comme annoncé. |
F3-1 à F3-5 non traités, comme annoncé ; état constaté ci-dessous.

## Findings (triés par gravité)

### F0 / F1
Aucun.

### F2 (mineur)
- **F2-1 · Tableau des Dagobert classiques sans indice de défilement ni colonne d'intitulé fixe (mobile).** `src/styles/page.css` (`.carte__scroll`, `.ftable`). Preuve : `emporter-390` pleine page, les prix de la colonne « 1/1 » sont coupés net en bord d'écran (« 5,5( », « 6,9( », « 6,4( ») sans ombre ni flèche ; après `scrollLeft` à 206, les noms de sandwichs ont disparu (capture `r2dumont-emporter-scrolled.png`, lignes de prix sans intitulé). Le visiteur peut croire à un bug et perd le sandwich concerné en défilant. Correction : `th:first-child, td:first-child { position: sticky; left: 0; background: var(--paper) }` et un fondu à droite de `.carte__scroll` ou une ligne « Faites défiler pour voir tous les formats » sous 40 rem.
- **F2-2 · Axe `region` (moderate) sur les 7 pages, introduit par la correction F2-2 de la passe 1.** `<div class="foot" role="group" aria-label="Coordonnées et navigation">` n'est pas un landmark : son contenu (nom, liens, réseaux, e-mail, crédits photo) est hors de tout repère. Preuve : axe-core complet, 1 nœud `.foot` sur chaque page à 1440 et 390 px ; passe 1 : 1 violation moderate `landmark-no-duplicate-contentinfo`, passe 2 : 1 violation moderate `region` ; 0 grave ou critique dans les deux cas. Correction : `<section class="foot" aria-label="Coordonnées et navigation">` (landmark `region` nommé, pas de second `contentinfo`) ; ne pas toucher à `packages/kyw-footer`.
- **F2-3 · Polices Google Fonts non auto-hébergées, 1499 Ko de polices, LCP mobile boulangerie à 2508 ms (seuil 2500).** `src/layouts/Base.astro:41-43` (feuille bloquante, `preconnect`, aucune `preload`). Correction : auto-héberger Cormorant Garamond 500/600, EB Garamond 400/500 et Hanken Grotesk en `woff2` (sous-ensemble latin) avec `font-display: swap` et un `preload` de la police des titres. À arbitrer par la maison mère : ne bloque pas la publication.

### F3 (finition, non traités)
- **F3-1** : « de 7 h 00 à 18 h 00 » du bloc « Horaires et adresse » est toujours écrit avec des espaces simples dans la phrase d'introduction (« 18 / h 00. » coupé à la ligne sur `home-1440`, `patisserie-1440` et `emporter-390`) ; les lignes du tableau d'horaires, elles, utilisent des U+00A0.
- **F3-2** : légende et alt identiques sur la vitrine d'accueil (« La vitrine des tartes et pâtisseries aux fruits rouges » / « …rouges. ») : alt `""` ou légende différente.
- **F3-3** : hero `/menu/` toujours un latte au matcha alors que la carte n'a pas de matcha (crédité et marqué placeholder).
- **F3-4** : prix de la formule « Dumont » 13,80 € sur le site (conforme à `carte.json`) contre 13,50 € dans `donnees.json` et `dossier.md` : à corriger dans le dossier, pas sur le site.
- **F3-5** : 404, l'accroche touche encore le titre (h1 bas à 281 px, `.lead` haut à 281 px, `404html` 1440) ; `margin-top` sur `.lead` de `404.astro`.

## Critères de publication (prompt § D)
Build OK (dist daté, QA exit 0, 7 pages) ; 0 erreur console et 0 requête en échec (7 pages x 2 largeurs + emporter 360 et 412) ; 0 lien mort (6 URL internes, ancres ok, liens externes du dossier) ; 0 fait faux ni invention non marquée ; 0 débordement (`scrollWidth` = fenêtre, 0 enfant hors fenêtre hors du tableau défilant) ; 0 violation axe grave ou critique ; mention « Maquette KYW, certaines données sont illustratives », un logo KYW (`.kyw-footer__logo` chargé, 720 px de large naturelle) et `noindex` sur les 7 pages ; un `h1`, `lang="fr"`. Verdict PUBLIABLE ; F2-1 à F2-3 et F3 recommandés avant remise au client mais non bloquants.
Non remesuré : LCP et CLS sous CPU x4 (valeurs du QA-revue2 reprises : CLS 0 à 0,001, LCP mobile accueil 2108 ms, boulangerie 2508 ms) ; clavier et reduced-motion (QA-revue2 : 0 focus invisible ou bloqué, aucun changement de la révision à ce sujet). La 404 « brute » du QA (contraste 4,36:1) est la réponse de `serve.mjs`, pas `/404.html` : axe = 0 violation grave sur la vraie 404.

## Ce qui est bien (à ne pas casser à la révision)
1. La signature de l'accueil (façade, pinceau rose, bandeau charbon) et la citation maintenant lisible à pleine largeur.
2. La Sandwicherie mobile : grille `minmax(0, 1fr)` et tableau défilant focalisable ; ne pas revenir à une piste implicite.
3. Données sobres et exactes, JSON-LD d'horaires conforme, page Pâtisserie allégée sans remarque interne.
