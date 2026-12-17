# Revue awwwards · Sushi World Namur · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un roll de huit pièces que le couteau coupe puis écarte au défilement, fuchsia et noir nori, titres Clash Display géants ; la signature est forte et tient sur desktop et mobile.

Méthode : QA-revue1.md + 3 planches (captures postérieures au dist de 20:32) ; le QA ne couvre ni `/histoire/`, ni `/reservation/`, et sa « 404 » est la réponse brute de serve.mjs. Mesure maison sur mon port 4741 (serveur arrêté) : axe-core complet, console, requêtes, débordement, cibles, balises, 5 pages x 1440 et 390 px, plus captures pleine page de histoire, réservation et vraie `404.html` (`.shots/r1/p-desk.png`, `p-mob.png`). Texte extrait du dist et confronté à `donnees.json` et `dossier.md`.

Scores /10 :
- Design 8 : hero « huit tranches » et rideau de transition cohérents, typographie massive, contraste fuchsia/noir assumé (`d-01-hero`, `m-01-hero`) ; les pages intérieures sont plus plates (histoire, 404 mobile).
- Usabilité 7 : navigation claire, 3 chemins de réservation (en ligne, téléphone, e-mail) ; mais lien logo mobile 176x15 et galerie mobile non atteignable au clavier.
- Créativité 8 : le verbe « trancher » traverse hero, repos, 404 (« Hors rayon », huit cercles) ; la 404 est la meilleure idée du site.
- Contenu 6 : faits globalement exacts (adresse, téléphone, horaires, 286 articles, prix des menus, 15 km), mais un faux fait en accroche (« chaque roll est coupé en huit ») et une phrase tronquée sur l'histoire.
- Technique 8 : build OK, 0 erreur console, 0 requête en échec, 0 débordement de page, CLS 0,009, LCP mobile 2 024 ms, 60 fps, `lang="fr"`, un h1 par page, noindex, mention et un seul logo KYW sur les 5 pages, JSON-LD Restaurant avec adresse et horaires, robots.txt et sitemap présents dans le dist.

## Findings

### F1 majeurs
- **T-faux-1 · Roll « coupé en huit »** · `src/pages/index.astro:27` (et le gros titre « 8 pièces par roll, dès 7,90 € »). Preuve : `donnees.json`, catégorie Amazing Rolls : Sakura roll, Budda Roll, Tiger Roll Poulet, etc. = « 12 pièces » ; la page `/carte/` du site les affiche en 12 pièces (`m-02-scroll` carte : « Sakura roll 12 pièces »). Donc « Chaque roll est coupé en huit » est faux pour 8 articles. De plus « dès 7,90 € » contredit « Sushi Rolls dès 5,00 € » affiché plus bas sur la même page (index.astro, grille des catégories). Correction : « Les rolls classiques sont coupés en huit pièces » et prix « dès 7,90 € » seulement si c'est le prix de roll minimal prouvé (sinon retirer le prix ou reprendre le « dès » de la catégorie) ; ou titre sans nombre. La seconde phrase (« Autant de bouchées, autant de façons de le choisir : frit, nappé, au sésame, au piment ») est du remplissage et non prouvée pour « piment » : la remplacer par des noms de rolls réels (Tiger Roll, Sésame roll, Crispy végé).
- **T-faux-2 · Phrase tronquée sur l'histoire** · `src/pages/histoire.astro:20`. Texte rendu : « Articles à la carte, du soja à 124,90 € pour le Menu 5 Party ». Le prix de départ (0,80 €) a été remplacé par `menus[3].prix` : on lit que le soja coûte 124,90 €. Correction : « Articles à la carte, du soja à 0,80 € au Menu 5 Party à 124,90 € » (même formulation que `Footer.astro:40`, ou sans « soja »).

