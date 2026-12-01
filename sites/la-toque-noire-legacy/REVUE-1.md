# Revue legacy · La Toque Noire Ristorante · passe 1
Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (avant DESIGN.md) : une carte italienne en long défilement, sobre, crème et brun avec un bouton rouge, qui fait du numéro de téléphone l'objet central ("Réserver au 081 30 87 05"), sur 4 pages (accueil, avis, contact, 404).

Scores /10
- Design 6 : typographie claire (serif d'affichage + sans), hiérarchie propre, cadre doré décalé pour le téléphone (d-01-hero) ; mais deux photos de banque d'images seulement et rien qui dise "Temploux" ou la maison.
- Usabilité 6 : parcours simple (rail de rubriques, 1 CTA), menu burger fonctionnel (menu mobile mesuré : 5 liens + rail) ; mais en-tête mobile à 390 px qui se chevauche et adresse rognée dans la carte du hero.
- Créativité 4 : gabarit éditorial correct mais générique ; l'accueil est une carte de 66 lignes, sans identité visuelle propre (sloplint FAIL 58 inhérent aux listes de plats, REFLEX 77 « Pour finir » mince).
- Contenu 7 : 66 plats sur 66 conformes à `donnees.json` (noms et prix, 0 écart ; seule correction, « buratta » en « burrata »), avis repris mot pour mot, horaires du midi signalés « à confirmer » ; défauts : alt de la photo de salle faux, répétitions.
- Technique 7 : build OK, 0 erreur console, 0 requête en échec, 0 débordement de page (scrollWidth = fenêtre de 320 à 1440 px), 0 lien interne mort (98 liens, ancres #carte #cave #entrees… présentes), LCP mobile 752 ms, CLS ≤ 0,035 (QA) ; mais 1 violation axe moderate sur toutes les pages et JSON-LD sans horaires.

Preuves : `QA-revue1.md` et planche `.shots-la-toque-noire-legacy-revue1/*/planche.png` (réutilisés, dist 21:08:07 antérieur aux captures 21:08 à 21:12, src plus ancien) ; scripts maison via `scripts/q.sh` (journaux `.logs/toque-mesure.log`, `toque-cible.log`, `toque-carte.log`, `toque-sloplint.log`) : axe-core de node_modules, 4 pages x 6 largeurs (1440, 1024, 768, 390, 360, 320), contraste par canvas sur 272 nœuds (0 sous seuil), Tab, reduced-motion, mesure des boîtes de texte par `Range`.

## Findings

### F0 (bloquant)
Aucun. Build OK, 0 fait faux, 0 débordement, 0 violation axe critique, mention « Maquette KYW, certaines données sont illustratives » + logo KYW + `noindex` présents sur les 4 pages.

### F1 (majeurs)
- **F1-1 · En-tête mobile : le bouton « Réserver » recouvre le nom « La Toque Noire »** à 390 px (rectangle du nom 104 à 255 px, bouton 229 à 325 px : 26 px de recouvrement ; capture `lt-390-*.png` et `m-01-hero.png` : « La Toque Noi[Réserver] »). Se produit entre 381 et environ 415 px (le nom n'est masqué que sous 380 px, `src/styles/page.css:70`, `max-width: 23.75rem`). Les largeurs 360 et 320 sont correctes (nom masqué, lien nommé par `aria-label`). Correction : monter ce seuil à environ 27rem (nom masqué), ou réduire la taille du nom / le gabarit du bouton pour que 390 et 412 px tiennent sans recouvrement ; vérifier à 381, 390, 412 et 430 px.
- **F1-2 · Adresse rognée dans la carte téléphone du hero** : « Chaussée de Nivelles 338, 5020 Namur (Temploux » coupé à 390 px (`m-01-hero.png`), et mesuré : texte de 364 px dans une boîte de 249 px à 1024 px (face 333 px), débordement de 32 à 102 px entre 320 et 390 px et à 1024 px. Cause : `a[href^="tel:"] { white-space: nowrap; }` (`src/styles/page.css:213`) hérité par `.hero-adresse` (`page.css:89`), l'ensemble de la carte étant un lien `tel:`. Invisible pour axe et `scrollWidth`. Correction : `.hero-adresse { white-space: normal; }` (ou réserver le nowrap au seul `.hero-tel`), puis revérifier à 320, 390, 768, 1024 et 1280 px.
- **F1-3 · Alt de la photo de salle faux** (`src/data/site.ts`, `photos[0].alt` : « La salle de La Toque Noire, ses voûtes et ses tables dressées », repris dans `data-alt` de `index.astro:58`). La photo est une image de remplacement (serveuse qui allume des bougies dans un bar à Paris, crédit Jorge Royan, légende visible « Photographie de remplacement ») : ni « la salle de La Toque Noire », ni « voûtes », ni « tables dressées » ne sont dans le dossier (T-invente). Correction : alt neutre calqué sur `desc`, ex. « Photographie de remplacement : une serveuse allume des bougies sur un comptoir de bar ».

### F2 (mineurs)
- **F2-1 · `landmark-no-duplicate-contentinfo` (moderate) sur les 4 pages** : le pied du site (`<footer class="pied">`, `src/components/Pied.astro`) et `kyw-footer` sont deux `<footer>` de premier niveau. Correction : transformer le pied du site en `<div>` avec une `<section aria-label="Coordonnées">`, ou autre solution laissant un seul contentinfo (le composant `packages/kyw-footer` ne se touche pas) ; relancer axe complet pour vérifier qu'aucun `region` n'apparaît.
- **F2-2 · JSON-LD `Restaurant` sans horaires** (une seule balise par page : nom, adresse, téléphone, `hasMenu` qui pointe vers l'accueil) : ajouter `openingHoursSpecification` (lun.-ven. 12:00-14:30 et 18:30-22:00, sam. 18:30-22:00 ; midi à confirmer comme sur la page) et `sameAs` (Facebook). `hasMenu` vers la page elle-même est inutile.
- **F2-3 · Pas d'image OG** (`og:image` absent sur les 4 pages, `twitter:card` summary sans image) ; `audit.mjs` : 3 WARN. Ajouter une image 1200x630 construite à partir du logo et du nom, sans texte inventé.
- **F2-4 · Cible tactile < 24 px** : lien « La Toque Noire sur Facebook » 146 x 17 px (page Contact, `contact.astro`), et « Tous les avis » 70 x 18 px (accueil) ; le lien « Vins » du rail fait 24 x 44 (limite). Correction : `min-height: 24px` au minimum (idéalement 44 px sur mobile) pour le lien Facebook ; padding vertical sur « Tous les avis ».
- **F2-5 · Alt de la photo de vin imprécis** : « Une bouteille de vin italien servie à table, à la lumière du soir » alors que `desc` dit « du vin rouge versé dans une carafe » (bar sombre) ; « italien » et « à la lumière du soir » ne sont pas dans le dossier. Aligner l'alt sur `desc`.
- **F2-6 · `figure.salle` plus large que la fenêtre à 1024 px** : 1097 px pour 1024 (mesuré `getBoundingClientRect`), cause `min-height: 60dvh` + `aspect-ratio: 16/7` (`page.css:115`) ; la photo est rognée de 73 px par `overflow` sans toucher `scrollWidth`. Correction : `min-height` sans `aspect-ratio` forcé, ou `width: 100%` + `object-fit: cover`.

### F3 (finition)
- **F3-1 · Ponctuation française** : guillemets « » sans espace insécable (7 occurrences sur accueil et avis, espaces normales, risque de « » orphelin) et deux-points précédés d'une espace normale (« Photographies de remplacement : » : le « : » passe seul en début de ligne sur `m-06-scroll.png`). Mettre U+00A0 (ou U+202F) dans les données (`site.ts`, `index.astro`, `Pied.astro`).
- **F3-2 · Répétitions** : le numéro 081 30 87 05 apparaît deux fois dans le même écran (bouton du hero + carte) ; adresse et horaires répétés accueil / contact / pied (WARN audit : « 12 h 00 à 14 h 30 et 18 h 30 à 22 h 00 » 5 fois). Réduire le doublon du hero.
- **F3-3 · Hero** : se termine à 665 px sur 900 px (sloplint REFLEX 44c), écart de 60 px entre « Pour finir » et le bloc suivant (REFLEX 59) ; rien ne relie la page à Temploux (pas de plan, d'accès ni de photo du lieu, page Contact limitée à l'adresse et aux horaires, ce que le dossier ne permet pas de compléter : à signaler au client).
- **F3-4 · Polices Google Fonts en CDN** (`Base.astro:36-38`) : sans préchargement et appel à un tiers (RGPD) ; le WARN « TTF/OTF » de `audit.mjs` est un artefact du navigateur headless, pas un défaut. Auto-héberger en WOFF2 si la variante doit sortir de la maquette.
- **F3-5 · Palette** crème + brun + rouge attendue pour un italien : dans la zone « défaut » signalée par le prompt (§ C, AI slop) ; le cadre doré décalé et le serif Yeseva One la sauvent en partie.

### Faux positifs écartés (à ne pas corriger)
`skipLinkFirst: false` (premier arrêt Tab = « Aller au contenu », vérifié), WARN sitemap/robots du QA (présents dans `dist/`), « 404 » de la planche = réponse brute de `serve.mjs` (la vraie `404.html` a lang, title, h1 et mesure 0 violation de contraste, le `color-contrast x2` de `report.json` n'existe pas dessus), `color-contrast` « à vérifier » x4 (fond de la carte posé sur un pseudo-élément ; contraste canvas sur 272 nœuds : 0 sous seuil), `sloplint` FAIL 58 « mots par écran » (inhérent à une carte de 66 plats), « Mardi · aujourd'hui » présent en HTML sur les 7 jours mais masqué (`hidden`), activé par script (vérifié : seul le mardi du 01/12 s'affiche).

## Ce qui est bien (à ne pas casser à la révision)
1. La carte : 66 plats, noms, prix et descriptions fidèles au client, avec un seul ajustement orthographique (« buratta » devenu « burrata ») ; horaires et notes d'avis assortis d'une mention honnête (« à confirmer », « à vérifier avec le client »).
2. Accessibilité de base solide : 1 seul h1, `lang="fr"`, lien d'évitement, focus visible (outline 2 à 3 px), reduced-motion sans texte caché, menu popover opérationnel, `noindex`, mention KYW et logo en pied de chaque page.
3. Performances : 0 erreur console, LCP mobile 752 ms, CLS ≤ 0,035, page la plus lourde 851 Ko dont 463 Ko d'images, `base` respecté (aucun lien ni ressource hors `/la-toque-noire/legacy/`).
