# Revue portfolio · Yangguofu Malatang Namur (yang-guo-fu) · passe 1

Verdict : A_CORRIGER (0 F0, 3 F1, 6 F2, 4 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une affiche de rue sérigraphiée (aplats orange, jaune, vert, titres géants en Archivo large) où un bol dessiné se remplit couche par couche jusqu'au prix, « 3,49 € les 100 g ».

Fraîcheur : `dist/` (21:07:57) postérieur à `src/` (aucun fichier plus récent) ; captures du QA (21:08 à 21:14) postérieures au dist, donc réutilisées. Le QA ne couvrait que accueil, carte et 404 brute (réponse du serveur) : `/malatang/`, `/venir/` et le vrai `404.html` ont été mesurés à part (5 pages x 4 largeurs : 1440, 1024, 768, 390). Faux positifs du QA : « pas de robots.txt / sitemap » (présents dans `dist/`, robots.txt = `Disallow: /`), « 404 » = réponse brute de serve.mjs.

## Scores /10
- Design 8 : identité forte et cohérente (affiche, Archivo étiré, trois aplats, ombres décalées, bol dessiné), pas de crème-terracotta par défaut ; retire un point pour les cartes d'horaires démesurées (`12h00 → 15h00 18h00 → 22h00` sur quatre lignes) et la carte « Dimanche » vide en hauteur.
- Usabilité 6 : le jeudi disparaît des horaires entre 1024 et 1440 px, la 4e étape est coupée, le prix s'affiche « ,49 € » pendant presque toute la scène ; menu burger et liens OK (14 liens, 0 mort).
- Créativité 8 : signature « ça s'empile » (couches du bol, liste qui s'allume, prix qui claque), bande défilante, 404 « Affiche arrachée ».
- Contenu 8 : 0 fait faux, 0 invention (voir B), sections sans matière retirées au lieu d'être inventées ; deux nuances d'étiquette (« végé »).
- Technique 6 : build OK, 0 erreur console, 0 requête en échec, CLS ≤ 0,03, 1,4 Mo ; mais débordements masqués par `overflow-x: clip`, violations axe serious (contraste, aria-prohibited-attr) et loader mobile à 4,2 s.

## Findings

### F1 (majeurs)

**F1-1 · Horaires : la carte du jeudi est hors écran entre 1024 et 1440 px (accueil et `/venir/`).**
Preuve : `.horaires { grid-template-columns: repeat(4, 1fr) }` (`src/styles/base.css:185`) ; le `1fr` n'est pas borné (`minmax(auto, 1fr)`) et « 12h00 » en police géante impose la largeur minimale. Mesure à 1440 px : grille de 1392 px, `scrollWidth` 1612, carte « jeudi » de x = 1251 à 1636 ; à 1280 px : 1165 à 1521 ; à 1024 px (4 colonnes encore actives, media query à 1023 px) : 1027 à 1338. `scrollWidth` de la page = fenêtre (`overflow-x: clip` sur body), donc ni audit ni axe ne le voient. Capture `home/d-04-scroll.png` : « JEU 12h… » tronquée au bord. À 1920 px : 0 débordement. Le jeudi est une information client essentielle.
Correction : `repeat(4, minmax(0, 1fr))` et réduire la taille des heures (clamp sur la largeur de carte, ou heures sur 2 lignes « 12h00 → 15h00 » / « 18h00 → 22h00 » sans retour avant la flèche), ou passer à 2 colonnes sous 1440 px ; revérifier 1024, 1280, 1440, 1536 sur l'accueil et `/venir/`.

**F1-2 · La 4e étape « Votre sauce » est coupée à droite (accueil et `/carte/`, 1280 et 1440 px).**
Preuve : mesure `getBoundingClientRect` : `<li>` « Votre sauce » de x = 1212 à 1520 à 1440 px (fenêtre 1440), de 1191 à 1494 à 1280 px ; `strong`/`p` de 1314 à 1494 : le texte « Préparez votre sauce, six compositions sont proposées » est hors fenêtre. Capture `yang-guo-fu-item/planche.png` (d-03) : « VOTR… SAUC… » rogné au bord droit. Variante `.etapes--ligne` (`src/pages/carte.astro:30`) et `.etapes__quatre` (`src/pages/index.astro:103`) : quatre colonnes `1fr` non bornées. Pas de débordement à 1920 ni à 1024.
Correction : `minmax(0, 1fr)` sur les quatre colonnes, ou deux colonnes sous 1600 px ; mesurer `right` de chaque `li` à 1024, 1280, 1440, 1536, 1920.

