# Revue legacy · Le Myconos · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (avant DESIGN.md) : un site de restaurant grec sobre et lisible, fond crème et brun, titres en serif, façade du Myconos en hero sous une plaque encadrée, carte complète en lecture directe et réservation par téléphone mise en avant, rien de décoratif.

Réserves de méthode : build OK (6 pages, `QA-revue1.md`), dist (16:19) postérieur à `src/`, captures du QA (16:28) postérieures au dist, donc réutilisées. Le QA ne couvre que 3 pages sur 6 (accueil, carte, 404 brute) : j'ai mesuré moi-même les 6 pages à 1440 et 390 px (axe-core complet, console, requêtes, débordement, cibles, balises), plus 320, 360, 768, 1024 et 1920 px sur 5 pages, les liens, le Tab, le mouvement réduit, LCP/CLS sous CPU x4 + 4G (scripts maison dans le scratchpad, journaux `.logs/rl-*.log`). Le `sloplint --render` est inexploitable : ses captures sont en repli (« fonts or stylesheets did not load »), ses 16 FAIL (scrollWidth 728 à 320 px, pas de focus-visible, image absente) sont contredits par les mesures ci-dessous.

Scores /10 :
- Design 6,5 : cohérent, bonne hiérarchie typographique et plaque du hero soignée (`home/d-01-hero.png`), mais palette crème-brun standard qui ignore le bleu et blanc de l'enseigne et des nappes, et photo de 800 px étirée (floue à 1440 et 1920).
- Usabilité 8 : numéro d'appel visible partout, menu popover mobile, jour courant mis en avant, 0 débordement à 320-1920 px, focus 2 px solide, premier Tab = « Aller au contenu ».
- Créativité 5 : un seul mouvement (entrée du hero), pas de signature forte ; c'est assumé par la variante legacy, mais le site reste anonyme.
- Contenu 7,5 : faits exacts (voir ci-dessous), français propre, 0 tiret cadratin, 0 filler ; défauts : coquilles recopiées, phrase de recherche visible, article de presse intégral.
- Technique 7 : 0 erreur console, 0 requête en échec, 0 lien mort, LCP mobile 1,3 s (accueil) et 0,6 s (carte), CLS 0,002 / 0 ; mais aucun JSON-LD, aucun OG, deux `contentinfo`.

## Faits vérifiés (0 écart)
- 80 plats de la carte (nom et prix) confrontés à `donnees.json` : 0 écart. Adresse, téléphone (`tel:+3281231918`), horaires des 7 jours (jeudi soir seul, vendredi et samedi jusqu'à 22 h 30, mercredi fermé), menus de groupes 40 et 55 € et leur composition, histoire de Takis (1986, vingt ans, Vangelis et Alexandra), 5 avis avec leur source, presse : tous conformes. Aucune note Google, aucune adresse e-mail, aucune récompense inventée.
- `noindex`, mention « Maquette KYW… » et un seul logo `kyw-footer__logo` présents sur les 6 pages ; `lang="fr"`, un `h1` par page, titres et descriptions uniques.

## Findings

### F0
Aucun.

### F1 (majeurs)
- **R1-01 · JSON-LD absent** : `grep -c ld+json` = 0 sur les 6 pages du dist. Le prompt § C exige un `Restaurant` avec adresse et horaires (oubli récurrent de la variante legacy, `agents/lecons/revue.md` 2026-11-01). Correction : un bloc `application/ld+json` `Restaurant` (nom, adresse 8 rue de la Halle 5000 Namur, `telephone`, `servesCuisine: Greek`, `openingHoursSpecification` des 7 jours, `geo` 50.46286 / 4.86538 du dossier) dans le layout, sans `aggregateRating`.

### F2 (mineurs)
- **R1-02 · Deux `contentinfo` (axe `landmark-no-duplicate-contentinfo`, moderate)** sur les 6 pages × 2 largeurs : `footer.colophon` + `footer.kyw-footer` ; sur l'accueil c'est le `<footer>` de chaque `<blockquote>` d'avis (`src/pages/index.astro:71`) qui est signalé. Correction : passer le pied du site en `<div class="colophon">` (ou `<section aria-label>`), et remplacer le `<footer>` des citations par `<cite>` ou `<figcaption>` dans un `<figure>`.
- **R1-03 · Phrase de recherche visible côté visiteur** : « Plats à emporter possibles, d'après la vitrine. » (accueil, `m-05-scroll.png`) et pied « Photos : site d'origine du restaurant. » sur toutes les pages. Un client ne lit pas « d'après la vitrine ». Correction : « Plats à emporter. » (fait relevé sur la photo 01) ou retirer ; garder la provenance des photos dans `RAPPORT.md`, pas dans le pied de page.
- **R1-04 · Coquilles recopiées sur `/les-allergenes/`** (texte du site actuel) : « l »orge » et « l »avoine » (guillemets à la place de l'apostrophe, puis l'espace), « fruits à coque: » (espace avant « : » manquante), « etc. ) » et « poisson, etc. ) » avec espace avant la parenthèse (`myconos-l-planche2.png`, colonne 3). Correction : « l’orge », « l’avoine », « coque : », « etc.) ».
- **R1-05 · Page Presse : article intégral (~700 mots) reproduit** sans média ni date (la note le dit : « Article reproduit tel quel »), signature « Samuel husquin » avec minuscule recopiée de la source, et le dossier précise que l'article de L'Avenir n'est « pas exploité ». Correction : garder l'extrait du dossier (« On ne casse plus la vaisselle… ») et 2 ou 3 citations de Takis avec renvoi vers la page d'origine ; mettre « Samuel Husquin » en capitales correctes si le nom est conservé.
- **R1-06 · Aucune méta Open Graph d'image** (`og:image` absent des 6 pages ; une seule balise `og:` sur l'accueil), aucune balise canonique. Correction : `og:title`, `og:description`, `og:image` (la façade 800 px suffit), `og:locale fr_BE`, et `canonical`.
- **R1-07 · Palette hors identité** : l'enseigne et les nappes sont bleu marine et blanc (dossier « Palette bleue et blanche »), le site est brun-crème avec CTA rouge ; au hero, la plaque crème sur photo bleue sonne comme la palette crème-terracotta par défaut (`home/d-01-hero.png`). Correction : reprendre le bleu marine de l'enseigne comme couleur d'encre ou de bandeau (pied, section avis) à la place du brun, en gardant le rouge pour le seul CTA primaire.
- **R1-08 · Photo du hero trop petite** : `01-facade-terrasse.webp` fait 800 × 533 px pour un hero pleine largeur ; flou net à 1440 et pire à 1920 (`home/d-01-hero.png`). La page Plan et la page Presse n'ont aucune image. Correction : photo 1200 px source (la 02 fait 1200 × 1200 mais c'est la salle), ou cadrer le hero à 60 % de largeur sur grand écran avec la façade nette, et signaler au client qu'une photo plus grande est à fournir.
- **R1-09 · Page Plan creuse** : adresse, un bouton « Ouvrir le plan » vers Google Maps, les horaires déjà présents à l'accueil et dans le pied (3 occurrences des horaires par page) et ~600 px de vide à droite à 1440 (`myconos-l-planche2.png`, colonne 1). Correction : afficher une carte statique ou un croquis d'accès (rue de la Halle, piétonnier), ou fusionner la page avec la section Horaires de l'accueil et retirer l'entrée « Plan » du menu.
- **R1-10 · Contraste de `.kyw-footer__note` à 4,36 : 1** (`#6b787d` sur `#fbfaf8`, `QA-revue1.md`, 404) : non reproduit dans mon axe complet (0 `color-contrast` sur 12 cas), donc à surveiller ; le composant `packages/kyw-footer` n'est pas à modifier ici, le signaler à la session qui le tient.

