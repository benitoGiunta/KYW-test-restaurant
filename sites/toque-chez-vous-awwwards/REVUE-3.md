# Revue awwwards · Toque & Chez Vous · passe 3
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : un site sombre et éditorial de chef privé, où un fil rose pointillé (le liseré de la veste) court au bord gauche, s'allume au fil de la lecture et s'arrête en 404 (« Le fil s'arrête ici. ») ; inchangée, REVISION-2 n'y a pas touché.

Scores /10
- Design 8 : planches du QA (accueil, carte) et capture 404 : titres romains à fort contraste, fil rose tenu, photos de plats et du chef bien cadrées ; carte encore dense (13 blocs répétitifs).
- Usabilité 8 : rail des formules focalisable et défilant aux flèches (390 px : scrollLeft 32 à 289, retour à 32), menu mobile conforme (ouverture dans le dialog, Échap ferme, focus rendu au bouton), 0 cible < 24 px à 390 px.
- Créativité 7,5 : une idée unique et cohérente sur 5 pages, mouvement au repos (couture qui court), transition « fil qui tire le noir » ; rien de neuf depuis la passe 2.
- Contenu 8 : faits recoupés au dossier (nom, adresse 13, Chaussée de Dinant 5530 Spontin, 0471 79 10 14, e-mail, Fillout, Facebook, Instagram, 2011, prix de pâtisserie, parcours, juillet 2025, 40 personnes, 25 €), 0 invention ; restes de finition en F3.
- Technique 8,5 : 20 cas (5 pages x 1440/768/390/360) à 0 erreur console, 0 requête en échec, 0 débordement, 0 violation axe ; LCP mobile CPU x4 + 4G entre 2116 et 2328 ms, CLS 0.

## Méthode et couverture
Fraîcheur : `dist/` (13:15) postérieur à `src/` et `public/` (`find -newer` vide) et à REVISION-2 (13:14) ; `git status` : `dist/` inchangé ; captures du QA (`.shots-toque-chez-vous-awwwards-revue3/`, 13:20) postérieures au dist, donc réutilisées. Planches lues : accueil (desktop + mobile) et carte (desktop + mobile) ; capture 404 réelle et rail à 390 px refaites par mes soins. Le QA ne couvre ni histoire ni reservation (1 page par segment) : mesurées par script. Serveur propre, port 4961, PID 12902, arrêté par `kill`.
Mesures maison (axe-core complet de node_modules après défilement par 300 px et 2,5 s de repos) : console, requêtes, statuts, `scrollWidth`, débordement hors rail, h1, nombre de `footer`, `.kyw-footer__logo`, `lang`, `robots`, mention KYW, 20 cas à 0 écart. Puis : rail à 4 largeurs, Tab x 45 sur 5 pages, cibles tactiles, menu, `prefers-reduced-motion` (0 texte masqué sur 4 pages), LCP/CLS en deux passes (CDP CPU x4, 4G), liens (5 internes en 200, 6 externes listés), extraction du texte du `dist/` confrontée à `donnees.json` et `dossier.md`.
Limites : hovers et transitions non remesurés (rapport QA, 7 cibles, 1 sans réaction) ; contrastes « à vérifier » d'axe non recomptés (0 violation après repos) ; FPS non remesuré.
Écarts du QA-revue3 écartés : (1) « 20 cibles < seuil en mobile » sur l'accueil et « 11 » sur la carte : le `report.json` donne `smallTargets` = 0 et ma mesure aussi (0 lien ou bouton < 24 px à 390 px) ; (2) violation `color-contrast` de la « 404 » : c'est la réponse brute de `serve.mjs`, la vraie `/404.html` donne 0 violation (note du pied `#55646a` sur `#f3f2ef`, ~5,4:1) ; (3) `keyboard.stuck` sur la carte : 13 arrêts distincts sur 45 Tab avec retour par le corps de page, le lien « 0471 79 10 14 » apparaît deux fois (bandeau puis pied), c'est un faux positif connu ; (4) « no robots.txt / no sitemap » : `sitemap-index.xml` et `sitemap-0.xml` existent dans `dist/` (robots non requis par la variante, noindex posé par balise).

## Vérification de chaque correction annoncée (REVISION-2)
| id | annonce | constat passe 3 |
|---|---|---|
| F0 | aucun | CONFIRMÉ : build OK, 0 erreur, 0 axe, 0 lien mort, 0 débordement, 0 invention |
| F1-1 | `tabindex/role=region/aria-label` déplacés du `<ul>` vers `<div class="wall__scroll">` | CONFIRMÉ : `dist/index.html` contient `<div class="wall__scroll" tabindex="0" role="region" aria-label="Les trois formules">` puis `<ul class="plain wall__strip">` sans rôle (3 `li` directs). Axe sur l'accueil à 1440, 768, 390 et 360 : 0 violation (plus de `listitem`, `aria-allowed-role`, `scrollable-region-focusable`). Focus au clavier : contour 2 px rose (`rgb(255, 92, 147)`), flèches : scrollLeft 45 à 563 (768), 32 à 289 (390), 32 à 267 (360), retour aux valeurs de départ. `scrollWidth` du document = fenêtre aux 4 largeurs ; à 1440 les trois cartes tiennent (`overflow: visible`, pas de défilement à faire) |
| F3-1/2/3 | non traités (hors liste) | CONFIRMÉ ouverts (voir F3 ci-dessous) |

## Findings (triés par gravité)
Aucun F0, F1 ni F2. Critères PUBLIABLE : build OK, 0 erreur console, 0 lien mort (5 internes), 0 fait faux, 0 invention non marquée, 0 débordement, 0 violation axe, mention + logo (un `.kyw-footer__logo` par page) + `noindex` sur les 5 pages.

**F3-1 · « Tarif sur devis » encore 13 fois sur `/carte/`** · `dist/carte/index.html` (13 occurrences, identique à la passe 2). Une phrase d'introduction suffit ; ne l'afficher qu'au premier bloc de chaque formule.
**F3-2 · « Mises en bouche (1) » (3) et « (2) » (5)** sur `/carte/` : écrire « 1 mise en bouche » / « 2 mises en bouche » (capture `d-04`/`m-02` de la carte : « Mises en bouche (2) »).
**F3-3 · Date en dur « Prochaine session mardi 8 décembre à 18h »** sur `/carte/` (donnée du dossier, pas une invention) : périmée dans une semaine ; la formuler « session de décembre » ou la marquer illustrative.
**F3-4 · Champs du formulaire mailto sans contour au focus** · `src/styles/base.css:185` (`outline: 0`, seul le trait inférieur de 1,5 px passe de `--c-line` à `--c-accent`). Visible mais discret ; ajouter un contour ou un trait de 2 px.
**F3-5 · Le lien-logo « Toque & Chez Vous » n'a aucune réaction au survol** (QA : `react: none` sur accueil et carte) ; un soulignement ou un changement du `&` suffirait.
**F3-6 · « Le chef revient vers vous » (reservation, intro)** : formulation de procédure légèrement au-delà du dossier (« menu sur mesure et devis détaillé ») ; à ramener à la phrase du dossier si l'on veut zéro écart.
Non retenu : « Le parcours » reste une liste de noms sans contenu (le dossier n'en dit pas plus, ne rien inventer) ; seconde carte du rail coupée à 390 px, voulu (indice de défilement).

## Ce qui est bien (à ne pas casser)
1. Le fil rose du bord gauche, ses états (allumé par la pointe, plafonné à 40 % en 404) et l'italique rose réservé au h1 d'accueil.
2. Le rail des formules : région focalisable et nommée, `ul` sémantique intact, défilement aux flèches et au toucher, document sans débordement à 4 largeurs.
3. Technique propre : 20 cas à 0 écart, LCP mobile ~2,1 à 2,3 s sans CLS sous CPU x4 + 4G, reduced-motion sans texte masqué, menu en dialog conforme, 404 designée (« Le fil s'arrête ici. ») avec retour accueil et menus.
