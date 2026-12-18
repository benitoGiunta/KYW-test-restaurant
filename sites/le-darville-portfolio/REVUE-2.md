# Revue portfolio · Le D'Arville · passe 2

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (inchangée depuis la passe 1) : une salle vert sapin et cuivre, façade en vigne vierge plein écran, chiffres monumentaux (73, 5, 200, 20) et un filet cuivre qui suit la lecture : la ferme en brique racontée comme une maison de table, sobre.

Scores /10
- Design 8 : hero 390 px (`cible2/home-390.png`) et réservation (`cible2/resa-final-390.png`) cohérents, palette tenue ; rien de cassé par la révision.
- Usabilité 7 : lien du logo sans nom accessible à 390 px sur les 7 pages (F1-1) et bande de galerie non atteignable au clavier (F2-1) ; sinon 0 débordement, « 28 € » corrigé.
- Créativité 7 : inchangé (signature filet + chiffre monumental ; réservation et histoire restent sages).
- Contenu 8 : les 4 corrections de texte tiennent, aucun fait faux, aucune invention, 0 tiret cadratin sur les 7 pages.
- Technique 8 : build OK (7 pages), 0 erreur console, 0 requête en échec, 0 lien mort (36 liens et ressources internes testés sur le dist) ; mais axe complet à 390 px montre 1 violation serious sur chaque page (F1-1).

## Vérification des corrections annoncées dans REVISION-1.md

| id | annoncé | constat | preuve |
|---|---|---|---|
| F1-1 | meta description sans « Bourguignon » | confirmé | `dist/.../histoire/index.html` : description « Estelle et Olivier, une ferme en brique du 19e siècle à Wierde… » ; les 2 occurrences restantes de « Bourguignon » concernent Olivier (nom du chef, `donnees.json` > equipe, présent dans le dossier) et la citation L'Avenir : conformes |
| F2-1 | « 28 € » ne se coupe plus | confirmé | `.menu__options strong{white-space:nowrap;flex-shrink:0}` dans le CSS du dist, `28&nbsp;€` dans le HTML ; `Range.getClientRects().length = 1` sur les 4 prix à 1440 et 390 ; captures `cible2/menu-options-1440.png` et `menu-options-390.png` (prix sur une ligne) |
| F2-2 | eyebrow de la réservation désambiguïsé | confirmé | texte du dist « Jeudi, vendredi et samedi soir ; vendredi, samedi et dimanche midi », rendu sur 2 lignes à 390 px (`cible2/resa-final-390.png`), cohérent avec le tableau des services |
| F2-3 | CTA de l'accueil vers `/menu/` | confirmé, correction partielle assumée | `href="/le-darville/portfolio/menu/"` sur « La carte et les menus » ; en revanche « La carte » reste sur `/menu/` et « Menus » sur `/carte/` (inchangé) : voir F2-3 ci-dessous |

Fraîcheur : dist régénéré à 08:49:54, captures du QA (08:52) postérieures, aucun fichier de `src/` ou `public/` plus récent que le dist (hors fichiers de la révision) : QA-revue2 réutilisé. Les 3 pages hors QA (histoire, Barabas, réservation) et la vraie `404.html` ont été mesurées par script maison (axe-core complet à 3 positions de défilement, 1440 et 390 px). Régression introduite par la révision : aucune.

## Findings (triés par gravité)

### F1 (majeur)
- **F1-1 · lien du logo sans nom accessible sous 26 rem · `src/styles/base.css:280` + `src/components/Header.astro:20`** : à 390 px, `.header__nom { display: none }` masque le seul texte du lien `.header__brand` (le « D » du cercle est `aria-hidden`), et l'`aria-label` a été retiré en phase 3 (ETAT.md : « axe 0 violation » mesuré à 1440 px seulement). Preuve : axe-core complet, `link-name` serious sur les 7 pages à 390 px (« Element does not have text that is visible to screen readers »), 0 à 1440 px. Un lecteur d'écran sur mobile entend « lien » sans nom. Correction : masquer visuellement le nom (classe `sr-only`, pas `display: none`) sous 26 rem, ou remettre `aria-label="Le D'Arville, accueil"` (le nom contient le texte visible à 1440 px, donc pas de `label-content-name-mismatch`).

