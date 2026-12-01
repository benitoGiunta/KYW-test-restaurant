# Revue legacy · Yangguofu Malatang Namur · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un menu de rue chinois sur fond brun prune et orange de marque, dont le prix au poids (3,49 € / 100 g) est posé comme un ticket de pesée sur la photo du bol ; sobre, lisible, bien rangé, à deux pages (accueil, contact).

Scores /10 :
- design 7 : palette cohérente avec le logo (brun, crème, orange, filets or), titres Yeseva One, ticket de prix lisible sur `d-01-hero.png` ; bandes de photos fortes (`d-06-scroll.png`), mais la page reste une pile de rangées sans second geste (sections 4 cartes + table + tableau d'horaires).
- usabilité 8 : 12 arrêts clavier cohérents (Tab : lien d'évitement, tel, logo, nav, CTA), burger 44 x 44 qui ouvre, se ferme à Échap et au clic sur un lien (mesuré à 390 px), curseur de pesée fonctionnel (400 g = 13,96 €, 1000 g = 34,90 €), « Aujourd'hui » correct sous horloge Bruxelles (dimanche et lundi testés).
- créativité 6 : le ticket de pesée et le curseur « Estimez votre bol » sont la bonne idée ; le reste (trois glyphes en rangées, grille 4, table de sauces) est un gabarit de carte de restaurant propre mais attendu.
- contenu 8 : texte repris du site client et de `donnees.json` sans écart (4 bouillons, 6 sauces, 3,49 €, 400 g, adresse, 081 60 08 89, horaires lundi-samedi) ; dimanche marqué « à confirmer » ; alt des photos conformes au champ `sujet` de `photos/index.json` ; aucun filler, vouvoiement.
- technique 7 : build OK, 0 erreur console sur l'accueil, 0 débordement de 320 à 1440 px, LCP mobile 904 ms, CLS 0,001, `noindex`, mention et logo KYW présents ; mais 404 sans page dédiée, pas de JSON-LD et un landmark dupliqué.

Méthode : captures et audit du QA-revue1 (dist 21:14, captures 21:17-21:20, aucun `src/` plus récent : réutilisés) ; planche et 6 captures de fenêtre lues (`home/planche.png`, `d-01`, `d-02`, `d-03`, `d-04`, `d-05`, `d-06`, `yang-guo-fu-item/d-01`) ; texte extrait du `dist/` et confronté à `donnees.json`, `dossier.md`, `site-actuel/page.html` ; script maison (axe-core de `node_modules`, console, débordement, mots coupés, cibles, balises, 2 pages x 5 largeurs : 1440, 1024, 768, 390, 320), menu mobile, reduced-motion, sans JS, horloge. Pas de revue de performance sous CPU x4 : le LCP du QA (904 ms) est très en dessous du seuil.

## Findings (triés par gravité)

### F1 majeur
- **R1-01 · Pas de `404.html` dans `dist/yang-guo-fu/legacy/`** (66 autres sites legacy en ont une). `vercel.json:9` redirige toute URL inconnue sous `/yang-guo-fu/legacy/` vers `/yang-guo-fu/legacy/404.html`, qui n'existe pas : le visiteur tombe sur la 404 générique du dépôt, sans nav ni pied de page du site ; `src/pages/` ne contient que `index.astro` et `contact/` (pas de `404.astro`). La « 404 » capturée par le QA est la réponse brute de `serve.mjs` : elle ne prouve rien, mais l'absence du fichier se vérifie par `ls dist/yang-guo-fu/legacy` (la 404 générique du QA signale aussi 1 violation `color-contrast` sur `.kyw-footer__note`, 4,36:1, qui ne vient pas du site). Correction : créer `src/pages/404.astro` (modèle : `sites/le-ponti-2-legacy/src/pages/404.astro`), même chrome, un titre, un lien vers l'accueil et vers « Commande en ligne », `noindex`, mention KYW ; vérifier que le build écrit `dist/yang-guo-fu/legacy/404.html`.

### F2 mineur
- **R1-02 · Aucun JSON-LD** (`grep -c ld+json` : 0 sur `index.html` et `contact/index.html`). Le prompt § C attend un `Restaurant` avec adresse et horaires. Correction : un bloc `application/ld+json` dans `src/layouts/Base.astro` (head) : `@type Restaurant`, nom « Yangguofu Malatang Namur », adresse Rue Saint-Jacques 30, 5000 Namur, `telephone` +3281600889, `openingHoursSpecification` lundi-samedi 12:00-15:00 et 18:00-22:00 seulement (dimanche absent : non prouvé), pas de `aggregateRating`.
- **R1-03 · `landmark-no-duplicate-contentinfo` (moderate) sur les 2 pages, 5 largeurs** : le pied du site et le `kyw-footer` sont deux `<footer>` de premier niveau (`footers=2`). Absent du QA (axe à 1440 px sans cet identifiant). Correction : passer le pied du site (`src/components/Pied.astro`) en `<div>` ou `<section aria-label="Coordonnées">`, sans toucher à `packages/kyw-footer` ; contrôler que le contenu ne tombe pas en `region`.
- **R1-04 · Contact : erreurs console et requêtes en échec** (QA : 78 réponses 403 ; mesure ici : 7 à 13 selon la largeur, uniquement des 403 de tuiles de l'iframe Google Maps, `contact/index.html`, `d-01-hero.png` de `yang-guo-fu-item` : « Sorry, we have no imagery here »). L'`iframe` est celle du site client (`pb=…2539.7046…`, présente dans `site-actuel/pages/contact/page.html`) et l'échec vient très probablement du proxy du bac à sable : non prouvé en réel. À rejuger sur le déploiement ; si les tuiles se chargent, classer sans suite. Dans tous les cas, l'iframe a déjà `title`, `loading="lazy"`.
- **R1-05 · Horaires identiques répétés 6 fois par page** (« 12:00 à 15:00 et 18:00 à 22:00 », audit WARN, accueil et contact), plus téléphone et « Commande en ligne » répétés 5 fois sur l'accueil (haut, héros, burger, horaires, pied). Lecture lourde sans gain d'information. Correction : une ligne « Du lundi au samedi, 12:00 à 15:00 et 18:00 à 22:00 » + « Dimanche : à confirmer » (en gardant le surlignage du jour courant : `aria-current` sur la ligne regroupée), ou grouper lundi-samedi dans un seul `<tr>`.
- **R1-06 · Pas de `robots.txt`** dans `dist/yang-guo-fu/legacy/` (sitemap présent, `noindex` posé : sans conséquence pour l'indexation, mais incohérent avec les autres sites). Correction : émettre un `robots.txt` `Disallow: /` ou retirer le sitemap ; le WARN de l'audit « pas de sitemap » est un faux positif (présent).

### F3 finition
- **R1-07 · Pictogramme de piment de la 1re carte** (`Bouillons.astro`) : « Léger, moyen ou extra épicé » est dessiné avec trois barres pleines (`d-04-scroll.png`), ce qui lit « extra épicé » seulement ; les deux autres cartes montrent 1 barre sur 3. Correction : trois barres en contour (niveau au choix) ou texte seul.
- **R1-08 · Lien « EN » en 23 x 44 px** (< 24 px de large) à 1440 et 1024 px (aussi le seul « petit » du QA). Correction : `min-width: 24px` ou padding horizontal de 4 px.
- **R1-09 · 320 px : « Recommandations » coupé en deux lignes** dans le h2 de la section bouillons (mesure par rectangles de mots) ; sans conséquence à 360 px et plus (aucun h2/h3 qui déborde à 360). Correction : `font-size` du h2 plus petit sous 22 rem ou `hyphens: manual` avec `&shy;`.
- **R1-10 · Dossier Google Maps** : l'iframe affiche la fiche Google (« 4,2 ★ (89) ») qui est une donnée de tiers non reprise par le dossier (Google : inconnu). Elle vient de l'embed du client et n'est pas du texte du site ; à signaler à la mise en ligne, pas à corriger.
- **R1-11 · Polices** : audit WARN, 4 fichiers TTF/OTF et 376 Ko de polices ; Yeseva One, Archivo et Archivo Narrow viennent de Google Fonts (non préchargées) et le sous-ensemble `text=` du chinois est bien posé. Gain possible : passer le TTF du pied KYW en woff2 (hors périmètre du site).

### Écartés (faux positifs ou conformes au prompt)
- `sloplint --render` : lancé sur `dist/` en `file://`, la feuille de style (`/yang-guo-fu/legacy/_astro/…`) ne se charge pas, d'où « hero ends at 267px », « image that does not load », « no :focus-visible », « no overflow-x: clip » : tous réfutés par le CSS source (`base.css:2` overflow-x clip, `base.css:6` focus-visible, `page.css:19`+ :active) et par les mesures navigateur sur serveur HTTP. Les `.hallmark/` créés dans `dist/yang-guo-fu/legacy/` ont été supprimés. Seule remarque retenue : 455 mots visibles à l'accueil (limite de 450) et h2 de section à 24 px sous un h1 de 32 px : lecture, pas défaut.
- `skipLinkFirst: false` : le lien d'évitement est bien le 1er arrêt Tab.
- Hôtes `fonts.googleapis.com` / `fonts.gstatic.com` : `preconnect`, pas des liens morts. `https://yangguofubelgium.be/online_order/` répond 302 (réponse du site client, destination non vérifiable depuis ici).
- « Dimanche : horaire à confirmer » visible : conforme au dossier (`dimanche: null`) ; pas une invention.
- Titres de rubriques, noms de sauces : reformulations fidèles aux noms du site (« Aigre et épicé » pour « Aigre & épicé », « Pour le bouillon de tomates » pour « Spécialement pour le bouillon à la tomate ») ; sens inchangé, `donnees.json` donne les noms exacts.

### Contrôles à 0 (preuves)
- Faits : nom, adresse, téléphone, 3,49 € / 100 g, 400 g, 4 bouillons dont 2 vegan, 6 sauces et leurs compositions, horaires : 0 écart avec `donnees.json` ; 0 donnée inventée (aucun avis, aucune histoire, aucune équipe, aucun e-mail, aucun réseau).
- Liens : 9 URL internes, toutes sous `/yang-guo-fu/legacy/` (ancres `#bouillons`, `#horaires`, `contact/`) ; liens externes vers `yangguofubelgium.be` (accueil FR 200, EN 200, commande 302), `tel:+3281600889`, `kyngroup.be` ; aucun lien `/kyw/…` ou `/photos/…` sans préfixe.
- Écran : `scrollWidth = clientWidth` sur 2 pages x 5 largeurs ; `h1` unique ; `lang="fr"` ; `noindex` ; mention « Maquette KYW, certaines données sont illustratives » ; 1 logo KYW ; reduced-motion et sans JS : 0 bloc masqué.
- Axe complet : seule violation = R1-03 (moderate) ; 0 critique, 0 serious sur les 2 pages.

## Ce qui est bien (à ne pas casser à la révision)
1. Le ticket de pesée « 3,49 € / 100 g » sur le bol et le curseur « Estimez votre bol » (calcul exact, libellé « Estimation illustrative, hors boissons », contrôle libellé, fonctionne sans JS : bloc `hidden` levé par script).
2. Fidélité au dossier : photos associées aux bonnes cartes (`dishes1` à `dishes4`), alt tirés du champ `sujet`, dimanche laissé « à confirmer », aucun avis ni chiffre inventé, caractères chinois du client conservés.
3. Mobile pensé (burger 44 px avec feuille popover, CTA pleine largeur, adresse et téléphone en haut, 0 débordement à 320 px) et chrome sobre : un seul bouton orange par écran de commande, nav à 4 liens + EN.

## Hypothèses
- Le numéro affiché est celui du site client (081 60 08 89), pas celui de `restaurants.json`, conforme au dossier.
- Les 403 de Google Maps sont attribués au bac à sable sans preuve contraire ; si le déploiement montre la carte, R1-04 tombe.
- Aucun chiffre de performance relancé : LCP, CLS et chargement repris du QA-revue1 (même `dist/`).
