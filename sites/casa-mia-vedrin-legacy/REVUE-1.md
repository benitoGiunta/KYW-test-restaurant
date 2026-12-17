# Revue legacy · Casa Mia (Vedrin) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une pizzeria de village en mode sombre, photo de salle plein écran puis la carte complète (150 lignes, 7 onglets) en liste typographique, horaires et téléphone en bas ; sobre, efficace, peu mémorable.

Méthode : QA-revue1.md et planches (dist 16:09 postérieur à src, QA 16:17 postérieur au dist, réutilisés) ; en plus 3 mesures ciblées (axe-core de node_modules 2 pages x 2 largeurs, CLS avec sources, vraie `404.html`, menu mobile, onglets, sans JS), sloplint `--url` (atmospheric), comparaison par script des 150 lignes de `carte.json` avec `donnees.json`. Captures ciblées : `.shots-casa-mia-vedrin-legacy-revue1/cible/`.

Scores /10
- Design 7 : palette noir chaud + orange, hero lisible sur scrim (d-01-hero), carte nette (m-02/m-03) ; mais photo de 800 px étirée à 1440 px (x1,8) et deux grands vides (~250 px sous le rail, d-06-scroll).
- Usabilité 8 : onglets de carte fonctionnels (12 plats « Desserts » affichés au clic), menu mobile ouvert/fermé au clic sur un lien, `tel:+3281215022` partout, 0 erreur console, sans JS les 7 panneaux restent visibles.
- Créativité 5 : mise en page générique « carte sombre » ; le seul parti pris est la numérotation 01 à 06 du rail, qui est de la décoration.
- Contenu 8 : 150 lignes de carte identiques à `donnees.json` (noms, descriptions, prix : 0 écart, script) ; faits, horaires, adresse, téléphone exacts ; aucune invention (pas d'avis, pas d'e-mail, pas d'année).
- Technique 7 : build OK, 0 débordement, 0 requête en échec, LCP 452/780 ms, FPS 60 ; CLS 0,13 mobile / 0,072 bureau (seuil 0,05) et 2 violations axe modérées.

## Findings
Aucun F0 ni F1. Build OK, 0 erreur console, 0 lien interne mort (ancres `#carte`, `#maison`, `#horaires` existent ; 404 reprend les mêmes ancres vers l'accueil, valides), 0 fait faux, mention « Maquette KYW, certaines données sont illustratives », logo KYW et `noindex` présents sur `index.html` et `404.html`.

**F2-1 · CLS au-dessus du seuil (mobile 0,13, bureau 0,072).**
Preuve : report.json (cls 0,13 / 0,072) ; mesure PerformanceObserver : sources `DIV.hero__in` (mobile, bureau) et `NAV.nav__links`, `DIV.nav__end` (bureau). Cause : polices Sofia Sans Extra Condensed et Barlow chargées depuis Google Fonts sans préchargement ni métriques de repli (`Base.astro:44`), le titre du hero et l'en-tête changent de taille au passage de la police.
Correction attendue : héberger les deux polices en woff2 dans `public/` avec `<link rel="preload" as="font" crossorigin>` et `font-display: swap` plus un `@font-face` de repli avec `size-adjust`/`ascent-override` pour la police d'affichage ; cible CLS <= 0,05 mesurée à 390 et 1440. Cela règle aussi les 4 WARN « police TTF » de audit.mjs.

**F2-2 · Deux landmarks `contentinfo` (axe `landmark-no-duplicate-contentinfo`, moderate, accueil et 404.html).**
Preuve : axe sur `.foot` à 1440 et 390. Le `<footer class="foot">` du site (`components/Footer.astro`) s'ajoute à celui du paquet KYW.
Correction : remplacer `<footer class="foot">` par `<div class="foot">` (ou `<section aria-label="Coordonnées">`) ; ne pas toucher au paquet `kyw-footer`.

**F2-3 · Plan de titres : 150 plats en `<h4>` (axe `heading-order`, moderate).**
Preuve : axe, nœud `#panel-pizzas .row:nth-child(1) > h4` ; 172 titres dans `index.html`. `Carte.astro:28` met chaque plat en `h4` (et `group__title` aussi en `h4`, même niveau que les plats).
Correction : plats en `<p class="row__nom">` (ou `<strong>`) avec la même classe de style (`.row h4` dans `page.css:101`), `h4` réservé aux sous-groupes ; vérifier axe sans `heading-order`.

**F3-1 · Photo du hero agrandie 1,8 fois.** `01-salle.jpg` fait 800 px de large, affichée à 1440 px (mesure `nat800 disp1440`) ; tolérable grâce au scrim (d-01-hero), flou léger sur les chaises. Correction : appliquer un `max-width` au visuel du hero (ou assombrir davantage le haut) ; sinon accepter, c'est la seule photo > 600 px du dossier.

**F3-2 · Numérotation décorative du rail « À table ».** `index.astro:65` écrit `01` à `06` devant chaque légende (d-06-scroll) : chiffres décoratifs de la liste AI slop. Correction : supprimer le `<span>` numéroté.

**F3-3 · Vides et rythme.** Écart de 250 px environ sous les légendes du rail avant « Horaires et adresse » (d-06-scroll) ; sloplint : écarts entre sections 120/137/240/265/256/234/60 px, donc irréguliers. Correction : un seul pas de section (`--section-gap`) entre les blocs, réduire le bas de `.rail-sec`.

**F3-4 · Horaires répétitifs.** « 18 h 00 à 22 h 00 » 4 fois (WARN audit) et bouton « Réserver au 081 21 50 22 » 4 fois (en-tête, hero, carte, horaires). Correction : regrouper « Mercredi, jeudi, samedi, dimanche · 18 h 00 à 22 h 00 » (vendredi à part avec midi) ; garder 3 CTA au plus. Note : la réservation par téléphone est celle de `donnees.json` (`reservation.outil`), le dossier la dit « supposée, à confirmer » : le texte ne doit pas aller au-delà de « Réserver au … ».

**F3-5 · Survol.** Sans retour visuel : onglet « Pizzas » (actif) et logo « Casa Mia » ; 5 liens changent de couleur seulement (report hover). Correction : soulignement ou décalage au survol du logo ; mineur.

**F3-6 · Sloplint (atmospheric) : 1 FAIL, 2 REFLEX.** FAIL « 151 mots sur un écran » et REFLEX « titres plus près de ce qui précède » sont inhérents à une carte de 150 lignes (leçon revue) ; à ne pas corriger, sauf l'effet des `h4` traité en F2-3.

Faux positifs écartés : `skipLinkFirst` false (le lien « Aller au contenu » est le premier arrêt), WARN robots.txt/sitemap (page `noindex`), « 404 sans h1 / contraste 4,36:1 `.kyw-footer__note` » (réponse brute de serve.mjs ; la vraie `404.html` a h1, title « Page introuvable, Casa Mia », 0 violation de contraste), `--nav` « aucun lien trouvé » (liens d'ancre, menu testé par clic réel), « contrast à vérifier : 12 » (texte sur photo à scrim : calcul : titre et chapeau clairs sur bas du dégradé quasi opaque ; `--color-muted` oklch 64 % sur `--color-paper-2` ≈ 5,8:1).

## Ce qui est bien (à ne pas casser à la révision)
1. La carte : fidèle au dossier (150/150 lignes), onglets accessibles au clavier, lisible à 390 px, tout visible sans JS.
2. Le hero : photo réelle de la salle, titre condensé, CTA « Réserver au … » et « Voir la carte » dans la première vue, LCP 452 ms.
3. Pied de page et honnêteté des données : mention maquette, logo KYW, `noindex`, carte datée du 10 octobre 2023 avec « prix à confirmer », aucun avis ni e-mail inventé, JSON-LD limité à l'adresse, au téléphone et aux horaires.