### F2 (mineur)
- **F2-1 · bande de galerie non focusable · `src/styles/base.css:159` (`.galerie__bande`), accueil, 390 px** : `overflow-x: auto` sans contenu focusable : axe `scrollable-region-focusable` serious. Les photos débordent volontairement à droite (défilement horizontal tactile). Correction : `tabindex="0"`, `role="region"` et `aria-label="Galerie"` sur `.galerie__bande`.
- **F2-2 · filigrane « 20 » de la page La maison · `src/components/HeroPage.astro:9`** : axe `color-contrast` serious, 1,26:1 (#364538 sur #1b3730) à 1440 et 390 px. Le chiffre est décoratif (`aria-hidden`), donc sans incidence réelle, mais l'audit le compte. Correction : exprimer le filigrane par `opacity` sur un texte de la couleur du fond de page plutôt que par une couleur proche du fond, ou l'écarter par `role="presentation"` ; à défaut, le noter comme faux positif connu.
- **F2-3 · adresses de navigation inversées (reste de F2-3 passe 1)** : « La carte » → `/menu/`, « Menus » → `/carte/`. Aucun lien mort et le CTA de l'accueil est maintenant juste ; la confusion ne se voit que dans la barre d'adresse (noindex, maquette). Correction attendue si le temps le permet : permuter les deux dossiers de pages et les liens.

### F3 (finition, non traités par la révision, hors liste de passe)
- **F3-1** : « Découvrir la maison ↓ » du hero (`index.astro:30`) ancre `#prix` (menu à 73 €) ; libellé « Découvrir la carte » ou ancre vers la section maison.
- **F3-2** : bouton « Réserver sur Zenchef » vers `ledarville.be/reservation/` : libellé « Réserver en ligne ».
- **F3-3** : `openingHoursSpecification` du JSON-LD (accueil) porte les heures illustratives 12:00-14:00 / 19:00-21:00 sans marquage.
- **F3-4** : `photos/hero-facade.webp` (494 Ko) et `chap-terrasse-1200.webp` (367 Ko) au-dessus de 300 Ko ; LCP mobile reste à 1340 ms.
- **F3-5** : anneau du curseur figé en haut à gauche avant tout mouvement (passe 1) : non remesuré ici, mon sélecteur n'a trouvé aucun élément `curseur` dans le DOM de `/menu/` ; à recontrôler sur capture de l'accueil.
- **F3-6** : filigrane « 20 » derrière le titre en mobile et portrait du couple cadré serré (passe 1).
- **F3-7** : « Restaurant sélectionné » (Michelin) plus affirmatif que la donnée « à confirmer ».
- **F3-8** : axe `region` moderate (7 nœuds par page, dont `.footer__nom`) : contenu du pied de page hors landmark ; à loger dans un `<footer>`/`role=contentinfo` du site.

### Faux positifs écartés (ne pas corriger)
- WARN d'audit « pas de robots.txt / sitemap » : présents dans `dist/le-darville/portfolio/` (robots.txt, sitemap-index.xml, sitemap-0.xml).
- Violation axe `color-contrast` de la « 404 » du QA (4,36:1) : réponse brute de `serve.mjs`, pas la vraie `404.html` du site (mesurée : 0 violation serious à 1440, `link-name` seul à 390 comme les autres pages).
- WARN « phrase répétée 2 fois, 12:00 à 14:00, 19:00 à 21:00 » sur la réservation : deux jours (vendredi, samedi) ayant les mêmes services dans le tableau.
- `.galerie__item` dépassant la fenêtre à 390 px : bande à défilement horizontal voulue (`scrollWidth = innerWidth`, 0 débordement de page).
- Bande noire en haut de mes premières captures `cible2/home-390.png` et `reservation-390.png` : artefact (page rechargée dans le même contexte, position de défilement/rideau) ; refaite en contexte neuf : en-tête visible, logo et menu présents (`resa-final-390.png`).
- `noindex, nofollow` sur les 7 pages : conforme au prompt de production.

## Contrôles passés
- Build OK (QA-revue2 exit 0, 7 pages). 0 erreur console et 0 requête en échec sur 7 pages x 2 largeurs.
- 0 débordement horizontal (`scrollWidth - innerWidth = 0` partout, enfants hors fenêtre mesurés : seule la galerie voulue).
- Un seul `h1`, `lang="fr"`, `<title>` unique par page, `noindex`, mention « Maquette KYW, certaines données sont illustratives », un seul `.kyw-footer__logo` : présents sur les 7 pages, y compris la vraie 404.
- 0 tiret cadratin dans le texte visible ; 0 lien interne mort (dist).
- Performances (reprises de QA-revue2, non remesurées) : LCP mobile 1340 ms accueil, CLS 0 à 0,019.

## Ce qui est bien (à ne pas casser à la révision)
1. Le hero plein écran sur la façade en vigne vierge avec un seul CTA plein, composition mobile pensée.
2. La carte : lignes pointillées, prix en display, encart « Les menus » désormais propre (« 28 € » insécable).
3. L'en-tête mobile (cercle « D », « Menu », « Réserver ») et la page réservation, lisibles et sobres à 390 px.

## Notes de méthode
- Serveur propre sur le port 4763, arrêté par `kill` du PID noté (1889). Scripts maison dans le scratchpad (`r2-*.mjs`). Captures ciblées dans `.shots-le-darville-portfolio-revue2/cible2/`.
- Contraste des 20 nœuds « à vérifier » de l'accueil non rejoué (aucun texte illisible repéré en lecture des captures de la passe 1).
