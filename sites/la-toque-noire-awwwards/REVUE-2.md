# Revue awwwards · La Toque Noire Ristorante · passe 2
Verdict : A_CORRIGER (0 F0, 0 F1, 0 F2, 5 F3) — publiable en l'état ; les F3 sont de la finition, non bloquants.

Lecture en une ligne de l'idée du site (inchangée depuis la passe 1) : une carte italienne typographique, noir encre et crème, Bodoni géant avec un mot en italique rouge, une toque tracée, un liseré tricolore en fil rouge et un rideau qui se lève entre les pages ; aucune photo.

Base : `REVISION-1.md` est absent ; les corrections annoncées sont celles du commit b8ce9db9 (« F1-1, F2-1 à F2-6 »), vérifiées dans le diff de `src/` et dans le `dist/`. `dist/` (21:42) est postérieur à `src/` (21:40) et aux captures QA-revue2 (21:44 à 21:47, accueil, carte, 404 brute) : réutilisées. Mesures propres sur le port 4793 : axe-core complet, 5 pages (dont la vraie `404.html`) x 1440 et 390 px, console, requêtes, débordement, balises ; captures ciblées du rail de la carte à 390 px, de Histoire (1440 et 390) et de Réservation (1440) ; planches QA accueil et carte lues.

## Vérification des corrections annoncées
- F1-1 (phrases de travail) : CORRIGÉ. La note « Le dossier de la maison ne dit pas… » a disparu de Histoire (`tq-p2-hist-d.png`, `hist-m.png`), la ligne « Le parking et la privatisation… à demander à la réservation » a disparu de Réservation (`dist/reservation/index.html` : « parking » absent).
- F2-1 (rail de la carte à 390 px) : CORRIGÉ. `.carte__rail` : masque dégradé `calc(100% - 48px)` + `padding-right: 48px` ; la 5e entrée « Vins blancs ital… » s'estompe visiblement (capture rail-0) et, en bout de défilement, « Fin de repas / Desserts / Cafés et thés / Digestifs » est entièrement lisible sans être fondu (capture rail-end). Le `h2` « Table » répétant le rail est masqué visuellement (1 px) sur mobile : l'étiquette TABLE n'est plus doublée.
- F2-2 (deux `contentinfo`) : CORRIGÉ. `.site-footer` est une `section aria-label="Coordonnées du restaurant"`, les citations utilisent `<p class="echos__src">` ; axe complet = 0 violation sur 5 pages x 2 largeurs, un seul `footer` (`kyw-footer`) par page.
- F2-3 (avis Takeaway déplacé) : CORRIGÉ. Extraits : « Absolument délicieux. » (Google via Restaurant Guru, présent dans `donnees.json`, sans date, aucune date affichée) et « Tagliata di manzo parmesan délicieux. » (Takeaway.com, décembre 2025, conforme).
- F2-4 (répétitions de Réservation) : CORRIGÉ. « Ferme le dimanche » et la ligne commande en ligne retirées ; il reste la ligne des pâtes enfant à 16,50 € (présente à la carte). « Emporter » n'apparaît plus que dans le chapeau et le bouton (`tq-p2-resa-d.png`).
- F2-5 (JSON-LD) : CORRIGÉ. `url` = `https://kyw-test-restaurant.vercel.app/la-toque-noire/awwwards/` ; seul le service du soir (lun-sam 18:30-22:00) est déclaré, le midi, « à confirmer par téléphone » dans le texte, ne l'est plus.
- F2-6 (« 30 lignes à table ») : CORRIGÉ. Phrase d'accueil : « 30 plats chauds et froids avant les desserts » sans « tiramisu maison » ; 30 = 11 + 11 + 5 + 3, cohérent.

## Gates de publication (mesurés, dist actuel)
Build OK (dist 21:42, 5 pages) ; 0 erreur console et 0 requête en échec sur 10 chargements ; 0 lien mort (11 liens internes, tous 200) ; 0 débordement horizontal (1440 et 390) ; axe 0 violation (toutes pages) ; un seul `h1`, `lang="fr"`, `noindex, nofollow` (conforme au prompt § 3.3), mention « Maquette KYW, certaines données sont illustratives » et un seul `.kyw-footer__logo` sur chaque page ; 0 fait faux ni invention non marquée (aucun nouveau texte factuel ; l'extrait ajouté vient de `donnees.json`). Perf (QA-revue2) : LCP mobile 1016 à 1056 ms, CLS ≤ 0,01, page la plus lourde ~157 Ko.

## Scores /10
- Design 8 : système tenu, hero plein écran, Histoire désormais sans note parasite (`tq-p2-hist-d.png`) ; toujours aucune photo, la colonne gauche de « Sous la toque » reste vide.
- Usabilité 8 : rail de la carte lisible avec indice de défilement, appel et réservation à un geste, menu mobile correct.
- Créativité 7 : rideau tricolore, toque tracée, liseré au repos ; trio noir/crème/rouge reste attendu.
- Contenu 7 : faits et prix exacts, textes de travail retirés ; Histoire reste courte (trois phrases, un nom).
- Technique 9 : 0 console, 0 axe, 0 débordement, LCP ~1,0 s.

## Findings restants (non bloquants)
### F3 finition
- **F3-1 « ? » orphelin à 390 px** (`src/pages/index.astro:75`, capture `home/m-05-scroll` de la planche QA) : le titre « Une table&nbsp;? Appelez. » passe en `data-split="lines"` ; le découpage en lignes ignore l'espace insécable et affiche « Une table / ? Appelez. » (le point d'interrogation commence la 2e ligne). Correction : coller « table » et « ? » dans un même mot du split (`<span class="nowrap">table&nbsp;?</span>` ou lier par U+2060), ou découper en mots sur les seuls espaces ordinaires.
- **F3-2 (reste de la passe 1) Typographie de la carte** (`src/data/carte.json`) : 8 apostrophes droites, « stracciatella(farce de la burrata) » sans espace (visible `la-toque-noire-item/m-02-scroll.png`), « Sambucca », « Grecco di tufo », « Italian coffee », « Gambas poêlés ». Texte client recopié : à corriger ou à laisser pour la fidélité ; décision du superviseur.
- **F3-3 (reste) Lien « Commander en ligne »** vers `latoquenoire.eatbu.com` alors que la commande livraison est sur Takeaway.com au dossier ; libellé à trancher.
- **F3-4 (reste) `og.png`** : 140 px noirs vides sous le hero, non revérifié (`og.png` inchangé depuis la passe 1).
- **F3-5 (reste) Définition du crusco** (« poivron séché de Basilicate, croquant sous la dent ») : glose éditoriale non prouvée par le dossier, toujours présente sur Histoire.

Faux positifs à ne pas corriger : le QA annonce une violation `color-contrast` sur la « 404 » (`.kyw-footer__note`, 4,36:1) : c'est la réponse brute de `serve.mjs` ; la vraie `404.html` passe axe à 0 ; `skipLinkFirst: false`, WARN robots/sitemap, « survol couleur seule » du téléphone.

## Ce qui est bien (à ne pas casser)
1. Le hero et le rideau de transition (planche accueil, `d-90-transition-*`) : nom en Bodoni géant, CTA dans l'écran à 1440 et 390 px.
2. La carte : 66 lignes exactes, rail mobile désormais lisible jusqu'au bout.
3. Hygiène technique : un seul landmark `contentinfo`, JSON-LD honnête (adresse, horaires du soir), 0 erreur, 60 Ko de JS.
