# Revue portfolio · La Dolce Vita (Boninne) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une pizzeria de village en guinguette papier crème et rouge tomate, avec des « tirages » photo inclinés à saisir, une carte complète de 86 plats et un dock de navigation en pastille sur mobile.

Méthode : lecture de `QA-revue1.md` et des planches `home`, `pizzeria-de-boninne-item` (carte) ; texte comparé à `donnees.json` / `dossier.md` (dossier du client) ; captures complémentaires ciblées sur le `dist/` actuel (build commité b40f2d49, serveur 127.0.0.1:4531 arrêté) : 7 pages x 3 largeurs (1440, 390, 320) avec console, requêtes, débordement, métadonnées, 4 captures mobiles par page (histoire, terrasse, emporter, réservation, 404 : non couvertes par le QA), mesure du dock en bas de page, contraste calculé sur tout le texte. Aucun build relancé (QA : build exit 0, 7 pages).

## Scores /10
- Design : 7. Palette noir et or du logo, objets dessinés (parasol, pizza, bouteille, tomate), tirages inclinés et dock en pastille cohérents (`home/planche.png`, `m-01-hero`) ; plombé par une seule photo recadrée cinq fois et par des titres à accent italique sur presque chaque section.
- Usabilité : 8. 0 débordement à 320, 390 et 1440 (`scrollWidth` = largeur de fenêtre sur les 21 mesures), 0 cible < 24 px, dock mobile qui ne recouvre pas le pied de page en bas de défilement (dock 789-832 px, logo KYW 705-751 px sur les 7 pages à 390 x 844), liens internes tous en 200.
- Créativité : 7. Objets saisissables, transition rouge pleine page (`d-90-transition-b`), faux avis penchés ; mais motifs répétés (eyebrow + titre à mot italique, trois cartes égales).
- Contenu : 6. Données du client fidèles (86 plats et prix identiques à `donnees.json`, adresse, téléphone, horaires, « depuis 12 ans »), placeholders marqués ; mais une phrase fausse sur tout le site (F1) et une contradiction sur la réservation.
- Technique : 9. 0 erreur console, 0 requête en échec, LCP mobile 1,1 s, CLS 0,021 max (`report.json`), axe 0 sur accueil et carte, `lang="fr"`, un seul h1 par page, JSON-LD `Restaurant`, `noindex, nofollow` partout (conforme au prompt de production), robots.txt et sitemap-index servis en 200.

## Findings

### F1 majeur
- **T-faux-1 · « Service du soir du mardi au samedi » dans le bandeau d'état, sur les 7 pages.** `src/components/Marquee.astro:5` (`base`) : le texte est fixe (« Service du soir ») alors que les horaires du dossier sont midi ET soir (mardi à samedi, 12:00-14:00 et 18:00-22:00, `donnees.json` > `horaires`, `dossier.md` § Pratique « midi et soir »). Preuve : `dist/.../index.html` bandeau, captures `m-01-hero` (`SERVICE DU SOIR DU MA…`), `m-histoire-0`, répété 2 fois par page (audit.mjs WARN « Horaires du jour Service du soir du mardi au samedi… »). Correction : « Service midi et soir du mardi au samedi », idéalement calculé depuis `site.horaires[].creneaux` (midi si un créneau commence avant 15 h, soir si après 17 h).

