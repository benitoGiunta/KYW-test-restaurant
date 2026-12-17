# Revue portfolio · Le Myconos · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : une taverne grecque d'été, bleu des nappes et jaune soleil, pictogrammes au trait et photos en polaroïds à attraper, sur une carte complète et sobre (inchangé depuis la passe 1).

Scores /10
- Design 8,5 : le titre de la scène est maintenant lisible au-dessus des cartes (`scene-1440-a.png`, mesures ci-dessous) ; la signature « La table » garde son effet. Défaut restant : le rail mobile s'affiche aussi sur bureau sous la scène (F2-1).
- Usabilité 8 : l'état d'ouverture est juste sur 13 horloges ; la nav mobile est intacte ; un rail focusable doublonne la scène sur bureau.
- Créativité 8,5 : polaroïds déplaçables, bandeau d'état, pictos propres au lieu ; rien n'a été cassé par la révision.
- Contenu 8 : 80 plats/prix déjà vérifiés en passe 1 (carte non touchée, `carte.json` inchangé) ; méta de réservation corrigée ; reste la copie mot pour mot de deux paragraphes de l'accueil vers `/histoire/` (F3-1).
- Technique 8 : 0 erreur console, 0 requête en échec, 0 débordement (6 pages x 1440 et 390), 0 `color-contrast`, 113 liens internes, 0 mort ; LCP mobile 1,17 s et 1,12 s (CPU x4 + 4G lente), CLS 0,006.

Périmètre et fraîcheur : `dist/` (16:39) postérieur à `src/` (`find -newer` vide), QA-revue2 (16:44) postérieur au `dist/`, donc réutilisé sans rebuild. Le QA ne couvre que accueil, carte et 404 brute. Mesures maison sur serveur propre (port 4757, PID noté, arrêté en fin de tâche) : axe-core complet de `node_modules`, console, requêtes, débordement, balises, JSON-LD sur 6 pages (accueil, carte, histoire, terrasse, réservation, `404.html` réelle) x 1440 et 390 px, pages défilées par 300 px ; captures pleine page de histoire, terrasse, réservation et 404 lues sur planches (non vues en passe 1).
Faux positifs du QA rappelés : la violation `color-contrast` « 404 » vient de la réponse brute de `serve.mjs` (la vraie `404.html` a 0 contraste) ; « pas de robots.txt ni sitemap » est faux (`robots.txt`, `sitemap-index.xml` dans `dist/`).

## Vérification des corrections annoncées (REVISION-1)

| id | annoncé | constat passe 2 |
|---|---|---|
| F1-1 | corrigé | CONFIRMÉ. 13 horloges `page.clock.install` (Europe/Brussels) : 24/12 13:00 « Fermé aujourd’hui, prochain service samedi à 12:00 » ; 23/12 et 30/12 19:00 « prochain service samedi à 12:00 » (jeudi/vendredi fermés) ; 25/12 13:00 « demain à 12:00 » ; 31/12 11:00 « samedi » ; 01/01/2027 19:00 « demain à 12:00 » ; 22/12 et 29/12 19:00 « Ouvert jusqu’à 22:00 » ; 22/12 23:00 « Fermé pour ce soir, prochain service samedi à 12:00 » ; 26/12 11:00 « ouverture à 12:00 ». Dates et jours conformes au dossier (mercredi fermé, annonce du 17/12). |
| F1-2 | corrigé | CONFIRMÉ. Titre et consigne en flux normal au-dessus de la scène : recouvrement titre/cartes = 0,0 % de l'aire à 11 positions de défilement, à 1440x900, 1280x720, 1920x1080, 1366x768 et 1024x768 ; 0 carte hors cadre ; `scene-1440-a.png` et `-b.png` lues. |
| F1-3 | corrigé | CONFIRMÉ. `<meta description>` et OG : « Réserver une table chez le Myconos à Namur : par téléphone au +32 81 23 19 18, pendant les heures d’ouverture. » |
| F2-1 | corrigé | CONFIRMÉ. grep `dist/` des 6 pages : 0 « de Le Myconos ». |
| F2-2 | corrigé | CONFIRMÉ. LCP mobile 1168 et 1120 ms, élément `P.hero__slogan` (avant 3,7 s) ; CLS 0,0063 et 0,0064 ; scrollWidth 390. `mobile-hero.png` : texte d'abord, photo sous le premier écran, composition intacte. |
| F2-3 | corrigé | CONFIRMÉ. « Ouvert jusqu’à 22:00 / 14:30 » ; 0 « arrivée jusqu » dans les 6 pages. |
| F2-4 | corrigé | CONFIRMÉ. 02/01/2027 12:30 : annonce masquée sur l'accueil (2 occurrences) et la réservation (`innerText` sans « Fermé les 23 ») ; 17 au 31/12 : visible. |

