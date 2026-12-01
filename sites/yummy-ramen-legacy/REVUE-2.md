# Revue legacy · Yummy Ramen · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une carte de ramen à prix affiché sur fond noir grainé, un seul accent orange, titres en capitales condensées légères, photo du bol en couleur : un menu de comptoir lisible et sobre.

Scores /10 :
- design 7 : hiérarchie nette et hero en couleur qui vend le bol (m-01) ; « À table » et « Avis » restent en trois blocs égaux (d-05, d-06) ; la 404 régresse (bouton étiré, voir R2-F2-1).
- usabilité 8 : 5 onglets testés au clic (32 + 5 + 19 + 7 + 26 = 89 lignes), 7 ancres internes toutes présentes, cible du logo 44 px, 0 cible < 24 px à 1440, 390 et 360 px.
- créativité 6 : inchangée ; aucune idée de mise en page propre au ramen au-delà du prix orange et du grain.
- contenu 8 : faits, horaires et avis identiques au dossier, note de réserve sur les horaires ajoutée, typographie corrigée ; mince par manque de matière dans le dossier (histoire, équipe).
- technique 8 : 0 erreur console, 0 requête en échec, axe complet 0 violation sur home ET sur la vraie 404 à 1440, 390, 360 px ; LCP 772 ms desktop / 1308 ms mobile, CLS 0,003 (QA-revue2.md) ; JSON-LD, OG, canonical, favicon présents.

Preuves : src (dernier 04:11) < dist (04:16) < captures QA-revue2 (04:18 et 04:19) : réutilisées. Planches lues : home/planche.png (14 images) et 404/planche.png. Cette « 404 » de la planche est la réponse brute de `serve.mjs` (page générique KYW) : faux positif connu, donc le « 1 violation axe serious » de QA-revue2 sur `.kyw-footer__note` ne concerne pas le site. Mesures maison sur mon serveur (port 4781, arrêté par `kill`, journal `.logs/yr-l2-mesure.log`) : axe-core complet, console, requêtes, débordement, cibles, `<footer>`, filtres d'images, onglets, ancres, sur `/` et `/404.html` à 1440, 390 et 360 px ; captures `yr-l2-404-1440.png` et `yr-l2-home-390-avis.png` du scratchpad.

## Vérification des corrections de REVISION-1.md
| id | annoncé | constat |
|---|---|---|
| R1-F1-1 SEO | corrigé | CONFIRMÉ. 1 `ld+json` `Restaurant` (adresse Rue de Bruxelles 26, 5000 Namur, +32 81 43 50 06, mardi-dimanche 12:00-15:30 et 18:00-22:30, geo, cuisine) conforme à `donnees.json` ; canonical, `og:title/description/url/image` (1000 x 1000, existe), favicon SVG, `noindex` conservé sur home et 404. |
| R1-F2-1 contentinfo | corrigé | CONFIRMÉ. 1 seul `<footer>` sur home et 404 aux 3 largeurs, axe 0 violation. |
| R1-F2-2 photos N&B | en partie | ACCEPTÉ. Hero en couleur (`contrast(1.08) brightness(.97)`, m-01), les 3 photos de banque d'images restent en `grayscale(1)` : parti pris cohérent, ramené en F3 (R2-F3-1). |
| R1-F2-3 pied 404 | corrigé | PIED CONFIRMÉ (y 837 à 900 sur 900 px, 1440 et 390), MAIS la correction a créé un défaut (R2-F2-1). |
| R1-F3-1 trois blocs | non traité | CONFIRMÉ non traité (d-05, d-06, numéros 01/02/03 encore dans `Photos.astro:14`). |
| R1-F3-2 trou avis | corrigé | CONFIRMÉ visuellement (m-05 : citation, attribution à ~30 px). |
| R1-F3-3 typo | corrigé | CONFIRMÉ. `oeuf` : 0 occurrence dans index.html et 404.html ; 105 U+00A0 dans le texte, 0 espace simple avant `! ? : ; »` ni après `«` ; « vegi » laissé (graphie du dossier). |
| R1-F3-4 poids/polices | non traité | CONFIRMÉ non traité (`02-gyoza.jpg` 317 960 octets, polices ttf Google, page ~1109 Ko). |
| R1-F3-5 logo | corrigé | CONFIRMÉ : 44 px à 1440, 390, 360 ; 0 cible < 24 px ; scrollWidth = largeur. |
| R1-F3-6 horaires | corrigé | CONFIRMÉ : « Horaires relevés sur le site du restaurant, à confirmer par téléphone. » présent (m-06) et prouvé par le dossier (« horaires exacts à confirmer par téléphone »). |

