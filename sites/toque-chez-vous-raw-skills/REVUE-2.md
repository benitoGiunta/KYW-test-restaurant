# Revue raw-skills · Toque & Chez Vous · passe 2

**Verdict : PUBLIABLE** (F0 : 0 · F1 : 0 · F2 : 1 · F3 : 8)

Lecture en une ligne de l'idée du site : la veste du chef devient l'interface (encre, liseré rose, col échancré, boutons-pression, étiquettes cousues) pour vendre un chef qui vient cuisiner chez vous.

## Scores /10

- **Design 7,5** : système tenu, bande photo sans marges noires ; la liste des étapes est décalée et la grille des menus garde des vides.
- **Usabilité 8** : navigation entière à 320, 360 et 390 px, ancres des menus justes à 390, 768, 1024 et 1440.
- **Créativité 6,5** : motif de veste lisible ; composition inchangée.
- **Contenu 8,5** : plus d'offre périmée, déroulé, salle et devise présents, aucun fait faux relevé.
- **Technique 9** : 0 erreur console, 0 lien interne manquant (23), CLS 0, LCP mobile 936 à 1 412 ms (QA-revue2), aucune violation axe sérieuse sur les 6 pages à 390 et 1440.

## Corrections de REVISION-1 vérifiées

| Finding | État | Preuve |
|---|---|---|
| F0-1 offre des fêtes | corrigé | 0 occurrence « fêtes / En ce moment / 24, 25 / 31 décembre » dans les 6 HTML ; Toque Box à la place |
| F1-1 navigation mobile | corrigé | « Contact » finit à 300 px sur 320, 370 sur 390 ; sous-navigation Menus entière ; aucun élément visible rogné |
| F1-2 déroulé | corrigé | 4 étapes sur l'accueil, conformes au dossier (voir F2-A pour l'alignement) |
| F2-1 espaces insécables | corrigé | 0 espace sécable avant `? ! : ; »` ou après `«` dans les textes des 6 HTML |
| F2-2 bande photo | corrigé | figure de 1 066 px sur fond clair, plus de noir |
| F2-3 page Chef | corrigé | formation et maisons en chapeau, « Son parcours », devise, article en lien |
| F2-4 carte au bureau | corrigé en grande partie | 3 fiches ouvertes sur 17, 5 593 px ; 0 ouverte au téléphone, 17 sans JS ; reste F3-A |
| F2-5 Salle | corrigé | bloc sur l'accueil, faits conformes (40 personnes, écran, Wi-Fi, parking, modulable) |
| F2-6 surtitres | corrigé | restent ceux qui portent une information (lieu, « 8 temps », type de cadeau) |
| F2-7 plan inventé | corrigé | retiré, lien OpenStreetMap |
| F2-8 en-tête | corrigé | « Contact » + « Devis » ; au téléphone seule la navigation reste collée ; voir F3-C |

## Findings

### F2 mineur

**F2-A · Liste « Comment ça se passe » décalée de 40 px (apparu avec la révision).** `src/styles/global.css:119` (`.etapes`), `src/pages/index.astro:60`.
- Preuve : `padding-left` calculé 40 px sur `ol.etapes` ; à 1440, titre à x = 65 et premier filet à x = 105 ; la droite reste alignée. Visible aussi à 390.
- Correction : `.etapes { padding: 0; margin: 0; }`.

### F3 finition

- **F3-A** Menus au bureau : la fiche ouverte étire sa rangée, vides à côté des fiches fermées (Walking dinner : sous « Découverte B »).
- **F3-B** Cadeaux : « Prochaine session : fin janvier » sans année, sur un site statique ; la mention sera périmée en février.
- **F3-C** Au téléphone, le bouton « Devis » sort de l'écran au défilement ; « Contact » reste (hypothèse assumée par la révision).
- **F3-D** (ex F3-1) axe `landmark-no-duplicate-contentinfo` (modéré) sur les 6 pages : `footer.pied` + pied KYW.
- **F3-E** (ex F3-2) 404 : les deux liserés en « L » décalés se lisent comme un défaut.
- **F3-F** (ex F3-3) « Pas d'horaires d'ouverture… » répété au pied de chaque page et deux fois sur Devis.
- **F3-G** (ex F3-4) « Le chef répond aussi au téléphone » : promesse absente du dossier ; préférer « Ou par téléphone ».
- **F3-H** (ex F3-5) Accueil : les trois formules ont une pastille mais ne sont pas cliquables.

## Vérifications et fausses alertes

- Mention, logo KYW, `noindex`, JSON-LD, un seul `h1` : présents sur les 6 pages ; aucun tiret cadratin.
- Contraste axe de la 404 (QA-revue2) : réponse brute de `serve.mjs` ; `404.html` réel sans violation de contraste.
- Sitemap « absent » (audit) : `sitemap-index.xml` est dans `dist/`.
- Débordement de 3 px à 1024 sur Cadeaux : transitoire (balancement des étiquettes), 1 024 px une fois l'animation finie.
- Build : OK selon QA-revue2 (non relancé).

## Ce qui est bien (à ne pas casser)

1. Le système « veste de chef » (liseré, col, étiquettes de Cadeaux).
2. La carte complète, fiches repliées au téléphone, ouvertes sans JS.
3. Le hero et la navigation mobile à quatre liens.
