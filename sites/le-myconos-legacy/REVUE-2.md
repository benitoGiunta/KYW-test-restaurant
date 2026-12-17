# Revue legacy · Le Myconos · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (avant DESIGN.md) : un site de restaurant grec sobre et lisible, désormais bleu marine et crème comme l'enseigne et les nappes, façade du Myconos à droite du hero sous une plaque encadrée, carte complète en lecture directe, réservation par téléphone mise en avant.

Scores /10 :
- Design 7,5 : le marine (encre, hero, avis, pied) remplace le brun et la photo de façade n'est plus étirée au-delà de 1,25x (800 px natifs rendus à 1000 px à 1920, `hero-1920.png`) ; reste l'anonymat de la variante legacy et un hero qui laisse 106 px de crème sous lui à 1920 x 1000.
- Usabilité 8 : appel visible partout, menu popover mobile, jour courant, 0 cible < 24 px, 0 débordement de `scrollWidth` à 320, 390, 768, 1024, 1440, 1920 sur 6 pages.
- Créativité 5 : inchangé, un seul mouvement d'entrée ; assumé par la variante.
- Contenu 8 : 0 filler, 0 tiret cadratin, citations de Presse vérifiées mot à mot dans `site-actuel/pg-presse.html`, coquilles des allergènes corrigées ; reste une note de recherche visible (N2-01) et l'espace insécable absent.
- Technique 8,5 : 0 violation axe sur 36 contextes (6 pages x 6 largeurs), 0 erreur console, 0 requête en échec, 0 lien interne mort, JSON-LD, og:image et canonical sur les 6 pages, un seul `<footer>` par page ; LCP mobile 1,4 s, CLS 0,002 (QA-revue2).

Réserves de méthode : build OK (6 pages), dist (16:45) postérieur à `src/` (aucun fichier source plus récent), captures du QA (16:54) postérieures au dist, donc réutilisées (accueil, carte, 404). Le QA ne couvre pas Allergènes, Plan, Presse : captures et mesures faites ici (script maison, serveur propre sur le port 4561, PID noté puis arrêté ; journaux `.logs/rl2-myc-*.log`, captures `.shots-le-myconos-legacy-revue2/rl2/`). Le contraste de la « 404 » du QA vient de la réponse brute de `serve.mjs`, pas de `404.html`.

## Vérification des corrections annoncées (REVISION-1.md)
| id | annoncé | constat | preuve |
|---|---|---|---|
| R1-01 JSON-LD | corrigé | CONFORME. `Restaurant` unique sur les 6 pages : adresse 8 rue de la Halle 5000 Namur, tél. +3281231918, `Greek`, geo 50.4628556 / 4.8653821 (= `donnees.json`), pas de `aggregateRating`. Écart de compte : la révision dit 14 spécifications, il y en a 11, ce qui est juste (lundi, mardi, vendredi, samedi, dimanche en deux services, jeudi soir seul, mercredi fermé, créneaux identiques à `horaires`). | python sur le dist |
| R1-02 landmarks | corrigé | CONFORME. 1 `<footer>` par page, avis en `figure/figcaption`, axe 0 violation sur 36 contextes. | axe-core |
| R1-03 phrases de recherche | corrigé | CONFORME pour « vitrine » et « Photos : site d'origine » (0 occurrence, texte visible des 6 pages). Mais voir N2-01 : une nouvelle note de ce type est apparue sur Presse. | grep |
| R1-04 coquilles | corrigé | CONFORME : « l’orge », « l’avoine », « coque : », « mollusques : », « etc.) » (`pl-les-allergenes.png`). | texte du dist |
| R1-05 Presse | corrigé | CONFORME sur le fond : chapo + 3 citations de Takis, présentes mot à mot dans `site-actuel/pg-presse.html`, signature « Samuel Husquin », lien vers `http://le-myconos.be/index.php/presse/` (200). Voir N2-01 et N2-03. | `pl-presse.png` |
| R1-06 OG et canonical | corrigé | CONFORME : `og:image` (800 x 533), `og:locale fr_BE`, `canonical` absolu, 1 de chaque par page. | grep |
| R1-07 palette | corrigé | CONFORME : marine hue 255 en encre, hero, avis, pied ; rouge limité au CTA primaire ; plus de plaque crème sur fond bleu criard (`hero-1024.png`, `d-01-hero.png`). | captures |
| R1-08 photo du hero | partiel | CONFIRMÉ partiel : photo à droite dès 70 rem (rendue à 1000 px, 1,25x), mais en dessous de 70 rem (1024 px) elle remplit la largeur à 1024 px soit 1,28x, correct ; photo plus grande à demander au client. | mesure `naturalWidth` 800 |
| R1-09 Plan | partiel | CONFIRMÉ partiel : photo de la ruelle et légende ajoutées, plus de vide à droite (horaires à côté), pas de carte statique. Le lien « Google Maps » garde la requête recopiée « Restaurant Le Mykonos … rue de la Halles » (N2-04). | `pl-plan.png` |
| R1-10 contraste du pied | refusé | REFUS JUSTIFIÉ : `.kyw-footer__note` = #55646a dans le paquet (contraste > 5,5:1), axe 0 `color-contrast` sur `404.html` et les 5 autres pages à 6 largeurs ; le 4,36:1 du QA vient de la réponse brute de `serve.mjs` (`__shoot-missing-page`). | CSS du dist, axe |

