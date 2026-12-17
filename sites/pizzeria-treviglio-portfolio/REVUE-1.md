# Revue portfolio · Pizzeria Treviglio · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un site de four à bois sombre et braise (bandeau « C'est ouvert / prochain service » en tête, pizza qui « lève » en plein écran au défilement, titres condensés crème sur brun), puis une carte claire très lisible ; l'idée tient, mais elle repose sur des photos client de 300 px.

Méthode : build et captures du QA (QA-revue1.md, planches home/carte/404) relus ; le QA ne couvrait que 3 pages sur 7, donc script maison (axe-core complet de node_modules, console, requêtes, débordement, balises, contraste par nœud, 7 pages x 1440/390), horloges `page.clock` (13 instants), Tab, reduced-motion, nav à 5 largeurs, extraction du texte de `dist/` confrontée à `donnees.json` (68 plats : 0 écart de prix, 0 écart de description). Dist (20:18) postérieur à `src/` (`find -newer` vide), donc réutilisé tel quel.

Scores /10 :
- Design 7 : direction nette (brun, crème, tomate, Bebas-like condensé + serif), hiérarchie claire ; une grande scène (levée) montre une photo 300 px à 1440 x 900.
- Usabilité 7 : horaires, téléphone et réservation à un clic sur chaque page, statut ouvert/fermé exact sur 13 horloges ; nav sans burger rognée à 320 px, 4 arrêts clavier cachés aux lecteurs d'écran.
- Créativité 7 : scène « la pizza lève » et statut vivant sont propres au lieu ; eyebrow au-dessus de chaque h1 et pages intérieures très standard.
- Contenu 8 : 68 plats exacts, aucun chiffre, titre ou récompense inventé, absences avouées (« à confirmer auprès du restaurant ») ; une phrase non sourcée, une faute.
- Technique 8 : 0 erreur console, 0 requête en échec, 0 débordement, LCP mobile 1,1 s, CLS 0,001, JSON-LD Restaurant complet (adresse, 12 plages d'horaires), mais 1 règle axe « serious » sur l'accueil.

## Findings

Aucun F0 : build OK, 0 erreur console, 0 lien mort (liens internes `/pizzeria-treviglio/portfolio/...` tous 200, externes conformes à `donnees.json`), mention + logo KYW + noindex sur les 7 pages, 0 fait faux, 0 invention non marquée.

### F1 (majeurs)
- **F1-1 · Liens focalisables dans des masques `aria-hidden` (accueil)**. Preuve : axe `aria-hidden-focus` (serious, 4 nœuds, `.split-line-mask[aria-hidden]`) et `aria-prohibited-attr` (serious, `p[data-split="lines"]` porte `aria-label`) à 1440 et 390 px ; 30 Tab : après « Descendre vers le four », 4 arrêts « pizzas au », « four à bois », « à », « emporter » marqués `[ARIA-HIDDEN]` (2 liens du manifeste coupés en 4 par SplitText). Un utilisateur de lecteur d'écran tombe sur des liens muets ; la cible « à » mesure 18 x 34 px (QA : cible petite mobile). Correction : dans `index.astro`, ne pas passer les liens du manifeste à SplitText (laisser les 2 liens entiers hors du découpage par lignes, ou `aria: false` et retirer `aria-hidden` des masques qui contiennent un lien) ; retirer l'`aria-label` posé sur le `<p>`.
- **F1-2 · Photos de 300 px agrandies en plein écran**. Preuve : `pizza-ragu.webp` (source client 300 px, `photos/index.json`) rendue à 1440 x 900 dans la scène « levée » (capture d'élément `d-03-scroll.png` : pâte et ragù pixellisés, bords flous) ; `pizzas-four.webp` à 1468 x 312 en bas du hero et 1375 x 512 sur /pizzas/ (ratio de grossissement mesuré 1,6 à 4,8). C'est le premier écran et le moment fort du site. Correction : cadrer la scène à une taille proportionnée à la source (colonne de ~600 px, `object-fit: cover` sur une boîte plus petite) ou ajouter un grain/tramage CSS assumé ; remplacer par des photos libres marquées `placeholder` comme le prévoit le dossier (« Les agents de production complètent avec des photos libres… ») ; à défaut, ne pas faire de la photo le plein cadre du hero.

### F2 (mineurs)
- **F2-1 · `landmark-no-duplicate-contentinfo`** (moderate) sur les 7 pages : le pied `.fin` et le pied `kyw-footer` sont deux `<footer>` de premier niveau. Correction : `role="presentation"`/`<div>` pour le pied du site, ou un seul `<footer>` englobant ; garder le bandeau clair du paquet (leçon commun).
- **F2-2 · Faute d'orthographe** : « la carte, les pizze, l'histoire de la maison » (`src/pages/404.astro:12`, visible sur `404.html`). Correction : « les pizzas ».
- **F2-3 · Phrase non sourcée** : « Au cœur de la salle, un four à bois cuit les pizzas. » (`histoire.astro`). Le dossier prouve un four à bois et une photo de salle, pas son emplacement. Correction : « Un four à bois cuit les pizzas. »
- **F2-4 · Eyebrow au-dessus de chaque h1** (« LA CARTE », « PIZZERIA », « LA MAISON », « À EMPORTER », « RÉSERVER ») sur les 5 pages intérieures (captures desktop et mobile) : marqueur AI slop, redondant avec le lien actif de la nav. Correction : supprimer ou varier sur au moins 3 pages.
- **F2-5 · Nav sans burger rognée à 320 et 360 px** : `nav.scrollWidth` 333 pour `clientWidth` 288 (320) et 328 (360) ; « Réserver » finit à x = 349 sur une fenêtre de 320 (pas de débordement de page). Correction : réduire l'espacement ou le corps de la nav sous 26 rem, ou passer la nav sur deux lignes.

### F3 (finitions)
- **F3-1 · Typographie française** : 36 espaces simples avant « : » « ! » « ? » et 74 prix « 15 € » sans U+00A0 (grep sur `dist/`). Visible : sur /carte/ mobile, la ligne de Caprese commence par « : belles tranches ». Correction : U+00A0 (ou U+202F) avant `: ; ! ?` et dans « nn € » ; apostrophes droites (37) à passer en U+2019.
- **F3-2 · Attribution d'avis répétée** : « Un client, avis affiché sur le site de la pizzeria » x3 sur l'accueil (WARN audit « sentence repeated »). Avis fidèles au dossier (6 extraits, prénom + initiale volontairement retirés) ; varier ou regrouper l'attribution en une ligne de section.
- **F3-3 · Bandeau mobile** : l'en-tête fait 106 px sur 844 (12,5 %) avec nav sur 2e ligne, il reste fixe pendant tout le défilement. Correction : le réduire au défilement.
- **F3-4 · Loader** mobile throttlé : 2 556 ms (seuil 2,6 s), à raccourcir par marge.
- **F3-5 · `og.jpg`** : texte composé en sans-serif système (pas la police du site) sur photo floue ; refaire avec la police du site.
- **F3-6 · « Ce qui nous anime »** (histoire) : intertitre de remplissage et « nous » alors que le texte est à la troisième personne ; 3 puces de même poids.
- **F3-7 · « Les signatures »** : seules 2 cartes sur 5 ont une vignette (Ragù, Gamberi) ; équilibrer ou retirer les deux.

### Faux positifs du QA à ne pas corriger
- « pas de robots.txt / sitemap » : présents (`robots.txt`, `sitemap-index.xml`, 200) ; `Disallow: /` conforme au prompt.
- Contraste 1,00 de `.levee__legende` : légende pilotée par `--p` (fondu), mesurée à 8,7:1 sur `d-02-scroll.png`.
- 404 du QA = réponse brute de `serve.mjs` ; `404.html` réel : lang, title, h1 « Four éteint », noindex, JSON-LD, 0 violation axe hors pied dupliqué ; le contraste de 4,36:1 du QA sur `.kyw-footer__note` n'est plus reproduit (corrigé au commit « contraste pied »).
- 41 « à vérifier » de contraste axe : 0 réel à la mesure par nœud (canvas 1x1, opacité cumulée) après défilement.
- Cibles « la page d'accueil » 128 x 20 de la 404 : lien en ligne dans un paragraphe (exempté WCAG 2.5.8).

## Ce qui est bien (à ne pas casser à la révision)
1. Statut vivant exact : « C'est ouvert jusqu'à 22:00 » / « Prochain service mar. 12:00, dans 23 h 59 » juste sur 13 horloges (lundi, mardi 22 h 30, jeudi 22 h 30, vendredi et samedi jusqu'à 23 h, dimanche soir) ; JSON-LD aligné sur les horaires du dossier.
2. Données irréprochables : 68 plats, prix et descriptions identiques à `donnees.json` ; alt des photos pris tels quels du champ `sujet` ; aucune histoire, année, nom de chef ou récompense inventés ; manques annoncés honnêtement (livraison « à confirmer »).
3. Pages intérieures lisibles et rapides : 0 débordement à 390 et 1440, titres sans coupure, LCP mobile 1,1 s, CLS 0,001, reduced-motion sans contenu caché (0 nœud à opacité < 0,3), 404 designée (« Four éteint »).
