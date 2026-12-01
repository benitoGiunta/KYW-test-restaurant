# Revue awwwards · 6Boulettes · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un « ticket de composition » sombre et tomate, où quatre étapes (boulette, légume, féculent, sauce) se remplissent au défilement pendant qu'un total roule jusqu'à 12,60 €.
Scores /10 :
- design 7,5 : hero typographique « 6BOULETTES » + bol, pin des quatre étapes lisible et cohérent (P1-home-desktop), carte propre ; pénalisé par les étapes non cochées illisibles et le titre « Les sept bols » posé sur une photo.
- usabilité 7 : CTA d'appel toujours visible, menu plein écran mobile correct, 0 débordement ; scroller mobile des étapes non atteignable au clavier, cibles de pied de page à 21-22 px dès 1024 px.
- créativité 8 : signature propre à CE restaurant (ticket qui se coche, total qui roule : 0,00 → 4,45 → 9,55 → 12,60 € mesuré au scroll), repli statique complet en reduced-motion.
- contenu 7,5 : faits conformes au dossier (adresse, téléphone, horaires, prix des 7 boulettes, 7 bols, desserts, boissons, sous vide) ; un énoncé non prouvé (sauces) ; aucun avis ni récompense inventés.
- technique 8 : build OK, 0 erreur console, 0 requête en échec, 0 lien mort, LCP mobile 1,7 s (CPU x4 + 4G lente, 2 passes), CLS 0, JSON-LD Restaurant avec adresse et horaires, 1 h1 et lang=fr partout.

Méthode : `QA-revue1.md` absent. Captures du constructeur (`.shots/`, 12:35-12:45) antérieures au dernier build (12:51) et à `site.css` (12:42) : non réutilisées. Serveur propre (port 4811, PID 31339, arrêté), script maison : 5 pages x 3 largeurs (1440, 1024, 390), axe-core complet de node_modules, console, requêtes, débordement, cibles, alt, opacité cachée ; captures par pas de 300 px (planches PIL lues : accueil bureau et mobile, carte, histoire) ; reduced-motion, LCP/CLS throttlés, totaux du pin par scroll. Réservation et 404 : mesurées (axe, débordement, console) mais planches P7 non ouvertes.

## Findings
### F1 (majeurs)
- **F1-1 Contraste des étapes non cochées** (accueil ≥ 1024 px, `.step:nth-child(n) > .step__n`, `.step ul li`) : axe `color-contrast` serious, 28 nœuds, ratios 1,45 (« Étape n ») à 1,73 (listes d'options, 14 px) tant que l'étape n'est pas cochée (opacité 0,28 mesurée). Les options (« courgettes, carottes jaunes… ») sont du contenu, pas de la décoration. Correction : plancher d'opacité qui garde ≥ 4,5:1 sur le texte (ou n'atténuer que le titre en gras de 56 px à ≥ 3:1 et laisser les listes pleines).
- **F1-2 Scroller mobile des étapes inaccessible au clavier** (accueil 390 px, `ol.steps__list`, scrollWidth 1111 pour 390) : axe `scrollable-region-focusable` serious. `tabindex` et `aria-label` absents. Correction : `tabindex="0"`, `role="region"` + `aria-label="Les quatre étapes"` sur la liste, focus visible.

### F2 (mineurs)
- **F2-1 Cibles < 24 px dès 1024 px** : liens de pied de page 21-22 px de haut (`info@6boulettes.be` 152x21, « La carte » 66x21, « Commander », « Facebook », téléphone) sur les 5 pages ; accueil : « Toute la carte » 108x21 ; réservation : « Voir le plan » 90x22. À 390 px c'est corrigé (44 px). Correction : `padding-block` ou `min-height: 24px` (idéalement 44 px) sur ces liens aussi en bureau.
- **F2-2 Titre « Les sept bols » sur la photo** (carte, 1440 px, `.menu-step__side` sticky top 96 px, capture carte-d-3) : le titre, « Tout choisi » et le sous-titre passent par-dessus la photo du Sun Bowl, sous-titre illisible (« Les classiques de la maison… » coupé par la photo). Correction : colonne latérale non sticky dans cette section, ou grille décalée de la largeur de la colonne.
- **F2-3 « Plat complet dès 0,00 € »** (accueil bureau, pin) : 0,00 € s'affiche à étapes 1 à 3 cochées (mesure : scroll 2400 = 0,00 €, 2600 = 4,45 €, 2800 = 9,55 €, 3000 = 12,60 €) ; lu à l'arrêt, c'est un prix faux. Correction : afficher le total cumulé dès l'étape 1, ou « — » tant qu'il n'a pas démarré, ou fixer « dès 12,60 € » hors animation.
- **F2-4 Énoncé non prouvé** (`src/pages/histoire.astro:39`) : « Duo de tomates, liégeoise, vin blanc, AEKI : faites dans la cuisine de la maison ». Le dossier affirme les boulettes maison et des « préparations maison » en général, pas la fabrication de chaque sauce. Correction : « Les sauces : duo de tomates, liégeoise, vin blanc, AEKI », sans verbe de provenance, ou marquer `placeholder: true`.

### F3 (finition)
- F3-1 Deux `<footer>` (pied de page du site + bandeau KYW) : axe `landmark-no-duplicate-contentinfo` (moderate) sur 5 pages. Passer le bandeau KYW en `div` sans rôle, ou garder un seul `contentinfo`.
- F3-2 `<h2 class="label">Ouvert</h2>` du pied de page lit « Ouvert / Fermé le samedi… » : statut contradictoire le week-end. Renommer « Horaires ».
- F3-3 Accueil, étape 1 : « six recettes maison » mais sept entrées listées (marcassin, suggestion). Marquer « suggestion » comme sur la carte ou lister six.

### Vérifié, sans écart
Build OK ; 0 erreur console ; 0 requête échouée ; liens internes, sitemap, og.png, favicon, 404.html en 200 ; tel:, sms:, WhatsApp, mailto:, OpenStreetMap, Facebook conformes au dossier ; `noindex, nofollow` (conforme au prompt § 3.3), mention « Maquette KYW, certaines données sont illustratives. » et logo KYW (`kyw-signature`) sur chaque page ; scrollWidth = largeur de fenêtre à 1440, 1024 et 390 (les 30 éléments « débordants » à 390 px sont le scroller horizontal voulu) ; aucune image cassée ni texte masqué à l'opacité 0 ; reduced-motion : section des étapes `position: static`, tout visible ; fin du pin : total 12,60 € atteint ; h1 unique, ordre des titres correct ; alt des photos descriptifs et cohérents avec les légendes ; vouvoiement, typographie française, pas de tiret cadratin repéré.
Restent « à vérifier » chez axe (non tranchés) : 13 contrastes sur l'accueil bureau (lignes en cours de scrub), 29 sur l'accueil mobile, `aria-prohibited-attr` (1 nœud, toutes pages, probablement SplitText).

## Ce qui est bien (à ne pas casser à la révision)
1. La signature : pin des quatre étapes + total qui roule + ticket qui se coche, avec repli statique complet en reduced-motion.
2. La carte : lignes à points, prix en mono, étiquettes « végé » et « suggestion, nouveauté », données fidèles au dossier (7 boulettes, 7 bols, desserts, boissons, sous vide).
3. Performance et sobriété : LCP mobile 1,7 s, CLS 0, page la plus lourde ~500 Ko, polices woff2 seules ; mobile pensé (hero recomposé, menu plein écran, bande d'étapes à défilement).
