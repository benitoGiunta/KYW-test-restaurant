# Revue legacy · Le D'Arville · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un site de ferme gastronomique en vert forêt profond, titres Prata, une seule pilule jaune-vert « Réserver », façade et plats en photo, sobre et éditorial, sans animation.

Scores /10 :
- Design 7 : palette vert/jaune cohérente, pas de crème-terracotta ni de cartes égales, mais pages intérieures très vides (chèque cadeau : 3 lignes sur 808 px de `main`) et texte courant à 14 px sous un h1 de 80 px (planche `dar1-pl-d1.png`).
- Usabilité 8 : navigation à 7 entrées + pilule, burger `popover` qui s'ouvre et se ferme à Escape (8 liens), onglets de menus à `role=tab` (clic + flèche droite OK), Réserver présent partout ; 8 cibles de 22 px de haut en pied de page desktop.
- Créativité 6 : identité nette mais générique pour une « table de ferme » ; aucun parti pris propre à la ferme, au vivier ou au point d'eau au-delà des photos.
- Contenu 7 : faits tous confrontés à `donnees.json` et `site-actuel/` (menus, 20 plats, prix, horaires, congés, tél., e-mail), 0 faux ; une attribution non prouvée (Villa) et une note interne laissée dans la page carte.
- Technique 8 : build OK (9 pages), 0 erreur console, 0 requête en échec, 0 lien mort (liens internes confrontés aux fichiers de `dist/`), scrollWidth = fenêtre sur 9 pages × 1440/390 px, 0 violation axe grave ou critique ; LCP mobile 1080 ms et CLS ≤ 0,015 (QA) ; pas de JSON-LD ni d'OG.

Preuves : QA-revue1.md (3 pages sur 9 capturées, 404 brute de serve.mjs), planches `.shots-le-darville-legacy-revue1/home/planche.png` et `le-darville-item/planche.png` ouvertes ; les 6 pages non couvertes (traiteur-noel, seminaires, chambres-barabas, cheque-cadeau, reservation, photos) + `404.html` réelle mesurées par script maison (axe-core de `node_modules`, console, requêtes, débordement, balises, 9 pages × 2 largeurs) et capturées en pleine page (1440 et 390 px). `dist/` (08:38) postérieur à `src/` (aucun fichier plus récent), captures du QA postérieures au `dist/`.

## Findings (par gravité)

### F0 bloquant
Aucun.

### F1 majeur
- **T-invente-1** · `src/pages/seminaires.astro:11` · « La villa est à 200 mètres du restaurant, Rue de Barabas 81. Terrasse, piscine et parking privé. » La piscine chauffée est prouvée (page chambres), pas la terrasse ni le parking privé de la Villa : `site-actuel/pages/seminaires.html` ne donne « Terrasse - Jardin - Banquet - Réception - Séminaire - Parking privé » que comme pied de page commun, rattaché à l'adresse du restaurant (dossier : « parking privé (site) » sous Pratique). Correction : ne garder que « piscine » ou remplacer par « Capacités, terrasse et parking : à confirmer » (marqué illustratif).

### F2 mineur
- **F2-1 SEO/méta** · aucune page n'a de JSON-LD `Restaurant` (`grep -c ld+json` = 0 sur les 9 pages), alors que le prompt § C exige adresse et horaires structurés. Correction : un bloc `Restaurant` (nom, adresse Rue d'Arville 94, 5100 Wierde, téléphone, `openingHoursSpecification` jeudi soir / vendredi-samedi midi et soir / dimanche midi sans heures inventées) dans `layouts/` pour l'accueil et la page réservation ; `Hotel`/`LodgingBusiness` non requis.
- **F2-2 note interne publiée** · `src/pages/menus-et-carte.astro:34` · « Les prix des desserts à la carte ne figurent pas sur le site d'origine. » parle de la source, pas du restaurant : un client lirait une note de production. Correction : « Prix des desserts : à confirmer » (même forme que les autres manques) ou retirer.
- **F2-3 lisibilité** · le texte courant (`p`, `li`, légendes) est à 14 px à 1440 et à 390 px, le pied de page à 12 px (mesure `getComputedStyle` sur accueil, traiteur, séminaires, chèque cadeau, réservation) ; sous un lead de 21 px et un h1 d'environ 80 px, les paragraphes de `traiteur-noel` et `seminaires` paraissent minuscules (planche `dar1-pl-d1.png`). Correction : texte courant à 16 px minimum (1 rem), pied de page à 14 px.
- **F2-4 pages creuses** · `cheque-cadeau` (3 lignes + « Montants et modalités : à confirmer » + un bouton), `seminaires` et `traiteur-noel` (un paragraphe + « à confirmer ») laissent 100 à 150 px de vide entre le sous-titre et le contenu à 1440 et 390 px et ne disent rien d'utile sans le téléphone. Correction : réduire l'espace entre sous-titre et contenu (`.page-head` + premier bloc), ajouter ce que le dossier permet déjà (séminaires : cours de cuisine, formations, réceptions déjà en texte ; chèque cadeau : « chèque cadeau » disponible, sans montant) ou fusionner chèque cadeau dans la page réservation ; ne pas inventer de montants.
- **F2-5 landmark** · axe `landmark-no-duplicate-contentinfo` (moderate) sur les 9 pages : le pied du site et `kyw-footer` sont deux `<footer>` de premier niveau (mesure : `footer` = 2). Correction : passer le pied du site en `<div>`/`<section aria-label>` ou lui retirer le rôle contentinfo ; garder `kyw-footer`.

