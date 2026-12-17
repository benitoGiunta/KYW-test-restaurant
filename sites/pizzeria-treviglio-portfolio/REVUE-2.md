# Revue portfolio · Pizzeria Treviglio · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (inchangée depuis la passe 1) : four à bois sombre et braise (bandeau « C'est ouvert » en tête, pizza qui « lève » au défilement, titres condensés crème sur brun), puis une carte claire très lisible.

Méthode : dist (20:45) postérieur à `src/` et `public/` (`find -newer` vide), captures et QA-revue2 (20:45 à 20:51) postérieurs au dist, donc réutilisés ; planche accueil relue (bureau et mobile) ; script maison (axe-core complet de node_modules, console, requêtes, débordement, cibles, balises, JSON-LD, 7 pages dont `404.html` réel x 1440/390/320 = 21 cas), script ciblé (30 Tab, manifeste, levée à 3 positions de défilement, nav à 320/360/390/412/768 sur 3 pages, images de /pizzas/, reduced-motion), grep du `dist/`. Serveur propre sur 4795, arrêté par `kill 17538`.

Scores /10 :
- Design 7,5 : la scène « levée » est désormais proportionnée (608 x 608 centrée, titre « TREVIGLIO » qui chevauche la photo) au lieu d'une photo plein écran ; la source de 300 px reste visiblement molle à 608 px.
- Usabilité 8 : 0 arrêt Tab `aria-hidden` (4 avant), nav entière à 320 px (`scrollWidth` = `clientWidth` = 288), 0 cible < 24 px sur 21 cas.
- Créativité 7 : scène « la pizza lève » et statut vivant intacts ; pages intérieures plus sobres sans eyebrow (4 sur 5).
- Contenu 8,5 : faute « pizze » et phrase « Au cœur de la salle » disparues du `dist/` (0 occurrence), 68 plats inchangés depuis la passe 1, aucune invention.
- Technique 9 : 21 cas axe à 0 violation (plus de `aria-hidden-focus`, `aria-prohibited-attr`, `landmark-no-duplicate-contentinfo`, `region`), 0 erreur console, 0 requête en échec, 0 débordement, LCP mobile 1,1 s, CLS 0,001 (QA).

## Vérification des corrections annoncées par REVISION-1.md
| id | annoncé | constat | statut |
|---|---|---|---|
| F1-1 | manifeste en `data-reveal="up"`, plus de SplitText | `<p>` sans `aria-label`, sans ancêtre `aria-hidden`, 2 liens entiers (« pizzas au four à bois », « à emporter ») ; 40 Tab : 0 arrêt `[ARIA-HIDDEN]` ; axe 0 sur 7 pages x 3 largeurs | confirmé |
| F1-2 | levée bornée à 38 rem, hero à 44 rem, figure /pizzas/ à 40 rem | `.levee__media` 608 x 608 à 1440 et constant à 25, 60, 90 % du défilement (`d-03-scroll`, `levee-60.png`) ; hero 704 x 306 ; /pizzas/ 640 x 512 (le four 896 x 470 en bas de page) ; mais source 300 px agrandie ~2x : pâte et ragù restent granuleux | confirmé en partie : taille proportionnée, netteté non réglée (F2-A) |
| F2-1 | `.fin` devenu `<section aria-label>` | 1 seul `<footer>` par page (7 pages), axe `landmark-no-duplicate-contentinfo` et `region` : 0 | confirmé |
| F2-2 | « les pizzas » | `404.html` : « les pizzas », 0 « pizze, » | confirmé |
| F2-3 | « Un four à bois cuit les pizzas. » | `histoire` : phrase présente, 0 « Au cœur de la salle » | confirmé |
| F2-4 | eyebrow retiré sur carte, pizzas, réservation, à emporter | 0 `eyebrow` sur ces 4 pages, 1 sur /histoire/ (voulu) ; l'accueil garde 4 usages d'étiquettes (adresse du hero, 3 libellés de service) qui ne surmontent pas un titre | confirmé |
| F2-5 | nav sans débordement sous 26 rem | 320 : sw 288 = cw 288, dernier lien finit à x = 304 ; 360 : 328 = 328 ; 390, 412 OK ; identique sur accueil, carte, 404 ; corps 10,9 px (lisible mais petit) | confirmé |

