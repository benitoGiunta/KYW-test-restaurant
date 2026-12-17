# Revue portfolio · Le Zorba (Jambes) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une table de guinguette grecque, lin crème, rouge nappe et bleu égéen, où des objets au trait (brochette, parasol, bouteille) et des tirages de photos se déplacent comme sur une nappe, avec une carte complète et un bandeau d'état « ouvert / fermé » vivant.

Base de la revue : build OK (7 pages, dist du 20:57, postérieur à `src/`), captures de `QA-revue1.md` (21:03, postérieures au dist) réutilisées pour accueil, carte et 404 ; 404.html réel et les 4 autres pages mesurés par script maison (axe-core complet de node_modules, console, requêtes, débordement, balises ; 7 pages x 1440 et 390 px), carte confrontée à `donnees.json` par script (73 plats, 0 écart), 11 horloges `page.clock` (fuseau Europe/Brussels), liens internes confrontés à `dist/`.

## Scores /10
- Design 8 : identité nette et propre à ce restaurant (hero 1440 et 390 lus, palette lin/rouge/bleu, objets au trait, pastilles de prix cerclées) ; léger vide sous la 4e carte d'avis (`d-05-scroll`).
- Usabilité 6 : navigation claire et réservation par téléphone mise en avant, mais la carte mobile déborde horizontalement de 23 px et deux prix y sont coupés (F1).
- Créativité 8 : table de tirages déplaçables, cris de table, marquee d'état ; la mécanique est liée au sujet (table, nappe).
- Contenu 7 : faits et 73 plats exacts, placeholders marqués ; un état d'ouverture faux après la fermeture et quelques phrases déduites sur la terrasse (F2).
- Technique 6 : 0 erreur console, 0 requête en échec, 0 lien mort, JSON-LD complet (adresse, horaires, géo) ; mais débordement mobile, `contentinfo` en double sur 7 pages, contraste 4,44:1 récurrent, LCP mobile 2,85 s.

## Findings

### F1 (majeur)
**F1-1 · /carte/ déborde de 23 px à 390, 360 et 320 px ; deux prix coupés.**
Preuve : `scrollWidth` 413 (390 px) et 412 (360 et 320 px), `window.scrollX` = 23 après `scrollTo(300, 0)` ; éléments `.plat__prix` à `right` 413 et 404 ; capture ciblée de la section Desserts à 390 px : « 6,00 € enfant, 9,00 € adulte » sort de l'écran (« adulte » coupé) et le nom du plat se réduit à un mot par ligne (« DAME / BLANCHE / / BRÉSILIENNE… »). Concerne « Dame blanche / dame noire / brésilienne / glace fraise-vanille » et « Sorbets citron / fruit de la passion / framboise ». Le QA annonçait « débordement : non » (carte mesurée sans la mesure par page) et l'ETAT du site « aucun débordement à 390 ».
Cause : `src/styles/base.css:156`, `.plat__prix { flex: 0 0 auto; … }` sans césure ni `flex-wrap`, avec un prix textuel long ; `overflow-x: clip` n'est posé que sur `body` (`engine.css:21`), donc la page défile.
Correction : sous 30 rem, laisser `.plat__prix` passer à la ligne sous le nom (`.plat { flex-wrap: wrap }` ou `flex: 0 1 auto; white-space: normal; max-width: 45%`), ou découper la valeur en deux pastilles (« 6,00 € enfant » / « 9,00 € adulte ») ; contrôler ensuite `scrollWidth` = fenêtre à 390, 360 et 320 px sur les 7 pages.