### F2 mineur
- **T-incoh-1 · Le bandeau annonce « Réservation en ligne via le formulaire du site actuel » ; la page Réserver dit « Pas d'outil de réservation en ligne pour l'instant ».** `Marquee.astro:5` (`Réservation en ligne via ${site.reservation.outil}`) ; `donnees.json` > `reservation.outil` = « Formulaire de contact (sujet Réservation) et téléphone », `dossier.md` « pas de réservation en ligne ». Preuve : `pdb-index` texte du bandeau vs `reservation/index.html` (chapeau). Correction : « Réservation par téléphone ou formulaire » (déjà la formule du pied de page).
- **S-slop-1 · Eyebrow au-dessus de titre + mot en italique accentué sur presque chaque section.** « La maison / Un four, une famille », « Le menu / Du four à la table », « Avis / Ils en parlent », « Horaires / Quand venir », « Au feu de bois, en famille » (mot « famille » en italique), « Un événement privé ? » (`m-terrasse-1`), « Votre demande », « Cette table n'existe pas » (`m-404html-1`). Preuve : `home/planche.png` (d-04 à d-07), `m-histoire-0`, `m-reservation-3`. Correction : garder l'eyebrow et l'italique sur 2 sections au plus (accueil : hero et menu), titres sobres ailleurs.
- **S-slop-2 · « Trois promesses » : trois cartes égales (« Four à bois traditionnel », « Ingrédients frais », « Recettes authentiques ») avec icônes décoratives.** Page `/histoire/`, `m-histoire-1` et `m-histoire-2` : la carte « Ingrédients frais » est une grande tuile beige quasi vide avec une tomate, puis la fourchette, ce qui dilue le propos (3 écrans mobiles pour 3 mots). Correction : une seule ligne ou une liste serrée de trois puces, ou fusionner dans le paragraphe d'histoire.
- **C-photo-1 · Une seule photo (le four) recadrée cinq fois + le logo, répétée en bandes identiques sur accueil, histoire, terrasse, emporter.** Preuve : `m-histoire-2`, `m-terrasse-2`/`3`, `m-emporter-3`, `home/planche.png` d-02/d-03 (tirages « Sortie du four », « Le feu de bois », « Tomate, mozzarella », « La croûte », « À partager » : mêmes pixels). Tous marqués « illustratif » (correct), mais la légende « Tomate, mozzarella » et « À partager » décrit un plat que la photo ne montre pas toujours (c'est la même pizza). Correction : ne garder que 3 tirages distincts par page, ou tirer des photos libres de plats variés (notes de construction : `photos.mjs`) ; légende neutre « Photo d'illustration ».
- **C-repet-1 · Horaires répétés trois fois sur l'accueil (section « Quand venir », pied de page, bandeau) et deux fois ailleurs.** Audit WARN « 12:00 à 14:00, 18:00 à 22:00 » 10 fois sur accueil et réservation. Correction : sur l'accueil, retirer le tableau du pied de page ou le bloc « Quand venir », pas les deux.

### F3 finition
- **T-typo-1 · Espace ordinaire avant « : » et « ! » (« à la maison : à emporter », « Buon appetito ! »).** `grep` de U+00A0 avant « : » dans `emporter/index.html` : 0 occurrence. Risque de retour à la ligne avant la ponctuation. Correction : espace insécable avant « : », « ? », « ! » dans les chaînes (`site.ts`, pages).
- **A-deco-1 · Filigrane géant « Avis » : contraste calculé 2,53:1 (rouge #b8351f sur #fffdf8, 232 px).** Mesure de contraste sur 6 pages (seul texte sous le seuil). Décoratif et sous le texte des cartes (`m-home-2`), mais lu par les lecteurs d'écran : mettre `aria-hidden="true"` ou vérifier qu'il l'est déjà.
- **N-nav-1 · Le dock mobile ne propose pas « Contact »/« Réserver »** (5 entrées : Accueil, Carte, La maison, Terrasse, À emporter) ; l'accès à la réservation passe par le bouton « Réserver » en haut. Acceptable, à signaler : le bouton reste visible à chaque capture mobile.

### Écartés (faux positifs, pas des défauts)
- QA « 404 : axe color-contrast + cible 128 x 20 » : la page capturée est la réponse brute de `serve.mjs` (`/__shoot-missing-page-…`, leçon commune). `404.html` du site mesuré directement : 0 cible < 24 px, pied de page #55646a sur #f3f2ef, 1 h1, `lang="fr"`, title « Page introuvable | La Dolce Vita », noindex, mention présente (captures `m-404html-0` à `3`).
- QA « WARN pas de robots.txt / sitemap » : `robots.txt`, `sitemap-index.xml`, `og.jpg`, `favicon.svg` répondent en 200 sous `/pizzeria-de-boninne/portfolio/`.
- « Lien d'évitement en premier : non » : le lien « Aller au contenu » existe (premier texte du DOM), faux positif connu.
- `contrastNeedsReview` 27 (accueil) : tous les textes mesurés à la main passent (seuil 4,5 ou 3 selon la taille), sauf le filigrane ci-dessus.
- `kyw-signature` absent des pages : le paquet `packages/kyw-footer` rend `.kyw-footer` + `.kyw-footer__logo` (un seul logo, « Réalisé par » + lien kyngroup.be) ; conforme.

## Critères de PUBLIABLE
Build OK (QA), 0 erreur console, 0 lien interne mort, 0 débordement (320/390/1440), 0 violation axe critique, mention + logo + noindex présents sur les 7 pages, 0 invention non marquée (faux avis étiquetés « Exemple d'avis », terrasse marquée, placeholders signalés). Manque : 0 fait faux (T-faux-1). Aucun F0.

## Ce qui est bien (à ne pas casser)
1. Carte : 86 plats et prix identiques au dossier (script de comparaison : 0 écart hors la graphie « bœuf »), badges « Nouveau » sur les nouveautés, lisible à 320 px (`m-02-scroll` carte).
2. Honnêteté des données : pages terrasse et emporter qui disent ce qui est à confirmer (livraison zone et frais, canette offerte, emballage 1,50 €), faux avis étiquetés, formulaire de démonstration annoncé comme tel et renvoyant vers le formulaire de la maison.
3. Mobile pensé : dock en pastille qui laisse le pied de page KYW lisible en bas de page, hero composé (titre, trois objets, deux CTA), 0 débordement à 320 px.