F3 non traités (annoncé, hors périmètre) : F3-1 axe, F3-2 apostrophes, F3-3 répétitions, F3-4 eyebrows : tous encore présents (voir ci-dessous).

## Findings (triés par gravité)

**F0 : aucun.** Build OK (QA-revue2 : exit 0, 6 pages), mention « Maquette KYW, certaines données sont illustratives » + 1 logo KYW + `noindex, nofollow` + `lang=fr` + 1 `h1` sur les 6 pages ; 0 invention non marquée (slogan « exemple », avis sans note, e-mail jamais affiché, annonce de fermeture conforme à `dossier.md:8`).
**F1 : aucun.**

**F2-1 · Le rail de photos prévu pour mobile s'affiche aussi sur bureau** (`src/styles/base.css:138` `.table__rail { display: none }` puis `:203` `.rail { display: flex; … }` de même spécificité, déclaré après : le `display: none` perd). Mesuré (`getComputedStyle`) : `.table__rail` en `display: flex` à 1440 (1547 x 367 px, `scrollWidth` 2226), 1024 et 800 px, contenant les 8 mêmes photos que la scène de polaroïds ; visible sous la scène sur `scene-1440-b.png` (rangée de cartes blanches en bas) et comme région focusable (`role=region tabindex=0`) en plus de la scène. À 390 px la scène est masquée et le rail est voulu (correct). Défaut déjà présent en passe 1, non vu alors ; pas un effet de la révision. Correction : `.table__rail { display: none }` doit passer après `.rail` (ou `.table__rail.rail { display: none }`), et rester `display: flex` dans le `@media` mobile existant (`base.css:286`).

**F3-1 · Répétitions** : les paragraphes « Le Myconos s’est installé au 8, rue de la Halle… » et « Ses enfants, Vangelis et Alexandra, travaillent en cuisine… » sont identiques sur l'accueil et sur `/histoire/` (script de comparaison des blocs > 80 caractères) ; l'annonce « Fermé les 23, 24, 25, 30 et 31 décembre et le 1er janvier 2027. » apparaît 6 fois sur les 4 pages (bandeau, pied de page, bloc « À noter »), horaires répétés sur chaque page par le pied de page. Correction : reformuler l'extrait de l'accueil ; un seul affichage de l'annonce par page hors pied de page.

**F3-2 · Apostrophes droites** restantes dans les textes propres : « Toute l'histoire », « Extraits d'avis de clients », « s'installe » (terrasse), « les heures d'ouverture » (terrasse, réservation), « n'a pas de module » (réservation), « n'existe pas » (404 et sa meta). Correction : `’`.

**F3-3 · Axe moderate** sur les 12 cas : `landmark-no-duplicate-contentinfo` (pied du site + `kyw-footer`) et `region` (bandeau). Aucun serious ou critical.

**F3-4 · Guillemets sans espace insécable** : « On ne casse plus… » (histoire) a une espace ordinaire après « ; 0 U+00A0 dans les 5 pages (prix « 14,00 € », heures). Correction : U+00A0 à l'intérieur des « » et avant « € » et « : ».

**F3-5 · Section « La famille »** (histoire) : trois grandes cartes à picto (verre, citron) sans photo, 340 px de haut chacune à 390 px, pour trois noms ; la hiérarchie est creuse (`histoire-390.png` planche). Acceptable sans photo du client ; réduire la hauteur de carte à 390 px. « À noter » passe à la ligne en deux mots dans la colonne de libellés (réservation, 390 px).

**F3-6 · Réflexes de gabarit** (inchangés) : eyebrows (« Ils en parlent / Extraits d'avis… », « Horaires / Quand venir »), trois cartes d'avis jaunes égales.

## Ce qui est bien (à ne pas casser)
1. L'état d'ouverture calculé gère maintenant les fermetures annoncées, la veille et le lendemain, et le masquage après le 1er/01/2027 : testé sur 13 instants, sans écart.
2. La scène « La table » : titre et consigne lisibles, polaroïds de vraies photos du client, pictos au trait ; aucune carte hors cadre de 1024 à 1920 px.
3. Rigueur des données : carte exacte (80 plats, 0 écart, vérifiée en passe 1 et non modifiée), réservation par téléphone seulement, JSON-LD présent sur chaque page, 0 console, 0 lien mort sur 113 liens internes, LCP mobile 1,1 s.

## Mesures de référence
- Script maison 6 pages x 1440/390 : sw = cw partout, 0 erreur console, 0 requête en échec, 0 `img` sans alt, 0 cible < 24 px, `robots` = `noindex, nofollow` partout, `title` et description uniques.
- Serveur propre port 4757, arrêté par `kill` du PID noté. Phase de test : rien modifié dans `agents/` ; leçon proposée dans `data/usage/test-4/lecons-proposees/le-myconos.md`.