### F2 (mineurs mais à corriger avant publication)
**F2-1 · Libellé d'état faux après la dernière arrivée d'un jour ouvert.** `src/motion/setup.ts:68` écrit « Fermé aujourd'hui, prochain service … » dès que le service du jour est terminé. Mesuré par horloge : lundi 22:30 → « FERMÉ AUJOURD'HUI, PROCHAIN SERVICE MERCREDI À 11:30 » ; jeudi 22:03 (heure des captures) → « FERMÉ AUJOURD'HUI, PROCHAIN SERVICE VENDREDI À 11:30 » ; samedi 22:30, dimanche 23:00 idem. « Aujourd'hui » n'est juste que le mardi. Visible sur les 7 pages (bandeau haut, et au pied de page). Les autres horloges (10:00, 12:00, 14:30, 19:00, 21:59, mardi 12:00, mercredi 11:00) sont justes. Correction : « Fermé en ce moment, prochain service … » quand le jour est ouvert, réserver « Fermé aujourd'hui » au mardi. Même remarque secondaire : les heures de fermeture (22:00) restent « à confirmer » dans le dossier (flyer 23:00, TTR 22:30), le bandeau les affiche comme sûres : ajouter « (horaires du site officiel) » dans la page contact ou laisser le texte tel quel et le dire dans le RAPPORT.

**F2-2 · Phrases déduites, absentes du dossier, sur la page Terrasse (T-invente léger).** `terrasse.astro` : « Le prix n'est pas affiché : il dépend du menu choisi » (le dossier dit seulement « menu sur demande », prix `null`) ; « un menu pensé pour fêter un événement » ; chapeau « Une terrasse à parasols devant la façade » affirmé sans réserve alors que le corps de page dit « à confirmer » ; « Pour organiser votre soirée, appelez le restaurant » (procédure déduite, le dossier ne dit pas comment réserver l'événement). Correction : « Menu adapté sur demande, prix non communiqué. » ; chapeau « Les parasols de la façade (photo), terrasse à confirmer » ; remplacer l'incitation par « Réservation par téléphone au +32 81 30 31 98 » (seule procédure documentée).

**F2-3 · Contraste insuffisant récurrent, encre #1f1a17 sur rouge #e8483a = 4,44:1 (4,5 requis).** axe `color-contrast` serious : `p.lead` de l'accueil à 390 px (« Brochettes à la grecque, grillades… »), `.manifeste__inner > .lead` de la terrasse à 390 px, étiquette `.illu` « à confirmer » de la terrasse à 1440 et 390 px. Le correctif de `.formule__prix` (RAPPORT) n'a traité qu'un cas, la cause est la couleur de fond. Correction : éclaircir un peu le rouge de section (par exemple `--c-corail` vers #ee5545, ratio attendu > 4,7:1 avec #1f1a17) ou passer le texte courant en #000, et relancer axe sur les 7 pages à 390 et 1440 px (un « à vérifier » de contraste subsiste sur 17 à 28 nœuds par page : à mesurer par nœud, non fait ici).

**F2-4 · Deux `<footer>` de premier niveau (`landmark-no-duplicate-contentinfo`, moderate) et bandeau d'état hors repère (`region`, moderate) sur les 7 pages.** `Footer.astro:7` (`<footer class="footer">`) + `KywFooter`. Aussi `aria-label` posé sur `div.marquee` sans rôle (`aria-prohibited-attr` à vérifier). Correction : passer le pied du site en `<div class="footer">` (ou `<section aria-label="Coordonnées">`) et laisser le seul `<footer>` du paquet KYW ; mettre le marquee dans `<header>` ou lui donner `role="status"`/`role="region"` avec son nom (en veillant à ne pas doubler l'annonce de la zone `role=status` du cri de table).

**F2-5 · LCP mobile de l'accueil 2 852 ms (> 2,5 s)**, élément `img` du héros (`salle.webp`, 117 Ko, 1800 x 1082, `loading="eager"`, sans `preload` d'image ni `srcset`). Correction : `<link rel="preload" as="image" imagesrcset=…>` et variante 800 px pour mobile ; le poids total (708 Ko) reste correct. Les polices sont déjà préchargées.

