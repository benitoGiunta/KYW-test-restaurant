# Revue portfolio · Bos Taurus · passe 1

Verdict : A_CORRIGER (0 F0, 1 F1, 5 F2, 5 F3)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : une salle de viande vue comme une cuisson, avec un thermomètre latéral qui descend de 900 °C à 20 °C au fil du défilement, sur bois sombre et cuivre, grandes photos réelles et carte en lignes de prix.

Périmètre : 5 pages (accueil, carte, maison, reservation, 404.html). Preuves : `QA-revue1.md` et ses planches (accueil, carte, raw 404), plus mes mesures (script maison, ports 4611, 1440 et 390 px : console, requêtes, axe complet, débordement, cibles, 32 liens internes, texte du `dist/` confronté à `donnees.json`, `dossier.md` et `photos/index.json`). Captures : `/tmp/claude-0/s/908352024375/scratchpad/bt-rev1/` (home, carte, maison, reservation, 404 à 1440 et 390 ; `hdr-390-carte.png`, `manif-*.png`). La « 404 » de la planche QA est la réponse brute de `serve.mjs` (faux positif connu) : la vraie `404.html` est correcte (h1, title, lang, noindex, JSON-LD).

## Scores /10
- Design 8 : palette bois/cuivre cohérente avec les photos de la salle, Melodrama + Literata bien tenues, composition mobile pensée (barre Réserver/Appeler, planche `m-*`), pas de slop générique.
- Usabilité 6,5 : l'en-tête fixe sans fond passe sur le texte à chaque remontée (F1) ; sinon parcours court et clair (carte, réservation Zenchef, appel).
- Créativité 8 : thermomètre de cuisson relié au défilement, scène « cuisson » en couches ; idée propre au sujet.
- Contenu 7 : tous les faits (prix, horaires, adresse, téléphone, Zenchef, réseaux, note 4,7/160) sont conformes ; points faibles : « boeuf » sans ligature partout, notes d'agence dans le texte, répétitions des origines.
- Technique 7,5 : build OK, 0 erreur console, 0 requête en échec, 0 lien mort, 0 débordement, LCP mobile 1,3 s, CLS 0 ; axe : 1 serious (aria-label sur `<p>`), 2 moderate récurrents.

## Findings (par gravité)