**F1-3 · Le prix s'affiche « ,49 € » pendant presque toute la scène épinglée (accueil, desktop et mobile).**
Preuve : `innerText` = « ,49 € » alors que `textContent` = « 3,49 € » ; le premier caractère (SplitText `chars`, `src/motion/drivers.ts:137`, `tl.from(split.chars, { yPercent: 110, autoAlpha: 0, … })` ligne 148) reste à opacité 0 de `scrollY` 1005 à 2805 (390 px) et de 926 à 2876 (1440 px) puis passe à 0,87 puis 1 à 2955 / 3026 : plus de 90 % de la hauteur de la scène (section `affiche empile` de 2954 px à 390, 3150 px à 1440). Captures `home/d-02-scroll.png` et `home/m-02-scroll.png` : étiquette « ,49 € » (le « 3 » absent), alors que les autres caractères sont visibles. Le tarif est la donnée principale du site.
Correction : animer chaque caractère sans le laisser à 0 : ordre de stagger ou position de la tween telle que « 3 » apparaisse le premier et que l'ensemble soit complet bien avant la fin du scrub (par exemple placer la tween à la 3e couche et réduire la durée), ou laisser le prix visible et n'animer que `yPercent` ; vérifier l'opacité de chaque `chars[i]` à 5 positions de scroll à 390 et 1440 px.

### F2 (mineurs)

**F2-1 · Contraste du sous-titre des items de la pile : 4,28:1 (exigé 4,5:1), 5 nœuds.** `.is-on[data-empile-item] > small`, #15110f sur #1f8a4c, 17,6 px, accueil 1440 (aussi QA : `home/report.json`). La révision précédente annonçait le contraste corrigé : il ne l'est pas. Correction : texte #000 ou fond vert plus sombre (calculer ≥ 4,5:1).

**F2-2 · Contraste des mentions en caractères chinois et du chapeau sur fond vert : 3,78:1.** `h3 .zh` #f4eedf sur #1f8a4c, 12 à 17 px (accueil 390 px, `/carte/` 1024 px, 3 nœuds) ; `.lead` de `/malatang/` à 1024, 768 et 390 px (24 px, juste sous le seuil « grand texte » 18 pt). Correction : assombrir le vert des cartes (≈ #187a42, à mesurer) ou passer le texte en #fff.

**F2-3 · axe `aria-prohibited-attr` (serious) sur toutes les pages.** `.footer__adieu` (5 pages), `.definition[data-split=lines]` et `strong[data-empile-prix]` (accueil, 3 nœuds), 5 `p[data-split=lines]` sur `/malatang/` : SplitText pose `aria-label` sur des éléments sans rôle. Correction : option `aria: 'none'` de SplitText (ou `role` adapté) ; texte lu une seule fois.