### F3 (finition)
- **F3-1 · Apostrophes mélangées** : droites dans « Ce qu'on pose sur la table », « TOUTE L'HISTOIRE », « EXEMPLE D'AVIS », « jours d'ouverture » (terrasse en `’` dans le corps), courbes ailleurs (« l’ail », « l’heure »). Uniformiser en U+2019 dans `index.astro`, `terrasse.astro`, `site.ts`.
- **F3-2 · Mots de titre en italique de couleur dans chaque h2** (« une famille », « famille », « pose », « l'assiette », « un événement », « Quand *venir* ») et petit libellé au-dessus de chaque titre (LA MAISON, LE MENU, ILS EN PARLENT, HORAIRES, VENIR À TABLE) : motif d'AI slop listé au § C ; à rompre sur au moins deux sections (titre posé sans libellé).
- **F3-3 · Photos répétées** : « La salle » apparaît 3 fois sur l'accueil (hero, table, tirage) pour 9 sources ; « Façade du restaurant de soir » (légende d'histoire) est lourd : « La façade, le soir ».
- **F3-4 · Section Avis** : la 4e carte reste seule à gauche avec un grand vide à droite (`d-05-scroll`) ; le mot géant « Avis » à 40 % d'opacité passe sous les cartes (texte décoratif qui double le h2 « Ils en parlent »).
- **F3-5 · Chapeau de la carte** « Chaque plat est servi avec une salade mixte et un accompagnement » présenté pour toute la carte (entrées et desserts compris) : le dossier le limite aux plats ; la note de la catégorie « Plats » le dit déjà, retirer du chapeau.
- **F3-6 · Cibles** : aucune cible < 24 px mesurée à 1440 et 390 px sur les 7 pages (le 128 x 20 de la « 404 » du QA vient de la réponse brute de `serve.mjs`, pas de `404.html`).
- **F3-7 · `robots.txt` et sitemap présents** (`dist/…/robots.txt`, `sitemap-0.xml`) : les WARN du QA sont des faux positifs, rien à faire.

## Contrôles réussis (pour mémoire)
- Console : 0 erreur, 0 requête en échec ou 4xx, sur 7 pages x 2 largeurs.
- Axe : aucune violation critique ni serious hormis le contraste 4,44:1 (F2-3) ; aucun `link-name` à 390 px.
- Faits : nom, adresse, téléphone (+32 81 30 31 98), e-mail info@zorbajambes.be, horaires (mardi fermé), Facebook, spécialités, doggy bag 1 €, règles de table « selon la carte de 2023, à confirmer » : conformes à `donnees.json` et `dossier.md`. Carte : 73 plats, 0 écart de nom, description ou prix ; notes de catégorie identiques ; « Menu événement : sur demande » sans prix inventé. Notes Restaurant Guru 4,2 (1085) et La Carte 4,0 (402) conformes, marquées « à confirmer ». Trois avis marqués « EXEMPLE D'AVIS » (placeholder déclaré, aucun faux avis présenté comme réel).
- Méta : `lang="fr"`, un seul `h1`, `<title>` et description uniques, `noindex, nofollow` (conforme au prompt § 3.3), OG, favicon, JSON-LD `Restaurant` (adresse, géo, `openingHoursSpecification`), `404.html` réel designé avec mention et logo.
- Pied : « Maquette KYW, certaines données sont illustratives. » et un logo KYW sur chacune des 7 pages.
- Liens : 6 pages internes présentes dans `dist/`, `tel:`, `mailto:`, Facebook et OSM présents ; 0 lien `base` cassé.
- Alt : 20 alts tous issus du champ `sujet` de `photos/index.json`, aucun nom de personne ou de plat inventé ; aucun `img` sans `alt`.

## Ce qui est bien (à ne pas casser à la révision)
1. L'identité : hero « À table, à la grecque » avec objets au trait, palette lin/rouge/bleu, pastilles de prix cerclées qui réagissent au survol.
2. La table de tirages déplaçables avec cris de table et bouton « Remettre la table » : une signature liée au sujet, conservée en mobile (tirages en rail).
3. La rigueur des données : carte à 0 écart, placeholders et « à confirmer » visibles, JSON-LD complet, état d'ouverture calculé juste pour 7 cas sur 11 (à garder, seul le libellé de F2-1 est à changer).

## Réserves de couverture
Non mesurés faute de budget : contraste nœud par nœud des « à vérifier » d'axe ; LCP et CLS sous CPU x4 + 4G (reprise des chiffres du QA : CLS < 0,02) ; reduced-motion (QA : aucun texte caché) ; menu et clavier (QA : focus visible partout).