### F3 (finitions)
- **R1-11** : à 320 px, `.hero__wrap` dépasse de 2 px à droite (right 322, `scrollWidth` = 320, pas de défilement horizontal) ; mesurer `box-sizing` ou la gouttière sous 22 rem.
- **R1-12** : les avis citent les pseudonymes complets des auteurs (« Sluurpy (nicolas graillet) ») ; ils viennent de `donnees.json` mais ce sont des identifiants de particuliers : ne garder que « Sluurpy » ou prénom et initiale (« Jessica P. » est déjà dans ce format).
- **R1-13** : le message de fermetures de fin d'année (23, 24, 25, 30, 31 décembre, 1er janvier 2027) est écrit en dur ; il sera faux après le 1er janvier (déjà noté dans `ETAT.md`). Prévoir une date de fin dans `data-fermetures` pour qu'il disparaisse seul.
- **R1-14** : cibles tactiles et en-tête 404 : QA signale « la page d'accueil » 128 × 20 px dans le texte de la 404 (lien en ligne, exemption WCAG 2.2 ; mes mesures à 390 et 1440 ne trouvent aucune cible < 24 px hors texte courant).
- **R1-15** : faux positifs du QA à ne pas corriger : `skipLinkFirst: false` (premier Tab = « Aller au contenu », `#contenu`) ; « 404 » brute de `serve.mjs` (la vraie `404.html` a lang, title, h1, noindex, nav) ; les 50 WARN d'`audit.mjs` (sitemap sous `base`) ; sitemap-index présent dans le dist.

## Mesures (preuves)
- Console 0 erreur et 0 requête en échec sur 6 pages × 2 largeurs ; 6 liens internes distincts, 0 mort ; lien PDF externe `menu40.pdf` répond 200.
- Débordement : `scrollWidth` = largeur de fenêtre à 320, 360, 390, 768, 1024, 1440, 1920 px sur 5 pages.
- Mouvement réduit : 0 animation active (`document.getAnimations()`), contenu visible (`r-01-hero.png`).
- Perf mobile CPU x4 + 4G lente : LCP 1312 ms (accueil), 576 ms (carte) ; CLS 0,002 et 0 ; dist 608 Ko au total.
- Axe complet : 0 critique, 0 serious, 1 moderate (R1-02).

## Ce qui est bien (à ne pas casser à la révision)
1. Exactitude des données : 80 plats, horaires, menus de groupes et avis sans écart, valeurs « à confirmer » traitées proprement (pas d'e-mail, pas de note inventée).
2. Carte lisible et rapide : ancres de catégories, prix alignés, sous-titres de plats, rendu mobile en une colonne sans écrasement (`le-myconos-item/m-01…m-05`), LCP 0,6 s.
3. Sobriété maîtrisée : un seul primaire rempli par écran (CTA rouge), nav qui se rétracte, jour courant dans les horaires (jeudi surligné le 17/12), focus 2 px visible, menu popover mobile fonctionnel.