### F3 finition
- **F3-1 typographie** · espaces ordinaires à l'intérieur des guillemets « Tendance de saison » et avant « : » (extrait de `menus-et-carte/index.html` : `« Tendance de` avec U+0020) ; sur mobile, « Menu « » peut se retrouver seul en fin de ligne. Correction : U+00A0 dans les données (`data/`), sans toucher aux apostrophes.
- **F3-2 libellé** · `src/pages/index.astro:67` · bloc « 23 h / room service, jusqu'à » : le chiffre précède le libellé qui se lit « 23 h, room service, jusqu'à » (planche `m-04-scroll.png` de la home). Correction : « room service jusqu'à 23 h » comme sur la page chambres, ou valeur « 23 h » avec libellé « room service, jusqu'à » placé avant.
- **F3-3 cibles** · 8 liens de pied de page de 22 px de haut à 1440 px (tél., e-mail, 6 liens du site), sous les 24 px de WCAG 2.5.8 ; 0 en mobile. Correction : `padding-block` de 2 px ou `line-height` plus haut sur `.kyw-footer__link` et les liens du pied du site (celui du paquet `kyw-footer` ne se repeint pas : agir sur le pied du site).
- **F3-4 méta** · pas de `og:image` ni de `og:title`, pas de `canonical` (`noindex` posé, donc sans effet moteur ; seul le partage de lien en pâtit) ; polices Prata et Manrope chargées depuis Google Fonts (`layouts/…:22`) plutôt qu'en local : 1 requête externe et un échange de police au chargement (CLS mesuré faible : 0,001 à 0,015). Correction : OG minimal avec la façade, polices en local si le temps le permet.
- **F3-5 poids** · `photos/facade-1600.webp` pèse 366 Ko (5 fichiers `-1600.webp` > 300 Ko : voile-rouge, jardin, façade, étang, tables) ; servis en desktop seulement. Correction : qualité 70 sur ces cinq fichiers.
- **F3-6 404 desktop** · sur `/404.html` à 1440 px, le pied KYW s'arrête à 866 px et laisse 34 px de fond sombre sous la bande claire (page de 900 px). Correction : `min-height: 100dvh` en colonne flex sur le corps pour coller le pied en bas.

## Faux positifs écartés (à ne pas corriger)
- QA : violation axe `color-contrast` sur la « 404 » (4,36:1, `.kyw-footer__note`) : réponse brute de `serve.mjs` ; axe complet sur `/404.html` réelle : seul `landmark-no-duplicate-contentinfo` (F2-5).
- QA : `skipLinkFirst: false` : le premier arrêt de Tab est « Aller au contenu » (ordre relevé par le QA lui-même).
- QA : « Hover sans changement » (2 par page) : liens soulignés, non retenu.
- Bande sombre sous la bande KYW sur les captures pleine page mobiles : artefact de `fullPage` (le bas du `kyw-footer` coïncide avec `scrollHeight`, écart 0 mesuré sur 5 pages × 2 largeurs ; la capture de fenêtre m-06 de la home n'en montre aucune).
- Variante legacy : pas d'animation d'entrée (thème « still », waivers 44c, 83, 62 déjà documentés dans RAPPORT.md) ; aucun `reduced-motion` à traiter (0 mouvement).

## Vérifié sans écart
- Faits : adresse, tél. (081 46 23 65, lien `tel:+3281462365`), e-mail, horaires (lundi à mercredi fermé, jeudi soir, vendredi-samedi midi et soir, dimanche midi), congés 2027, menus 73/90/45/28 €, accords 40/50 €, plats 30 à 70 €, fromages 22 €, petit déjeuner 18 €, room service 23 h, 200 m : 0 faux. Aucune note Google, aucun avis, aucun Instagram, aucune année d'ouverture : conforme au dossier (`null`).
- Placeholders : 4 slots « à confirmer » (heures des services, modalités traiteur, montants chèque cadeau, capacités séminaires) visibles et honnêtes.
- Liens externes : Facebook /ledarville/ et /LaSuiteDuDArville/, TripAdvisor (fiche Namur), ledarville.be/reservation/ (Zenchef), mentions légales du client : cohérents avec le dossier ; `doc/darville-vins-26-11-20.pdf` est un vrai PDF de 8 pages (2,2 Mo).
- Pages : `lang="fr"`, un seul `h1`, `noindex` sur 9/9, mention « Maquette KYW, certaines données sont illustratives » 9/9, un seul logo `.kyw-footer__logo` 9/9, `<title>` uniques et propres (« Menus et carte, Le D'Arville à Wierde »), alts descriptifs et conformes à `photos/index.json` (aucun alt vide, aucun nom de personne sans preuve).
- Tiret cadratin et apostrophe droite : 0 dans le texte visible.

## Ce qui est bien (à ne pas casser à la révision)
1. La composition accueil : hero titre gauche / façade en vigne vierge à droite, puis menus en onglets accessibles (`role=tab`, flèches, panneaux `display: none`), lisible à 390 px ; ne pas toucher à la hiérarchie ni à la pilule « Réserver ».
2. La carte en lignes (nom, description, prix aligné à droite, filets fins) sur la page Menus et carte : 20 plats exacts, lisible desktop et mobile, avec le lien vers le PDF des vins.
3. L'honnêteté des données : « à confirmer » plutôt que des inventions, mention et pied KYW en place partout, 0 débordement, burger plein écran propre.
