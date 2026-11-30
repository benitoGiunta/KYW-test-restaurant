# Revue portfolio · Loco (Loco Lunch) · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (inchangée depuis la passe 1) : une affiche de sandwicherie en aplats orange, jaune, vert et rose, titres géants, où le Club « s'empile » couche par couche jusqu'à son prix, avec étiquettes de prix collées et polaroïds inclinés.

Méthode : `dist/` (18:36) postérieur à `src/` (`find -newer` vide) et captures de `QA-revue2.md` (18:42) postérieures au `dist/` : planches des 3 dossiers lues (home, carte, « 404 »). La « 404 » de la planche est la réponse brute de `serve.mjs` (leçon commune) : le vrai `404.html` a été mesuré à part (h1, lang, noindex, mention, logo OK, aucun `color-contrast`). Serveur propre sur 4871 (PID noté, tué). Scripts maison : (1) 6 pages x 6 largeurs (390, 768, 1024, 1280, 1440, 1920), axe-core complet, console, requêtes, débordement des enfants hors fenêtre, balises ; (2) cibles : étapes en débordement, nœuds axe, géométrie horaires et niveaux, contraste du CTA ; (3) LCP, CLS et `is-loaded` sous CPU x4 + 4G lente, 2 passes. Prix et noms des 15 recettes confrontés à `donnees.json` par script : 0 écart de prix. Skill `jury` non lancée.

Scores /10
- Design 7,5 : inchangé, palette et ruptures tenues ; les niveaux de prix lisent enfin bien (`geo-carte-1440.png`) ; un cadre « Livraison » rogné sur Business lunch à 1024 et 1280 retire un demi-point.
- Usabilité 7 : CTA d'en-tête lisible (encre sur orange), Jeudi et trois niveaux visibles ; mais la 3e étape de commande B2B est coupée sur laptop.
- Créativité 7,5 : inchangé, la signature « ça s'empile » est intacte.
- Contenu 8 : texte client retiré, notes tierces retirées, badges non prouvés retirés, 15 recettes et prix exacts, 081 24 10 21, info@loco-lunch.be, horaires, étapes de commande confirmées par le dossier (lignes 44 et 45) ; reste des F3 de typographie.
- Technique 6,5 : 0 erreur console, 0 requête en échec, LCP mobile 1 072 à 1 124 ms, CLS 0,006 mobile et 0,025 bureau (< 0,05) ; mais débordement cadré par `overflow: clip` sur deux pages, axe `aria-prohibited-attr` serious sur les 6 pages et loader encore à 4,35 s sous throttle.

## Vérification des corrections de REVISION-1 (7 annoncées)
| Finding | Verdict | Preuve |
|---|---|---|
| F1-1 carte Jeudi coupée | CONFIRMÉ corrigé | 7 cartes (accueil et /commander/), `right` max 1000 / 1256 / 1416 / 1896 px pour des fenêtres de 1024 / 1280 / 1440 / 1920, 0 `dd` tronqué, 2 rangées |
| F1-2 niveaux de prix hors cadre | CONFIRMÉ corrigé | `/carte/` : 3 niveaux + ardoise, `right` max 1000 / 1256 / 1416 / 1896, 0 prix tronqué ; `geo-carte-1440.png` : 6,50 / 7,50 / 8 € côte à côte |
| F2-1 notes tierces | CONFIRMÉ | grep de `dist/` : 0 « Guru », 0 « Nonoresto » ; phrase qualitative « On en parle » conservée |
| F2-2 texte adressé au client | CONFIRMÉ | 0 « sur demande », 0 « Suggestions annoncées » ; « L'ardoise change avec les saisons. » présent (et ardoise « Gorgo cuillère, Pulled pork » trouvée dans `donnees.json`) |
| F2-3 mentions non prouvées | CONFIRMÉ | 0 « végé », 0 « épicé », 0 « Les fous / gourmands / classiques », « Niveau 1 / 2 / 3 » ; « Livraison possible. » ; reste un « Retirez au comptoir » (étape de commande), conforme au dossier (« retrait au comptoir ») |
| F2-4 contraste COMMANDER | CONFIRMÉ | `.nav__cta` : rgb(26,21,18) sur rgb(240,96,48), ~6:1 |
| F2-5 loader mobile | PARTIEL, non résolu sous throttle | `is-loaded` à 4 424 / 4 349 ms (mobile) et 4 354 / 4 362 ms (bureau) sous CPU x4 + 4G lente, contre 4 730 ms en passe 1 : gain d'environ 0,4 s. Le plafond de 1,8 s court à partir de l'exécution du script, donc après son arrivée ; l'annonce « 2,3 s » vient d'une mesure sans réseau lent |