### F1 majeur
- **F1-1 En-tête fixe transparent : le texte passe dessous et se superpose au menu.** `src/styles/base.css:57` (`.header { position: fixed; … }` sans fond ni `backdrop-filter`) ; mesure : `background rgba(0,0,0,0)`, `backdrop-filter none`, z-index 50 ; l'en-tête se cache en descendant (`.is-hidden`) et réapparaît à la remontée. Du texte visible se trouve sous l'en-tête à 27 positions de défilement sur 70 (accueil), 26/47 (carte), 12/29 (maison), 7/19 (réservation) à 1440 px ; mobile 27/62, 24/41, 11/28, 17/21. Preuves : planche QA `bos-taurus-item/d-06-scroll.png` (« Bos Taurus » lu sur « L'addition est déposée… », « La carte / La maison » sur « Les viandes sont cuites… ») et `hdr-390-carte.png` (« Bos Taurus / La carte » sur la règle 02). Correction : fond `var(--c-bg)` à ~90 % avec `backdrop-filter: blur(8px)` et filet bas dès que `scrollY > 8` et que l'en-tête est visible (classe `is-solid`), ou ne pas réafficher l'en-tête tant que le texte passe dessous ; garder l'en-tête transparent seulement sur le hero photo.

### F2 mineur
- **F2-1 « boeuf », « coeur » sans ligature (français).** 27 occurrences de « boeuf » dans `src/data/site.ts` (19), `carte.json` (3), `index.astro` (4), `maison.astro`, `carte.astro` ; dont le h1 de `/maison/` (« Du bois, du cuivre, du boeuf »), le `<title>` et la meta description de l'accueil, les noms de plats (« Petites croquettes de boeuf »). « coeur » : `site.ts:56`, `site.ts:145` (« rosé à coeur »), `maison.astro:22`. Correction : « bœuf », « cœur » (copie et noms de plats ; le `dossier.md` utilise l'ASCII par contrainte de saisie), en vérifiant « bœuf effiloché 12H » → « 12 h » au passage.
- **F2-2 Notes d'agence visibles dans le texte.** `index.astro:84` et `carte.astro:48` : « Prix relevés sur la carte consultée, sans date : à confirmer auprès du restaurant. » ; `carte.astro:48` : « Aucun dessert ni boisson n'est documenté. » (la page avoue un manque de données). Correction : retirer de la page ce qui parle de la recherche (la mention « Maquette KYW, certaines données sont illustratives » suffit) et le noter dans RAPPORT.md ; garder au plus « Carte du moment, prix susceptibles de changer ».
- **F2-3 Accessibilité : `aria-prohibited-attr` (serious) sur l'accueil, 1 nœud** : `<p class="manifeste__txt" aria-label="Une salle en bois chaud…">` généré par le découpage en mots (`index.astro:44`, 390 et 1440). Correction : option `aria: false` du découpage, ou `aria-label` retiré avec le texte réel laissé lisible et les mots `.w` en `aria-hidden`.
- **F2-4 Accessibilité : `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages, `region` (moderate) sur les 5 pages.** Deux `<footer>` (`src/components/Footer.astro:9` et le composant `KywFooter` ligne 37). Correction : transformer le pied du site en `<section aria-label="Coordonnées">` sans toucher à `packages/kyw-footer` ; mettre la jauge `.thermo` et la barre mobile (`.barre`) dans un landmark (`aria-hidden` pour la jauge décorative).
- **F2-5 Répétition des origines sur l'accueil.** Les 8 lignes « Côte à l'os, Himmerland… » apparaissent trois fois : liste « D'où vient le boeuf », bandeau défilant (deux copies) et légendes de la planche « Trois pièces, sur la planche » (audit.mjs : WARN phrase répétée 2 fois pour « Côte à l'os, Rubia Gallega, Espagne » et « Filet pur de Wagyu, Kagoshima, Japon »). Correction : bandeau avec un autre contenu (noms de coupes seuls, ou slogans) et clone `aria-hidden`, légendes de planche limitées à trois pièces réelles.

### F3 finition
- **F3-1 Plat de la scène « cuisson » non présent à la carte.** « Filet de boeuf, tomates confites, frites », « Servies à part, dans le bol de cuivre » (`site.ts:144-147`) : composition tirée de la photo 27 mais absente de `donnees.json` ; marqué `placeholder: true` et annoncé « étapes et températures illustratives » à l'écran, donc pas d'invention non marquée ; nommer le plat plus neutralement (« Une pièce de boeuf, tomates, frites ») pour qu'il ne se lise pas comme un plat de la carte.
- **F3-2 « Fermé aujourd'hui » calculé avec l'heure du navigateur** (`src/motion/braise.ts:174-176`, `new Date()`) : faux pour un visiteur hors Belgique ; utiliser `Intl.DateTimeFormat` avec `timeZone: 'Europe/Brussels'`.
- **F3-3 Lien « Bos Taurus » de l'en-tête à 72×18 px sur mobile** (toutes les pages ; cible < 24 px) ; élargir la zone cliquable (padding 0.4rem).
- **F3-4 Hero de `/maison/` de 640 px sur 900 (1440×900)** puis ~200 px de fond uni avant la première photo (`maison-1440.png`) ; porter le hero à `100svh` ou remonter la photo.
- **F3-5 `kyw-footer__note` à 4,36:1 (besoin 4,5) sur la 404** (axe, color-contrast, 2 nœuds, rapport QA 404) : composant `packages/kyw-footer`, à ne pas repeindre ici ; à signaler au propriétaire du paquet.

### Vérifié et non retenu
- `color-contrast` serious sur `.manifeste .w` (43 nœuds, 2,5:1) : mots en cours de révélation au défilement ; mesure `getComputedStyle` : tous les mots atteignent `#f4ede2` en fin de section (1440), fin d'animation (390) ; faux positif.
- `skipLinkFirst: false`, WARN sitemap/robots du QA : faux positifs connus (`robots.txt`, `sitemap-index.xml` répondent 200 sous la base).
- `noindex, nofollow` sur toutes les pages : conforme au prompt de production.
- Formulaire de réservation : n'envoie rien, ouvre Zenchef (`reservation.astro:56`) et le dit (« Formulaire de démonstration sans envoi ») ; honnête.
- Poids : accueil 1 576 Ko (images 1 492), 8 images entre 198 et 262 Ko, aucune > 300 Ko.

## Ce qui est bien (à ne pas casser)
1. Exactitude des données : prix, plats, suppléments, horaires (mardi à samedi 18 h à 22 h), adresse rue du Lombard 50, +32 81 23 13 15, liens Zenchef/Instagram/Facebook/bons cadeaux, note 4,7/160 datée (Rankeat), règles de la maison ; JSON-LD `Restaurant` complet (adresse, horaires, geo, sameAs) ; 32 liens internes testés, 0 mort, base `/bos-taurus/portfolio/` respectée.
2. Identité visuelle : photos réelles bien cadrées avec alt fidèles à `photos/index.json` (personnes non nommées), palette bois/cuivre, thermomètre latéral qui donne une idée propre au restaurant.
3. Technique : LCP mobile 1,3 s (accueil) et 1,2 s (carte), CLS 0, 0 erreur console, reduced-motion sans contenu masqué, 404 conçue (« Le feu est éteint ici »), mention KYW, logo unique et `noindex` sur chaque page.