Hors finding : le contraste `.kyw-footer__note` (4,36:1) signalé par la révision et le QA n'existe que sur la 404 brute de `serve.mjs` ; sur la vraie `404.html` axe donne 0 violation. Rien à signaler à la session mère.

## Findings

### F0 (bloquant) : aucun
Build OK (QA-revue2), 0 erreur console, 0 lien mort (7 ancres présentes ; `yummyramen.be/bestellen/`, `tel:+3281435006`, Maps, Facebook, `menu_2024.jpg` tous issus du dossier), 0 fait faux, 0 invention non marquée, 0 débordement, 0 violation axe, mention « Maquette KYW, certaines données sont illustratives » + 1 logo KYW + `noindex` sur home et 404.

### F1 (majeur) : aucun

### F2 (mineur)
- **R2-F2-1 · 404 : le bouton « Accueil » est étiré en bloc orange de 96 x 160 px et la page est étirée en grandes bandes vides** (`yr-l2-404-1440.png` : titre y 150-215, phrase y 380, bouton y 532-692). Cause : régression de R1-F2-3. `main.notfound` (`page.css:128`, `display:grid; gap`) reçoit `flex:1 0 auto` (`page.css:160`), donc ses rangées de grille s'étirent (`align-content` par défaut `stretch`) et `.actions` (flex, `align-items: stretch`) étire le lien sur toute la rangée. Mesuré identique à 390 et 360 px (pied à y 812). Correction : `.notfound { align-content: start; }` (le pied reste en bas grâce au `flex:1`), vérifier un bouton de 48 px de haut.

### F3 (finition)
- **R2-F3-1 · Gabarit « trois blocs égaux » et numéros décoratifs** (= R1-F3-1 non traité) : « À table » trois photos carrées légendées 01/02/03 (`Photos.astro:14`), « Avis » trois colonnes égales. Correction : retirer `.num`, faire d'une photo l'ancre de la section.
- **R2-F3-2 · Poids et polices** (= R1-F3-4 non traité) : `02-gyoza.jpg` 318 Ko pour une vignette (> 300 Ko), 4 polices ttf/otf Google (375 Ko), aucun `preload`. Correction : recompresser (1000 px, q75), auto-héberger en woff2 avec `preload`.
- **R2-F3-3 · Survol sans retour sur « Commander en ligne » et le logo** (h-01, QA-revue2 : 2 cibles sur 5 sans changement ; les autres changent seulement de couleur). Correction : un état hover net sur `.btn--primary` (inversion fond/encre).
- **R2-F3-4 · Photos de plats en noir et blanc** (parti pris conservé après la révision) : à confirmer ou lever avec le constructeur ; non bloquant.

## Ce qui est bien (ne pas casser à la révision)
1. Le hero en couleur avec « Ramen dès 9,80 € » en orange et les deux CTA (commande, appel) dès la première capture (m-01, d-01).
2. La carte à onglets : 89 lignes exactes, une colonne propre à 390 px, prix alignés (m-02, m-03).
3. Les métadonnées complètes (JSON-LD exact, OG, canonical, favicon), le pied KYW unique et la mention sur chaque page, `<footer>` unique, 0 violation axe.