## Findings restants

### F0
Aucun.

### F1
Aucun.

### F2 (mineurs)
- **N2-01 · Note de recherche visible sur Presse** (`src/pages/presse.astro`, texte « Le média et la date ne sont pas précisés sur le site du restaurant. » sous les citations, `pl-presse.png`). Même défaut que R1-03, déplacé : le visiteur lit une remarque d'agence sur la source. Correction : supprimer la phrase (ne garder que « Extraits d'un article de Samuel Husquin. Lire l'article complet sur le site d'origine. ») et noter dans `RAPPORT.md` que média et date sont inconnus.

### F3 (finitions)
- **N2-02 · Espaces insécables absentes** : espace ordinaire avant « : » sur accueil, plan, presse, allergènes (0 U+00A0 ; seule la carte en a 4) et après « « » (3 citations de Presse). À 390 px, la page Plan coupe « Téléphone » / « : 081 23 19 18 » (`pl-plan.png`, colonne mobile). Correction : U+00A0 avant « : » et à l'intérieur des « » dans les gabarits et le JSON.
- **N2-03 · Chapo de Presse** : « NAMUR, On ne casse plus la vaisselle… » garde la ligne de lieu du journal avec une majuscule après la virgule, et « mezzes » (orthographe de l'article, « Mézès » ailleurs sur le site). Correction : retirer « NAMUR, » ; garder « mezzes » seulement à l'intérieur d'une citation.
- **N2-04 · Lien Google Maps** de la page Plan : requête `Restaurant+Le+Mykonos+8,+rue+de+la+Halles+5000+Namur` (faute « Mykonos », « Halles ») recopiée du site d'origine. Correction : `Le+Myconos+8+rue+de+la+Halle+5000+Namur`.
- **R1-11 (non traité)** : `.hero__wrap` dépasse de 2 px à 320 px (right 322, `scrollWidth` = 320, aucun défilement horizontal) ; reproduit.
- **R1-12 (non traité)** : « Sluurpy (nicolas graillet) » toujours visible (pseudonyme d'un particulier) ; ne garder que « Sluurpy ».
- **R1-13 (non traité)** : message de fermetures de fin d'année toujours en dur (`index.astro:83`) ; faux après le 1er janvier 2027.
- **N2-05** : la 404 porte le JSON-LD `Restaurant` (inutile sur une page d'erreur) ; à 1920 x 1000 le hero s'arrête à 894 px et laisse ~106 px de crème sous lui.
- Faux positifs à ne pas corriger : `skipLinkFirst: false` du QA, « 404 » brute du QA, 40 WARN de polices TTF (`audit.mjs`), contraste 4,36:1 de la « 404 » du QA.

## Mesures (preuves)
- Axe complet : 0 violation, 6 pages x 6 largeurs (320, 390, 768, 1024, 1440, 1920). Console 0 erreur, 0 requête en échec. `scrollWidth` = largeur de fenêtre partout ; seul élément qui dépasse : `.hero__wrap` +2 px à 320 (R1-11). Cibles < 24 px : 0. Un `h1` par page.
- Liens : 6 pages, photo, favicon, sitemap-index et tous les `href` internes répondent 200 ; lien externe de Presse en `http://` répond 200.
- Noindex, mention « Maquette KYW, certaines données sont illustratives », un seul `kyw-footer__logo` : présents sur les 6 pages ; 0 tiret cadratin.
- QA-revue2 : LCP mobile 1420 ms (accueil), 660 ms (carte) ; CLS ≤ 0,002 sur l'accueil (0,071 desktop sur la carte, sous le seuil de gêne mais au-dessus de 0,05 : à surveiller) ; 679 Ko pour la page la plus lourde.

## Ce qui est bien (à ne pas casser)
1. Exactitude et sobriété du contenu : 80 plats, horaires, menus de groupes, 3 citations de Presse sans écart ; aucune donnée inventée.
2. Identité reprise de l'enseigne : marine et crème cohérents du hero au pied, un seul CTA rouge rempli par écran, plaque du hero soignée.
3. Technique propre : JSON-LD correct, 1 landmark `contentinfo`, 0 violation axe, 0 débordement, menu popover mobile et jour courant dans les horaires.
