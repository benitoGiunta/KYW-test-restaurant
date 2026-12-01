# Revue legacy · Yummy Ramen · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une carte de ramen à prix affiché sur fond noir grainé, un seul accent orange, titres en capitales ultra-condensées légères : un menu de comptoir lisible, sans autre ambition.

Scores /10 :
- design 7 : hiérarchie nette (h1 « Ramen dès 9,80 € », carte en deux colonnes, pied clair KYW) ; photos passées en noir et blanc par le CSS, sections « À table » et « Avis » en trois blocs égaux (d-05, d-06).
- usabilité 8 : carte à onglets fonctionnelle à 1440 et 390 px (5 onglets testés au clic), menu popover mobile ouvert et refermé à Échap, commande et appel visibles dès le hero, 0 débordement à 1440, 768, 390 et 360 px.
- créativité 6 : la signature se réduit au prix en orange dans le titre et au grain de fond ; aucune idée de mise en page propre au ramen (d-04, d-06 sont des listes standard).
- contenu 7 : 89 plats et prix confrontés à `donnees.json`, 0 écart, 0 invention ; texte sobre et exact mais mince, car le dossier est vide sur l'histoire et l'équipe.
- technique 7 : 0 erreur console, 0 requête en échec, LCP 980 ms desktop et 1236 ms mobile, CLS 0,003 et 0,004 (QA-revue1.md) ; mais ni JSON-LD, ni OG, ni favicon, et 1 violation axe modérée.

Preuves : build et captures postérieurs aux sources (src 03:43, dist 04:00, captures 04:02) donc réutilisés. Planches lues : d-01 à d-07, m-01, m-03, m-05, k-03, r-02, h-03. Mesures maison sur mon propre serveur (port 4761, PID 22721, arrêté par `kill`) : axe-core complet, contraste par nœud texte, débordement, console, onglets, menu, 404, à 1440, 768, 390 et 360 px (journal `.logs/yr-l1-mesure.log`, captures `yr-l1-*.png` du scratchpad).

## Findings

### F0 (bloquant) : aucun
Build OK, 0 erreur console, 0 lien interne mort (7 ancres présentes, liens externes vers `yummyramen.be/bestellen/`, `tel:+3281435006`, Google Maps, Facebook conformes au dossier), 0 fait faux, 0 invention non marquée, 0 débordement, 0 violation axe critique ou sérieuse sur la home, mention « Maquette KYW, certaines données sont illustratives » + logo KYW (un seul `.kyw-footer__logo`) + `noindex` présents sur la home et la 404.

### F1 (majeur)
- **R1-F1-1 · Métadonnées SEO absentes.** Preuve : `grep -c 'ld+json' dist/yummy-ramen/legacy/index.html` = 0 ; `<link rel="icon" href="data:,">` ; aucune balise `og:*` ni `canonical` dans le `<head>`. Le prompt § C exige un JSON-LD `Restaurant` avec adresse et horaires. Correction : ajouter dans `src/pages/index.astro` un `<script type="application/ld+json">` `Restaurant` (nom, adresse Rue de Bruxelles 26, 5000 Namur, `telephone` +32 81 43 50 06, `openingHoursSpecification` mardi à dimanche 12:00-15:30 et 18:00-22:30, `geo` 50.46557 / 4.86039, `servesCuisine` japonaise, `url` du menu), plus `og:title`, `og:description`, `og:image` (photo 01) et une vraie favicon (logo `06-logo.png` si autorisé, sinon lettre « Y »).

