# Revue legacy · Yangguofu Malatang Namur · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site (sans relire DESIGN.md, avis formé en passe 1 et confirmé sur les captures de la passe 2) : un menu de rue chinois brun prune et orange de marque, dont le prix au poids (3,49 € / 100 g) est posé comme un ticket de pesée sur la photo du bol ; sobre, lisible, trois pages (accueil, contact, 404).

Scores /10 :
- design 7 : inchangé, palette cohérente avec le logo, ticket de pesée lisible (`home/planche.png`) ; la 404 reprend le chrome du site (`404-1440.png`, titre Yeseva, bouton orange, pied complet).
- usabilité 8 : 0 violation axe sur 3 pages x 5 largeurs, burger et 404 corrects à 390 px, « Aujourd'hui » juste sous 3 horloges (lundi, samedi, dimanche).
- créativité 6 : inchangé, l'idée est dans le ticket et le curseur ; le reste est un gabarit propre.
- contenu 8 : faits identiques à la passe 1 (aucun texte réécrit hors horaires) ; horaires regroupés fidèles au dossier, dimanche « à confirmer » ; JSON-LD sans `aggregateRating`.
- technique 9 : axe complet 0 violation, 0 débordement de 320 à 1440 px, 0 erreur console hors tuiles Google, 1 `<footer>`, 1 logo KYW, noindex et mention sur les 3 pages.

Méthode : `dist/` (21:35:56) postérieur à `src/` et `public/` (`find -newer` vide), captures du QA-revue2 (21:41-21:43) postérieures au dist, donc réutilisées ; 3 planches lues (`home`, `yang-guo-fu-item`, `404`) ; la « 404 » de QA est la réponse brute de `serve.mjs` : ouvert à part `/yang-guo-fu/legacy/404.html` (captures `1440` et `390`). Script maison (axe-core complet de `node_modules`, console, requêtes, débordement, h1, lang, noindex, mention, `footer`, logo ; défilement par 300 px) sur 3 pages x 1440, 1024, 390, 360, 320 ; script ciblé (JSON-LD de chaque page, liens, horloges `page.clock.install`, cibles). LCP, CLS et build repris du QA-revue2 (build rc 0, LCP mobile 948 ms, CLS contact mobile 0,044) : seuils respectés, pas de mesure CPU x4.

## Vérification des corrections annoncées (REVISION-1)
| id | annonce | constat passe 2 |
|---|---|---|
| R1-01 | `404.astro` | **confirmé** : `dist/yang-guo-fu/legacy/404.html` servi (200), 1 h1 « Page introuvable », lang fr, noindex, mention, logo, liens Accueil et Commande en ligne, axe 0 violation, 0 débordement, mobile correct ; `vercel.json:9` route vers ce fichier |
| R1-02 | JSON-LD | **confirmé** : 1 bloc valide sur les 3 pages, `Restaurant`, Rue Saint-Jacques 30, 5000 Namur, BE, +3281600889, lundi-samedi 12:00-15:00 et 18:00-22:00, dimanche absent, pas de `aggregateRating`. Reste un défaut F3 (voir R2-01) |
| R1-03 | `footer` unique | **confirmé** : `footer` = 1 sur 3 pages x 5 largeurs, `landmark-no-duplicate-contentinfo` disparu, aucun `region` nouveau (axe complet 0 violation) |
| R1-04 | refusé sans suite | **accepté** : seules requêtes en échec = 403 `google.com` (tuiles de l'iframe client, comme en passe 1) ; aucun 4xx sur les ressources du site |
| R1-05 | horaires groupés | **confirmé** : une ligne « Du lundi au samedi 12:00 à 15:00 et 18:00 à 22:00 » + « Dimanche : horaire du dimanche à confirmer », `aria-current="date"` sur la ligne groupée lundi (7/12) et samedi (12/12) sur accueil et contact, sur « Dimanche » le 13/12 ; 0 débordement. Le libellé « Aujourd'hui » vient du CSS (`page.css`), donc absent du texte lu par un lecteur d'écran : l'`aria-current` porte l'information |
| R1-06 | `robots.txt` | **confirmé** : `Disallow: /` dans `dist/yang-guo-fu/legacy/` ; le WARN « pas de robots.txt/sitemap » du QA-revue2 est un faux positif (présents, servis en 200) |

## Findings restants (aucun F0, aucun F1, aucun F2)
### F3 finition
- **R2-01 · JSON-LD de la page 404 : `url` = `https://kyw-test-restaurant.vercel.app/yang-guo-fu/legacy/404/`** (adresse inexistante), héritée du layout commun ; sur les autres pages l'URL est celle de la page. Correction : `url` fixe sur l'accueil, ou pas de JSON-LD sur la 404.
- **R1-07 (reporté)** pictogramme de piment à trois barres pleines sur la 1re carte (« Léger, moyen ou extra épicé »), encore visible sur `home/planche.png` (m-04).
- **R1-08 (reporté)** lien « EN » en 23 x 44 px à 1440 (mesuré : seule cible < 24 px).
- **R1-09 (reporté)** « Recommandations » sur deux lignes à 320 px ; non remesuré en passe 2 (aucun débordement, axe propre).
- **R1-11 (reporté)** polices TTF/OTF (376 Ko), hors périmètre.
- R1-10 (fiche Google « 4,2 ★ (89) » dans l'iframe client) : à signaler à la mise en ligne, pas un défaut du site.

## Contrôles à 0 (preuves)
- Axe complet (sans `runOnly`) : 0 violation, 3 pages x 5 largeurs. Console hors Google : 0. Débordement : 0 (scrollWidth = clientWidth). h1 unique, `lang="fr"`, noindex, mention « Maquette KYW, certaines données sont illustratives », 1 logo `.kyw-footer__logo`, partout.
- Liens : 10 hrefs distincts à l'accueil, tous sous `/yang-guo-fu/legacy/` ou vers `yangguofubelgium.be` et `kyngroup.be` ; aucun `/kyw/…` ou `/photos/…` sans préfixe. Liens de la 404 identiques à ceux de l'accueil.
- Faits : aucun texte modifié hors horaires ; 0 donnée inventée (aucun avis, aucun chiffre ajouté ; `servesCuisine: Malatang` est le nom du plat).
- Arbre : `dist/yang-guo-fu/legacy/` sans écart avec HEAD (`git status` vide) ; `QA-*.md` et `REVUE-*.md` non suivis.

## Ce qui est bien (à ne pas casser)
1. Le ticket de pesée « 3,49 € / 100 g » et le curseur « Estimez votre bol ».
2. La 404 conçue dans le chrome du site (`404-1440.png`, `404-390.png`) et le pied unique avec logo KYW.
3. Horaires regroupés lisibles avec `aria-current` fiable, dimanche honnêtement « à confirmer ».

## Hypothèses
- Build non relancé : `dist/` postérieur à tout `src/` et au rapport de build du QA (rc 0).
- Les 403 Google Maps sont imputés au bac à sable (tuiles d'iframe client, aucune ressource du site en échec).
- Serveur propre sur le port 4912, arrêté (`kill` du PID noté).
