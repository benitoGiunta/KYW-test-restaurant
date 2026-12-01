# Revue awwwards · La Chine (Namur) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (avant DESIGN.md) : un menu de 104 plats numérotés devenu identité (un gros « 75 » rouge sur le canard laqué, cadran téléphonique, numéros-familles « 4x, 7x, 12x », 404 « Le n° 404 n'est pas à la carte »), sur fond brun-noir, crème et rouge cinabre, et un appel téléphonique comme seul geste de réservation.

## Conditions de la revue (écarts avec la consigne)
- `QA-revue1.md` et ses planches n'existent pas : seul `QA-build.md` (01:47) existe. Ses captures (`.shots-la-chine-namur-awwwards-build/`) précèdent les corrections QA et le dist final (02:00). Elles n'ont pas servi de preuve.
- Mesures refaites sur le `dist/` actuel (serveur propre, port 4812, PID 29783, arrêté) : 5 pages (accueil, carte, histoire, réservation, `404.html` réel) × 1440 et 390 px. Scripts maison, journaux `.logs/chine-aw-r1-*.log`, planches dans le scratchpad (`chine-aw-r1/S-*.png`, lues : accueil bureau et mobile, carte bureau et mobile, histoire bureau et mobile, réservation, 404, pied, bande d'histoire). Pas de shoot complet.
- Build non relancé (aucune source plus récente que le dist ; QA-build : sortie 0, 5 pages). Hypothèse : le dist du 02:00 reflète le `src/` courant (`find -newer` vide).

## Scores /10
- Design 8 : palette tenue (noir, crème, cinabre), très grand sérif, photos du client bien cadrées, pied rouge de 081 41 47 88 ; vide noir sous « Toute la carte » sur l'accueil (d-home planche, vue 4).
- Usabilité 7 : menu mobile, CTA « Réserver » en tête à toute largeur, numéro cliquable `tel:` ; la bande de photos de l'histoire se perd à la souris (F2-1) et la règle des numéros est approximative (F2-3).
- Créativité 8,5 : le numéro de plat comme concept unique (hero, cadran, familles, 404, numéro qui défile dans le pied), propre à ce restaurant.
- Contenu 7 : tous les prix et noms de la carte confrontés à `donnees.json` (104 plats, 0 écart), horaires et adresse exacts ; quelques ajouts non prouvés (F2-2, F2-4) et un décompte contredit par les données (F2-3).
- Technique 8 : 0 erreur console, 0 requête en échec, 0 débordement de page, 32 liens (0 mort), LCP mobile CPU ×4 + 4G lente 1,0 à 1,6 s en deux passes, CLS 0, aucun fichier > 300 Ko, reduced-motion sans texte caché ; mais 2 défauts axe (F2-1, F2-5).

## Findings
Aucun F0 ni F1. Build OK, 0 console, 0 lien mort, 0 débordement, 0 axe critique, mention + logo KYW (un seul `.kyw-footer__logo`) + `noindex, nofollow` sur les 5 pages. Le verdict reste A_CORRIGER parce qu'une invention non marquée subsiste (F2-2), ce que PUBLIABLE interdit.

### F2 (mineurs)
- **F2-1 · Bande de photos de l'histoire : `scrollable-region-focusable` (serious, axe, 1440 et 390 px) et aucun indice de défilement à la souris.** `src/pages/histoire.astro:22` (`<ol class="parcours__bande">`, `overflow-x: auto`, `scroll-snap-type: x mandatory`). Preuve : axe complet ; à 1440 px les trois vignettes occupent 0 à 1793 px, la troisième (jardin) et sa légende (« …ponton de bambou ») sont coupées (planche histoire, vue 2 ; `d-bande-0.png` contre `d-bande-max.png`) ; pas de barre de défilement (scrollbar 0), pas de flèches, la molette verticale ne la déplace pas. Chromium rend la bande focusable (Tab : arrêt « parcours__bande »), donc le clavier passe, mais pas Firefox ni Safari. Correction : `tabindex="0"`, `role="group"` ou `region` avec `aria-label="Photos : la rue, la salle, le jardin"`, plus un indice visible (flèches ou « Faites glisser »), ou une disposition qui montre les trois photos entières à 1440 px.
- **F2-2 · T-invente : « au comptoir pour l'emporter ».** `src/data/site.ts:53` (page histoire). Le dossier dit « Emporter : oui » ; il ne dit rien d'un comptoir. Correction : « … en salle, au jardin quand il fait beau, ou à emporter. »
- **F2-3 · T-faux : « six canards laqués ».** `src/data/site.ts:44`, `src/pages/histoire.astro:34`. `donnees.json` compte 7 plats « Canard laqué » (n° 71 à 76 et n° 119 « spécial Sichuan », catégorie Spécialités) ; le dossier annonçait « 6 préparations ». Correction : écrire « six canards laqués dans la catégorie Canard » ou « sept plats de canard laqué », sans dépendre d'un chiffre non recompté.
- **F2-4 · Règle des numéros présentée comme exacte alors qu'elle est approximative.** `src/pages/index.astro:36` (« le chiffre des dizaines donne la famille : … 12x pour le riz »), `src/pages/carte.astro:12` (« la dizaine donne la famille »). Le « 12x » n'est pas un chiffre des dizaines, et le n° 120 « Agneau Ti Pan » est une spécialité alors que « 12x » désigne le riz (121 à 126). Correction : « les deux premiers chiffres donnent la famille (10x et 11x : spécialités ; 12x : riz, 120 excepté) » ou « les centaines et dizaines ».
- **F2-5 · `landmark-no-duplicate-contentinfo` (moderate, axe) sur accueil, carte, histoire, 404** : le pied du site (`.pied`) et celui de `kyw-footer` sont deux `<footer>` de premier niveau (la réservation n'en a qu'un). Correction : `.pied` en `<div>` ou `<section aria-label="Coordonnées">`, en laissant `kyw-footer` seul `contentinfo` (sans toucher au paquet partagé).
- **F2-6 · Procédure de commande non prouvée.** `src/pages/carte.astro:12` (« Dites le numéro au service ou au téléphone »), `src/pages/reservation.astro:38` (« Pour commander, dites les numéros de la carte au téléphone »), `src/pages/index.astro:36` (« Le numéro suffit pour commander »). Le dossier prouve « commande par téléphone » (emporter -10 %) mais pas que le service prenne les commandes par numéro. Correction : formuler en conseil (« Les plats sont numérotés sur la carte ») ou marquer « illustratif ».

### F3 (finition)
- **F3-1 · Espaces avant « : », « ; » et « ? » ordinaires (21 occurrences, 0 U+00A0)** : « Sichuan : 104 plats » (accueil), « composé : bœuf », « Hors-d'œuvre : 5 spécialités » (carte), « voulez voir la carte ? » (histoire), « téléphone : il n'existe pas » (réservation). Un retour à la ligne peut isoler la ponctuation (mobile). Correction : U+00A0 dans les données et gabarits.
- **F3-2 · `og.png` en sérif de repli** (Times/DejaVu au lieu de Boska/Switzer), « Dites le numéro » corail posé sur le « 5 » rouge (contraste faible), « 7 » coupé à gauche et collé au sous-titre. Déjà noté « non régénéré » dans ETAT.md. Correction : régénérer avec les polices du site, déplacer la baseline hors du chiffre.
- **F3-3 · Compteur « depuis 2000 » de l'histoire sans réserve** (`histoire.astro:33`) alors que la date est auto-déclarée (« à confirmer » au dossier) ; le paragraphe du dessus la précède de « D'après le restaurant », le chiffre non. Idem les méta descriptions (`histoire`), qui l'énoncent comme un fait. Correction : « d'après le restaurant » sous le chiffre.
- **F3-4 · Rail des familles de la carte coupé à 1440 px** (`UL.carte-nav__liste`, 1595/1440 px ; « 14x Ver… » tronqué à droite), sans indice. Liens focusables, donc sans gravité. Correction : fondu de bord ou retour à la ligne.
- **F3-5 · Vide noir d'environ 280 px sous « Toute la carte, du 1 au 145 » (accueil, 1440 px)** avant la section rouge des menus. Correction : réduire le padding bas.
- **F3-6 · Photos des plats, de la façade et du jardin « possiblement retouchées ou générées »** (dossier `manques`) : le site les utilise sans réserve autre que la mention générale du pied. À faire confirmer au client avant diffusion publique.

### Vérifié, non retenu (faux positifs ou non reproduits)
- `.kyw-footer__note` à 4,36:1 sur la 404 (ETAT.md) : non reproduit (axe complet après défilement : 0 `color-contrast` en violation ; contraste canvas par nœud texte sur 10 cas : 0 sous seuil).
- Chiffres du numéro de téléphone qui défilent (« 00000000 » en capture mobile) : animation d'entrée, texte final « 081 41 47 88 » atteint en moins de 1,5 s ; nom accessible porté par un `.sr-only` + chiffres `aria-hidden`.
- « Pas de sitemap ni robots » (QA-build) : `robots.txt`, `sitemap-index.xml` et `sitemap-0.xml` existent dans le dist.
- `target-size` (axe WCAG 2.2) : 0 violation sur 10 cas. Clavier : lien d'évitement en premier arrêt, focus 2 à 3 px visible, pas de piège. JSON-LD `Restaurant` avec adresse, géo, horaires, `sameAs` : présent sur les 5 pages.

## Ce qui est bien (à ne pas casser à la révision)
1. Le concept du numéro de plat, cohérent de l'accueil à la 404 et au pied (numéro qui défile), et la carte entière en HTML avec prix exacts (104 plats, 0 écart, pas de description inventée).
2. Les données pratiques : horaires regroupés « lundi, mardi, jeudi, dimanche / vendredi, samedi / mercredi fermé sauf jour férié », mention « pas de réservation en ligne », Facebook et plan au bon lien, un seul h1, `lang="fr"`, titres et descriptions uniques.
3. La tenue mobile à 390 px : composition pensée (menu, CTA, hero recomposé, carte lisible), aucun débordement, LCP ≈ 1,1 s sous CPU ×4.