**F2-4 · `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages** : deux `<footer>` de premier niveau (pied du site + `kyw-footer`). Correction : transformer le pied du site en `<div>`/`section` sans rôle `contentinfo` (puis relancer axe : un `region` peut apparaître).

**F2-5 · Loader mobile trop long.** Mesure CDP CPU x4 + 1,6 Mbit/s, deux passes : `html.is-loaded` à 4152 et 4211 ms (QA : `loaderMs` 4047) ; desktop 2199 et 2196 ms (conforme à la limite de 2,6 s). Le LCP (1,0 s) est le texte du loader, le contenu réel n'arrive qu'après 4 s. Correction : plafonner à ≤ 2,6 s sur mobile, ou rendre le loader ignorable dès que la police et le héros sont prêts.

**F2-6 · Étiquette « végé » pour deux bouillons « sans produit animal ».** `src/data/site.ts:105-106` : badge `végé` ; le dossier dit « vegan » (« vegan friendly » en valeurs). Végétarien et vegan ne sont pas équivalents (allergènes). Correction : badge « vegan ».

### F3 (finition)

- **F3-1** `/404.html` : meta description de 37 caractères (< 50) et canonical vers `/yang-guo-fu/portfolio/404/` (URL qui n'existe pas) ; donner une description complète et retirer le canonical de la 404.
- **F3-2** Pastille « Ouvert jusqu'à 22h00 » calculée à l'heure du visiteur (`src/motion/drivers.ts:31`) et non à l'heure belge : exacte sous fuseau belge (6 horloges testées : mardi 13 h, 16 h, 22 h 30, dimanche, lundi 11 h, samedi 22 h 30, libellés justes), fausse pour un visiteur d'un autre fuseau. Utiliser `Intl.DateTimeFormat` avec `timeZone: 'Europe/Brussels'`.
- **F3-3** Carte « Dimanche » étirée à la hauteur de ses voisines sur desktop (`/venir/`, venir-d-2 : grand rectangle crème vide) : aligner en haut sans étirement ou la fusionner dans la ligne.
- **F3-4** Chiffres 01 à 06 sur les bouillons et sauces (étiquettes décoratives, hors liste numérotée voulue) et eyebrow « LE CONCEPT » sur `/malatang/` : léger air de gabarit ; supprimer l'eyebrow, garder les numéros seulement s'ils servent à se repérer.

## B. Contenu (confronté à `donnees.json` et `dossier.md`)

- Faits : adresse (Rue Saint-Jacques 30, 5000 Namur), téléphone (081 60 08 89 = +32 81 60 08 89, lien `tel:` correct), horaires lundi au samedi 12:00-15:00 et 18:00-22:00, dimanche « non communiqué », prix 3,49 € les 100 g et minimum 400 g, 4 bouillons et 6 sauces (compositions identiques à `donnees.json`, 10 lignes comparées, 0 écart), paiement Visa/Mastercard/espèces/sans contact, Wifi : 0 `T-faux`.
- Inventions : aucun avis, nom d'équipe, histoire du lieu, e-mail, réseau ni date ; sections retirées au lieu d'être comblées ; colophon honnête (« Aucune photo du local namurois à ce jour ») : 0 `T-invente`. Alt des 8 photos conformes au champ `sujet` de `photos/index.json`.
- À confirmer (hypothèses déjà annoncées par le site) : « poussez la porte » (`/venir/`) et « appelez avant de venir » (dimanche) sont des conseils inférés de « aucune réservation » et « dimanche inconnu », acceptables ; le dossier cite 3,50 € côté tiers, le site garde 3,49 € du site client (juste).
- Français : vouvoiement, pas de tiret cadratin repéré, ponctuation correcte sur les textes lus ; « Bol composé par vous » et « Quatre bouillons, six sauces » sans filler.
- Pied de page : mention « Maquette KYW, certaines données sont illustratives » sur 5 pages sur 5, `noindex, nofollow` sur 5 pages sur 5 (conforme au prompt § 3.3), un seul logo KYW par page (`img[src*=kyw-signature]` = 1), `lang="fr"`, un seul `h1` par page, JSON-LD présent (1 par page), title unique par page.

## C. Mesures (5 pages x 4 largeurs, après défilement par 300 px)

| Contrôle | Résultat |
|---|---|
| Console / requêtes en échec | 0 / 0 sur 20 cas |
| Liens internes | 14 liens uniques, 0 mort ; externes : yangguofubelgium.be, `online_order/`, kyngroup.be, recherche Google Maps |
| `scrollWidth` page | = fenêtre partout (mais masqué par `overflow-x: clip`, voir F1-1 et F1-2) |
| Éléments hors fenêtre hors bande défilante | accueil 39 à 1440 px, `/carte/` 4, `/venir/` 4 ; 0 à 390, 768 et 1920 |
| Cibles < 24 px | 0 |
| axe (complet) | color-contrast serious (F2-1, F2-2), aria-prohibited-attr serious (F2-3), contentinfo moderate (F2-4) ; 0 critical |
| CLS / LCP mobile (CPU x4 + 4G) | 0,027 / 1,02 à 1,07 s (texte du loader) |
| Poids | 1,4 Mo, aucun fichier > 300 Ko |
| Menu mobile | s'ouvre, 5 liens visibles (Accueil, La carte, Le malatang, Venir, Commander) |
| Reduced-motion (QA) | 0 texte masqué ; contenu complet |

Non vérifié (hors budget) : transitions de page au clavier, `prefers-reduced-motion` sur `/venir/` et `/malatang/`.

## Ce qui est bien (à ne pas casser à la révision)
1. L'identité d'affiche (aplats orange, jaune et vert, Archivo étiré, ombres décalées) et la 404 « Affiche arrachée » : cohérentes sur toutes les pages, à garder.
2. Honnêteté des données : dimanche « non communiqué », tarifs d'ingrédients absents plutôt qu'inventés, aucune photo de salle simulée.
3. Le bol dessiné qui s'empile et la bande défilante : signature mémorable (garder, corriger seulement l'opacité du prix, F1-3).
