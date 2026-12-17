# Revue portfolio · Le Zorba (Jambes) · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : une table de guinguette grecque (lin crème, rouge nappe, bleu égéen) où objets au trait et tirages de photos se déplacent comme sur une nappe, avec une carte complète et un bandeau d'état « ouvert / fermé » vivant. Identité inchangée depuis la passe 1.

Base de la revue : `REVISION-1.md` (commit 1d32ff31) ; `src/` modifié à 21:15, `dist/` à 21:20, `QA-revue2.md` et ses planches à 21:26 (postérieurs au dist, réutilisés : planches accueil et carte lues). Mesures propres : un script maison (axe-core complet de node_modules, console, requêtes, `scrollWidth`, pastilles de prix par `Range`), 7 pages x 4 largeurs (1440, 390, 360, 320), plus 9 horloges simulées (Europe/Brussels), LCP mobile sous CPU x4 + 4G (2 passes), contrôle balises sur les 7 `dist/*.html`, captures ciblées de la carte à 1440 et 390 px.

## Vérification des corrections annoncées

| id | verdict | preuve |
|---|---|---|
| F1-1 débordement `/carte/` | Débordement corrigé, mais la correction casse les prix (voir F1-2) | `scrollWidth` = fenêtre sur 7 pages x 4 largeurs (28 cas, 0 écart), 0 pastille hors écran |
| F2-1 libellé d'état | Corrigé | lun 22:30, jeu 22:03, sam 22:30, dim 23:00 : « Fermé en ce moment, prochain service … » ; mar 12:00 : « Fermé aujourd'hui, prochain service mercredi à 11:30 » ; mer 11:00 « ouverture à 11:30 » ; mer 12:00 et ven 19:00 « Ouvert, arrivée jusqu'à … » ; jeu 14:30 « ouverture à 18:00 » |
| F2-2 phrases déduites terrasse | Corrigé (un défaut de rédaction, F3-8) | « Les parasols de la façade (photo), terrasse à confirmer… » ; « Réservation par téléphone au +32 81 30 31 98 » ; « pensé pour », « appelez », « dépend du menu » absents du dist |
| F2-3 contraste #1f1a17 / rouge | Corrigé | axe : 0 violation `color-contrast` sur les 28 cas (dont terrasse et accueil à 390, 404.html) |
| F2-4 landmarks | Corrigé | axe : 0 violation (landmark dupliqué, region, aria-prohibited-attr) sur 28 cas ; 1 seul `<footer>` par page |
| F2-5 LCP mobile | Corrigé, remesuré | LCP accueil 1 192 ms et 1 244 ms (CPU x4 + 4G), élément `salle-800.webp` ; `<link rel=preload as=image imagesrcset>` et `srcset`/`sizes` présents (était 2 852 ms) |

Autres contrôles refaits : 0 erreur console et 0 requête en échec (28 cas) ; 0 violation axe de toute gravité ; `noindex`, mention « Maquette KYW, certaines données sont illustratives », un `h1` et un seul logo `kyw-signature` sur chacune des 7 pages dont `404.html`.

## Scores /10
- Design 7 : l'identité tient (hero, planche accueil `d-01`), mais la carte, cœur du site, montre des pastilles de prix cassées sur 2 à 3 lignes dès le bureau (`zj-p2-prix-1440.png`) ; c'était 8 en passe 1.
- Usabilité 6 : navigation, réservation par téléphone et état d'ouverture justes ; les prix de 25 plats sur 73 à 1440 px (50 à 390 px, 68 à 320 px) sont fragmentés (« 18,0 / 0 € », « 21, / 00 / € »).
- Créativité 8 : table de tirages, cris de table, bandeau d'état vivant, inchangés.
- Contenu 8 : faits et 73 plats exacts (passe 1), phrases déduites de la terrasse retirées ; une redite reste (F3-8).
- Technique 7 : 0 erreur, 0 axe, 0 débordement, LCP 1,2 s ; ternie par une régression CSS qui fait éclater les prix.

## Findings