## Findings

### F0 bloquant : aucun
Build présent (6 pages), `noindex, nofollow`, `lang="fr"`, 1 h1, mention « Maquette KYW, certaines données sont illustratives » et logo KYW sur 6 pages x 6 largeurs, 0 erreur console, 0 requête en échec, JSON-LD `Restaurant` avec adresse et horaires, 0 fait faux, 0 invention non marquée.

### F1 majeur
- **F1-3 « En trois gestes » (`/business/`) : la 3e carte « Livraison » est rognée à 1024 et 1280 px, et la 2e à 768 px.** `src/pages/business.astro:24` pose `style="grid-column: 1 / -1; grid-template-columns: repeat(3, 1fr)"` en ligne : le style en ligne échappe au passage `minmax(0, 1fr)` annoncé par REVISION-1 (« tous les `repeat(N, 1fr)` »). Les titres géants (« COMMANDEZ PAR E-MAIL ») imposent le minimum de colonne : `right` de la carte 3 = 1267 (fenêtre 1024) et 1363 (fenêtre 1280), `scrollWidth` = fenêtre car `.affiche` est en `overflow-x: clip`. Preuve : `.shots-loco-lunch-portfolio-revue2/p2/ovf-business-1024.png` (carte « 3 L… » coupée) ; à 1440 et 1920 la grille tient. Correction : `repeat(3, minmax(0, 1fr))` (idéalement dans `base.css`, hors style en ligne), titres des étapes bornés en `cqw` comme pour `.formule`, vérifier 768, 1024, 1280, 1440.

### F2 mineurs
- **F2-6 Accueil, section « Ça marche » à 768 px : la colonne « Business lunch » dépasse de 48 px** (`.etapes { grid-template-columns: 1fr 1fr }`, `base.css:197`, titre « BUSINESS LUNCH » et cartes rognés à droite, `ovf-home-768.png`) ; même cause que F1-3. Correction : `repeat(2, minmax(0, 1fr))` et `overflow-wrap` ou taille de titre bornée au conteneur.
- **F2-7 Axe `aria-prohibited-attr` (serious) sur les 6 pages et `landmark-no-duplicate-contentinfo` (moderate)**, absents du QA qui ne lance axe qu'à 1440 sans ces règles : `aria-label` posé par SplitText sur `<p class="definition">` (accueil), `<strong data-empile-prix>`, `.footer__adieu` (4 nœuds sur `/loco/`), et deux `<footer>` de premier niveau (pied du site + `kyw-footer`). Correction : option `aria` de SplitText désactivée (texte lisible tel quel) ou `role` valide, et passer le pied du site en `<div>` ou `<section aria-label>`.
- **F2-5 résiduel Loader** (voir tableau) : ~4,35 s jusqu'à `is-loaded` sous throttle (seuil du prompt : 2,6 s). Correction : démarrer le décompte à `DOMContentLoaded` ou raccourcir la chorégraphie de sortie (0,7 s + stagger) quand le plafond est atteint ; le LCP (1,07 s) n'est pas touché.

### F3 finitions (non traitées par REVISION-1, hors liste)
- F3-1 `<title>` « Loco | Loco » sur `/loco/` encore présent.
- F3-2 Apostrophes droites encore présentes (« Aujourd'hui », « d'h… », « ÇA S'EMPILE ») contre `’` ailleurs.
- F3-3 Trois formats d'heures (« 11h00 », « 11 h à 14 h », « 11:00 à 14:00 »).
- F3-4 JSON-LD `"acceptsReservations": null` sur les 6 pages.
- F3-5 À 768 px, la navigation passe à la ligne (« LA CARTE », « BUSINESS LUNCH » sur 2 lignes, `ovf-home-768.png`).
- F3-6 Cartes équipe `/loco/` : cadre jaune vide avec initiale (inchangé).
- Faux positifs du QA à ne pas corriger : « h3 dupliqué T'chin T'chin » (nom réel du plat, dossier), « 404 » de la planche (réponse brute du serveur), « pas de robots.txt ni sitemap » (présents dans `dist/loco-lunch/portfolio/`), `skipLinkFirst: false`.

## Ce qui est bien (à ne pas casser)
1. La signature « ça s'empile » (liste 01 à 05, Club en couches, prix final) tient à 390 et 1440, reduced-motion sans texte caché.
2. Les niveaux de prix et les cartes d'horaires sont maintenant stables de 1024 à 1920 grâce aux conteneurs `cqw` : garder ce principe pour les étapes.
3. Rigueur du contenu client : 15 recettes et prix sans écart, contacts, horaires, `tel:` et `mailto:` exacts, 404 dessinée, 0 erreur console, LCP mobile ~1,1 s.