### F2 (mineur)
- **R1-F2-1 · Axe `landmark-no-duplicate-contentinfo` (moderate) à 1440, 768, 390 et 360 px.** Preuve : cible `#contact`, `Pied.astro:4` `<footer class="pied" id="contact">` coexiste avec le `<footer>` de `kyw-footer` (2 `footer` de premier niveau). Correction : remplacer la balise du pied du site par `<section>` ou `<div>` (garder l'id), sans toucher à `packages/kyw-footer`.
- **R1-F2-2 · Toutes les photos sont passées en noir et blanc par le CSS** (`filter:grayscale(1) contrast(1.18) brightness(.97)`, d-01, d-05). C'est la seule photo réelle du client (hero) et trois photos de plats : le jaune d'œuf, l'orange des brochettes et le vert de la ciboule disparaissent, ce qui dessert un restaurant dont la vente est l'aspect du bol. Correction : retirer le filtre sur le hero au minimum (couleur, éventuellement tempérée par une teinte de fond), ou justifier le parti pris noir et blanc dans DESIGN.md s'il est imposé par le prompt de la variante (à vérifier par le réviseur avant de modifier).
- **R1-F2-3 · Page 404 : le pied KYW flotte au milieu de l'écran** (`yr-l1-404.png` : bandeau clair à y 500-560 sur 900 px, vide noir en dessous). Correction : `body` en colonne avec `min-height: 100dvh` et `main` en `flex: 1` dans `src/pages/404.astro`. À noter pour mémoire : le QA signale sur la 404 un contraste axe sérieux (`.kyw-footer__note`, `#6b787d` sur `#fbfaf8`, 4,36:1) qui vient du paquet `kyw-footer` : ne pas le repeindre, le signaler à la session mère (même note absente des violations de la home).

### F3 (finition)
- **R1-F3-1 · Gabarit « trois blocs égaux ».** « À table » = trois photos carrées égales légendées `01 Gyoza`, `02 Tempura`, `03 Yakitori` ; « Ce qu'en disent les clients » = trois colonnes égales (d-05, d-06). Les numéros 01/02/03 sont décoratifs. Correction : retirer les numéros ; faire du bol de ramen l'ancrage de la section (une photo large + deux petites) ou lier chaque légende à son prix de la carte (« Gyoza, 4 pièces, à partir de … » seulement si le prix est dans `donnees.json`).
- **R1-F3-2 · Avis : trou de 95 à 130 px entre la citation et son attribution** (d-06 à 1440, m-05 à 390 : citation puis vide puis « Fanny, Takeaway, 04/10/2026 » collée en bas). Correction : retirer le `min-height` ou le `margin-top:auto` des cartes d'avis (`Avis.astro`) en mobile.
- **R1-F3-3 · Typographie française.** Guillemets avec espace simple : 3 occurrences de `« ` (U+0020) et 2 `␠!` à la place de U+00A0 (avis ; d-06 montre « L'HEURE ! » qui peut se couper avant le « ! » en mobile) ; graphie « oeuf » ×4 dans la carte contre « œufs » ×3 ailleurs (incohérence) ; « vegi » ×5 (source du dossier, à passer en « végé » ou laisser tel quel si la carte l'écrit ainsi). Correction : U+00A0 dans les citations, `oeuf` → `œuf` après avoir listé les mots touchés (« boeuf » exclu).
- **R1-F3-4 · Poids et polices.** `02-gyoza.jpg` pèse 318 Ko (> 300 Ko) pour une vignette affichée à 416 px ; polices Sofia Sans Extra Condensed et Barlow servies par Google Fonts (4 fichiers ttf/otf, 375 Ko d'après l'audit, aucun `preload`), page la plus lourde ~1109 Ko. Correction : recompresser en 1000 px / qualité 75, auto-héberger en woff2 avec `preload` du poids 200 de la police d'affichage.
- **R1-F3-5 · Cible tactile sous 24 px** : lien du logo `Yummy Ramen` de 82 x 20 px à 390 et 360 px (script maison `tiny`), seule cible concernée. Correction : `min-height: 44px` sur `.nav__brand`.
- **R1-F3-6 · Horaires sans réserve.** Le dossier signale des horaires contradictoires (site : 12:00-15:30 / 18:00-22:30 ; carte imprimée : 12-15 h / 18-22 h ; Rankeat : mardi à dimanche) et « horaires exacts à confirmer par téléphone » ; la page affiche la version du site sans nuance (d-07). Correction : ajouter sous le tableau « Horaires relevés sur le site du restaurant, à confirmer par téléphone », ce qui est prouvé par le dossier.

## Vérifications sans écart
- Faits : adresse, téléphone (+32 81 43 50 06 affiché 081 43 50 06), horaires, lundi fermé sauf jours fériés, Facebook, 3 avis Takeaway (auteurs, dates et textes identiques à `dossier.md`), 89 plats avec prix (4 « absents » d'un premier contrôle étaient des apostrophes typographiques : `Yummy's`, `d'algue`, `d'orange`).
- Textes `À propos` : chaque phrase retrouvée dans le dossier (nouveau restaurant, ingrédients de première qualité, vegan friendly, bol en pierre, boissons) ; aucun « chefs expérimentés » repris, aucune année, aucun chiffre inventé.
- Alt des 4 photos conformes au champ `sujet` de `photos/index.json` ; provenance « Photos des plats : illustrations à confirmer » affichée en pied.
- `lang="fr"`, un seul `h1`, 5 `h2` dans l'ordre, un `main`, lien d'évitement en premier arrêt de tabulation, `:focus-visible` orange net (k-03), `prefers-reduced-motion` géré (31 entrées au QA), 404 dédiée avec `h1`, `title`, `lang` et `noindex`.
- Sloplint (auto-notation `self`) : sa passe `--render` ouvre les fichiers en `file://` et ne charge pas la feuille de style sous `/yummy-ramen/legacy/` (« fallback »), donc ses FAIL de rendu (débordement à 320 px, images non chargées, `:focus-visible` absent) sont de faux positifs réfutés par les mesures ci-dessus ; aucun finding retenu de ce passage.

## Ce qui est bien (ne pas casser à la révision)
1. Le titre « Ramen dès 9,80 € » en orange sur fond sombre : promesse de prix honnête (9,80 € = tonkotsu et shoyu du dossier) et lisible dès la première capture, avec commande et appel côte à côte.
2. La carte à onglets : 89 lignes exactes, prix alignés à droite, mentions « végétarien » et « épicé » en discret, correctement empilée en une colonne à 390 px (m-03).
3. Le pied et la mention « Maquette KYW » : bandeau clair du paquet conservé, un seul logo, présent sur la home et la 404.