### F1 (majeur)
**F1-2 · Régression de F1-1 : les prix de la carte se coupent en 2 ou 3 lignes, y compris à 1440 px.**
Preuve : mesure de hauteur des `.plat__prix` (> 1,6 ligne) : 25 sur 73 à 1440 px, 50 à 390 px, 68 à 320 px (le `Range` donne les mêmes comptes à 1440, 390, 360 et 320 ; 1 prix de l'accueil à 1440, 6 à 390, 13 à 360 et 320). Captures : `zj-p2-prix-1440.png` (Entrées froides : « 16,00 / € », « 16,0 / 0 € », « 18,0 / 0 € » dans les Entrées chaudes, « 21, / 00 / € » pastille de 71 px de haut) et `zj-p2-prix-390.png` (« 16,0 / 0 € », « 16, / 00 / € »). Chemin des captures : `sites/zorba-jambes-portfolio/zj-p2-prix-1440.png` et `zj-p2-prix-390.png`. Les planches du QA le montrent aussi (`zorba-jambes-item/m-02-scroll.png` : « 26, / 00 / € », « 29, / 00 € », « 4, / 00 € »). Le HTML est propre (`<span class="plat__prix">16,00 €</span>`).
Cause : `src/styles/base.css:157`, `.plat__prix { flex: 0 1 auto; max-width: 48%; overflow-wrap: anywhere; min-width: 2.6rem; … }`. Avec `flex-shrink: 1` et `overflow-wrap: anywhere` (qui réduit la taille minimale du contenu à un caractère), dès que la description d'un plat est longue la ligne flex rétrécit la pastille et le prix se coupe n'importe où. Avant la correction, `flex: 0 0 auto` le protégeait. Le chiffre « 0 débordement » de REVISION-1 était vrai, mais le prix illisible n'a pas été vu (« pas de capture visuelle de la carte »).
Correction : prix courts intacts, long prix seul autorisé à passer à la ligne. `.plat__prix { flex: 0 0 auto; white-space: nowrap; }` et, pour les seuls prix qui contiennent des lettres (« 6,00 € enfant, 9,00 € adulte », sorbets, etc.), une classe `plat__prix--long` (ajoutée en `carte.astro:36` et `index.astro:108` quand le texte du prix contient `[a-zà-ÿ]`) : `white-space: normal; flex: 0 1 auto; max-width: 48%; overflow-wrap: anywhere; text-align: right`. Contrôler ensuite : 0 pastille de plus de 1,6 ligne parmi les prix numériques à 1440, 390, 360 et 320 px, `scrollWidth` = fenêtre sur les 7 pages, et ouvrir une capture de la carte à 390 px (le prix long doit rester entier, pas seulement dans l'écran).

### F2
Aucun F2 ouvert.

### F3 (finition)
- **F3-1 · Apostrophes droites encore présentes** (5 sur l'accueil : « Ce qu'on pose sur la table », « TOUTE L'HISTOIRE », « jours d'ouverture »…), non traitées par la révision (hors liste ciblée). Uniformiser en U+2019.
- **F3-2 · Mots de titre en italique de couleur dans chaque h2 et libellé au-dessus de chaque titre** (motif d'AI slop du § C) : inchangé (`d-05-scroll`, `m-05-scroll`, titres « Quand *venir* », « Dans *l'assiette* », « Fêter *un événement* »). À rompre sur deux sections.
- **F3-3 · Photos répétées** : inchangé (3 usages de la salle sur l'accueil).
- **F3-4 · Section Avis** : mot géant « Avis » à 40 % qui passe sous les cartes (`d-05-scroll.png`, `m-05-scroll.png` : « AVIS » traverse deux cartes), 4e carte seule à gauche. Inchangé.
- **F3-5 · Chapeau de la carte** : « Chaque plat est servi avec une salade mixte et un accompagnement » présenté pour toute la carte (visible dans `m-01-hero.png`). Inchangé.
- **F3-8 · Redite sur la terrasse** (nouveau, issue de la correction F2-2) : « …dix personnes au maximum, menu adapté sur demande. Menu adapté sur demande, prix non communiqué. Réservation par téléphone au… » : la même phrase deux fois de suite. Supprimer la première occurrence ou ne garder que « Prix non communiqué ».
- **F3-9 · Message d'état dupliqué dans l'en-tête** : le bandeau défilant « Midi et soir, fermé le mardi / Avenue du Bourgmestre… » existe en deux copies (WARN « phrase répétée » de l'audit) ; voulu pour la boucle du marquee, rien à faire. Les WARN sitemap et robots du QA sont des faux positifs (`robots.txt` et `sitemap-0.xml` présents).

## Ce qui est bien (à ne pas casser à la révision)
1. Le bandeau d'état d'ouverture : 9 horloges sur 9 justes, libellés cohérents avec le calendrier réel (mardi fermé).
2. L'identité et la signature : hero « À table, à la grecque », objets au trait, table de tirages déplaçables, conservées en mobile.
3. La rigueur technique et des données : 0 erreur console, 0 axe, LCP 1,2 s, JSON-LD et faits conformes, `noindex` + mention + logo KYW sur les 7 pages.

## Réserves de couverture
Non refaits : reduced-motion et clavier (QA-revue2 : 0 texte caché, focus visible partout) ; contraste « à vérifier » nœud par nœud ; histoire, terrasse, emporter et réservation non capturées par l'agent captures (mesurées par script : axe, débordement, balises, console). Aucune capture de la section Desserts à 390 px après correction : le prix long « 6,00 € enfant, 9,00 € adulte » n'a été contrôlé que par largeur (pas de sortie d'écran), pas visuellement.