### F2 mineurs
- **T-invente · terrasse et salle** · `index.astro:56` : « La salle donne sur la rue de la Monnaie, avec une terrasse ». Le dossier ne dit rien de la salle ni d'une terrasse ; seule la photo de façade (`01-facade-namur`, marquée « à confirmer » dans `photos/index.json`) montre des chaises dehors. Correction : « Sur place, à emporter ou livré. » sans description de la salle, ou marquer illustratif.
- **Réservation : e-mail d'enseigne présenté comme celui du restaurant** · `reservation.astro` : « Écrire à info@sushiworld.be » ; `donnees.json` précise « adresse générale de l'enseigne, pas propre à Namur ». Le lien Zenchef porte lui la réserve « à confirmer pour Namur » mais pas l'e-mail. Correction : mêmes mots que pour Zenchef, ou « Écrire à l'enseigne ».
- **Texte de service visible** : « Le lien de réservation est celui de l'enseigne, à confirmer pour Namur » (`reservation/index.html`) parle au client KYW, pas au visiteur ; déjà couvert par la mention de pied. À reformuler ou retirer.
- **axe `aria-prohibited-attr` (serious), 10 cas sur 10** : `.pied__phrase` (`Footer.astro:9`, `data-split="lines"`) : SplitText pose `aria-label` sur un `<p>`. Correction : option `aria: false`/`aria: "none"` de SplitText ou `<p aria-label>` retiré et le texte laissé lisible.
- **axe `landmark-no-duplicate-contentinfo` (moderate), 10 cas sur 10** : le `<footer class="pied">` du site et le footer `kyw-footer` sont deux `footer` de premier niveau (`footers: 2`). Correction : donner `role="presentation"`/changer le pied du site en `<div>` ou `<section aria-label>` sans toucher au composant KYW.
- **axe `scrollable-region-focusable` (serious), accueil mobile 390 px** : `.mur__rail` (`site.css:95`, `overflow-x: auto`) ne reçoit pas le focus clavier. Correction : `tabindex="0"`, `role="region"` et `aria-label="Photos"` sur le rail.
- **Cible tactile 176x15 mobile** : lien logo « Sushi World Namur, accueil » (5 pages, `small` dans mes mesures et dans le QA). Correction : `min-height: 44px` (padding) sur le lien du logo sous 40 rem.
- **Mot-mot de pied coupé à 390 px** : « SUSHI WORL| » (le D est rogné) sur les 5 pages (`p-mob.png`, 3 colonnes) ; cause `site.css:120` `.pied__mot { font-size: clamp(2.6rem, 0.3rem + 13.2vw, 15rem); white-space: nowrap; overflow: hidden }`. Correction : 11,2vw au lieu de 13,2vw sous 40 rem, ou `text-wrap` sur deux lignes.
- **Histoire : trois tuiles chiffre égales (2007 / 286 / 15 km)** et deux blocs d'appel à l'action à la suite (« Prêt à choisir ? » puis « Croquez la vie à plein sushi ! », mêmes boutons Réserver) : motif générique « trois cartes + double CTA » (`p-desk.png`, colonne 1). Le texte (37 mots utiles sur l'enseigne, rien sur Namur) est le seul contenu possible vu le dossier, mais la page reste mince. Correction : garder deux tuiles au plus (2007 et 15 km), retirer le premier bloc CTA, et marquer la page « histoire de l'enseigne, pas de Namur ».
- **404 : message peu clair** (`404.astro:9`) : « Cette adresse est à plus de 15 km de la carte : nous n'y livrons pas. » « La carte » désigne aussi la page La carte ; un visiteur qui s'est trompé d'URL ne comprend pas que la page n'existe pas. Correction : « Page introuvable » en sous-titre (le `<title>` l'est déjà) et garder « Hors rayon » en h1.
- **Hover sans changement** (QA) : « Tout voir » (accueil, h-03 : seulement la couleur) et « La carte » nav courante (carte, h-04 : déjà soulignée, acceptable). À corriger pour « Tout voir » : soulignement épais ou flèche.
- **Phrase répétée** « Croquez la vie à plein sushi ! » : hero (sous-titre) puis CTA de pied sur chaque page (WARN audit) ; c'est l'accroche de l'enseigne, donc tolérable ; réduire à une occurrence par page serait préférable.

### F3 finitions
- 404 mobile : le sous-titre touche le h1 et les huit cercles touchent le sous-titre (`p-mob.png`, colonne 3) ; ajouter 1 rem de marge.
- Alt vides sur deux images (logo hero et photo décorative) : acceptables si décoratives ; les autres alts décrivent la photo.
- Faux positifs ignorés (leçons communes) : `skipLinkFirst: false`, WARN robots/sitemap de l'audit (présents dans le dist), `404` brute du QA, couleur « à vérifier » des 23 contrastes (axe complet sur page défilée : 0 `color-contrast`).

## Ce qui est bien (à ne pas casser)
- Le hero en huit tranches et le rideau de transition en huit tranches : l'idée est lisible, tient en mobile (`m-01-hero`) et en mouvement réduit (0 texte caché, QA).
- Les catégories de la carte « dès X € » et la page `/carte/` avec ses ancres (9 ancres vérifiées), 60 fps, 0 débordement de page, prix et nombres de pièces des menus conformes à `donnees.json`.
- La 404 « Hors rayon » (huit cercles, un plein) : une vraie page conçue, avec h1, titre, mention, noindex et pied KYW.

## Check-list de publication
Build OK ; console 0 ; requêtes en échec 0 ; liens internes et 9 ancres de carte résolus ; débordement 0 ; axe critique 0 (2 serious et 1 moderate à corriger) ; mention + logo unique + noindex sur 5 pages ; 2 faits faux (F1) : non publiable en l'état.