Critères PUBLIABLE : build OK (QA-revue2 : exit 0, 7 pages), 0 erreur console, 0 requête en échec, 0 lien mort (liens internes et externes inchangés depuis la passe 1, aucun 404 en réponse), 0 fait faux, 0 invention non marquée, 0 débordement (scrollWidth = fenêtre à 1440, 390, 320), 0 violation axe, mention « Maquette KYW… », 1 logo KYW, `noindex, nofollow` sur 7 pages sur 7. Aucun F0, aucun F1.

## Findings (restants, aucun bloquant)

### F2
- **F2-A · Netteté de la levée** : `pizza-ragu.webp` (source client 300 px, `img` 651 x 651 dans un cadre de 608) reste granuleuse à 1440 (`levee-60.png`). Hypothèse de la révision acceptée (pas de photo libre en passe ciblée). Correction : à la prochaine passe, réduire la boîte à ~28 rem ou ajouter le grain CSS déjà présent (`filter`) plus marqué ; à défaut, accepter comme limite des données client.

### F3
- **F3-1 · Typographie française** (non traité, hors liste) : espaces simples avant `:` `!` `?` et « nn € » sans U+00A0 (36 et 74 en passe 1) ; apostrophes droites. Visible en mobile (ligne de la Caprese commençant par « : »).
- **F3-2 · Attribution d'avis répétée** x3 sur l'accueil (WARN audit), et eyebrow « Exemple d'avis » sur chaque avis marqué `placeholder`.
- **F3-3 · Bandeau mobile** : en-tête de 106 px sur 844 (12,5 %), fixe pendant tout le défilement.
- **F3-4 · Loader / `og.jpg`** : loader mobile à la limite (2 556 ms en passe 1), `og.jpg` en sans-serif système ; non retouchés.
- **F3-5 · Légende de la levée en reduced-motion** : 1 nœud de texte sous 0,3 d'opacité (`p.levee__legende`) mesuré après défilement complet ; `--p` pilote le fondu, à confirmer (probablement l'état de fin de scène) ; contenu lisible dans la capture `m-02-scroll`.
- **F3-6 · Photo du hero** : `img` finit à x = 1441 pour une fenêtre de 1440 (parent `overflow: clip`, 0 effet visible).
- Rappel F3 de la passe 1 non repris : « Ce qui nous anime » et vignettes de « Les signatures » (2 sur 5), non touchés.

### Faux positifs à ne pas corriger
- QA-revue2 : violation `color-contrast` de la « 404 » (4,36:1 sur `.kyw-footer__note`) = réponse brute de `serve.mjs` ; le vrai `404.html` donne 0 violation axe aux 3 largeurs. Cible 128 x 20 « la page d'accueil » : lien en ligne exempté (WCAG 2.5.8) et absent à 1440/390/320 sur `404.html`.
- « pas de robots.txt / sitemap » : présents dans `dist/`.
- 27 à 41 « à vérifier » de contraste (axe `incomplete`) : texte sur photo/fondu, 0 réel (mesure par nœud de la passe 1).
- Éléments « hors fenêtre » : piste du marquee (voulue, défilante), image du hero (1 px, clippée).

## Ce qui est bien (à ne pas casser)
1. Statut vivant et horaires exacts (JSON-LD `Restaurant` : 12 plages, adresse, téléphone) ; 68 plats identiques aux données client.
2. Scène « la pizza lève » conservée et désormais contenue, manifeste à liens entiers accessibles au clavier et aux lecteurs d'écran.
3. Pages intérieures sans eyebrow répétitif, nav complète à 320 px, un seul pied KYW par page, 404 designée « Four éteint ».
