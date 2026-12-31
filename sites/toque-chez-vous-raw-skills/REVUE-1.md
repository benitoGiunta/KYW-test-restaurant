# Revue raw-skills · Toque & Chez Vous · passe 1

**Verdict : BLOQUANT** (F0 : 1 · F1 : 2 · F2 : 8 · F3 : 5)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la veste du chef devient l'interface (encre, liseré rose, col échancré entre sections, boutons-pression, étiquettes cousues) pour vendre un chef qui vient cuisiner chez vous.

## Scores /10

- **Design 7** : système cohérent et propre au client (liseré, col, pressions ; planches home et cadeaux), affaibli par la bande photo à marges noires et les trous de grille de la carte.
- **Usabilité 6** : devis, téléphone et menus sont à un clic, mais la navigation mobile est rognée.
- **Créativité 6,5** : motif de veste lisible et tenu ; la composition reste sur le schéma surtitre + titre + bloc.
- **Contenu 5** : carte complète et fidèle, mais offre des fêtes périmée mise en avant et déroulé d'une prestation absent.
- **Technique 8,5** : 0 erreur console, 0 lien interne mort, LCP mobile 952 à 1 464 ms, CLS 0, axe sans violation sérieuse sur 6 pages x 5 largeurs.

## Findings

### F0 bloquant

**F0-1 · Offre des fêtes périmée, présentée comme en cours.** `src/pages/index.astro:80-86`, `src/pages/cadeaux.astro:18` et `:49`, `src/data.js:52-55`.
- Preuve : l'accueil affiche « En ce moment · 24, 25 et 31 décembre », « Le menu traiteur des fêtes », 58 / 72 / 82 € (planche S-home-1440 et QA `home/planche.png`, m-05). La page Cadeaux reprend l'offre en quatrième étiquette.
- La revue a lieu le 30-31/12/2026 : les 24 et 25 sont passés et le 31 n'est plus commandable. La condition `build <= 31/12/2026` est évaluée au build ; le site statique gardera l'offre en ligne en janvier.
- `dossier.md` (Compléments du 30/12) : « ne pas les mettre en avant sur les nouveaux sites sans les marquer comme passés ou illustratifs ».
- Correction attendue : retirer la section « En ce moment » de l'accueil (la remplacer par la Toque Box) et retirer l'étiquette « Menu des fêtes » de Cadeaux, ainsi que ses mentions dans le chapeau et la meta description ; ou la marquer en toutes lettres « Fêtes 2026, offre terminée ». Ne pas dépendre de la date de build.

### F1 majeur

**F1-1 · Navigation mobile rognée.** `src/styles/global.css:73-75`.
- Preuve : à 390 px, « Devis & contact » s'affiche « Devis & contac » (masque en dégradé + `scrollWidth` 356 > 350), sur les 6 pages. À 320 px, le lien occupe 255 à 376 px pour 280 px visibles, sans barre de défilement. La sous-navigation des menus coupe aussi « Buffets » en « Buff » (planche S-menus-390).
- Correction : faire tenir les 4 liens à 320 px (libellé « Contact », gap réduit, ou deux lignes ou menu), sans masque quand rien ne déborde ; même règle pour la sous-navigation Menus.

**F1-2 · Le déroulé d'une prestation est absent de tout le site.**
- Preuve : le client a une section « Comment ça se passe » en 4 étapes (`donnees.json`, structure du site actuel ; `dossier.md` ligne 38) : demande de devis, menu sur mesure et devis détaillé, le chef arrive avec les produits, cuisine et sert sur place, laisse la cuisine propre. `grep` « cuisine propre » et « sur mesure » dans `dist/` : 0 fichier.
- C'est la première question d'un client qui n'a jamais fait venir un chef chez lui.
- Correction : une section courte sur l'accueil (ou Devis) avec ces étapes, sans rien ajouter au dossier.

### F2 mineur

**F2-1 · Ponctuation française : aucune espace insécable.** 0 U+00A0 / U+202F dans les 6 pages de `dist/`, 26 espaces sécables avant « ? ! : ; » ou après « « » (10 sur Cadeaux). À 390 px, on lit « Un menu vous tente / ? Demandez son devis » et « Une date, des invités / : parlons du menu » (`menus.astro:110`, `index.astro:102`). Correction : U+00A0 dans les textes et les données.

**F2-2 · Bande photo du tartare avec marges noires.** `src/styles/global.css:113` (`max-width: 1066px`). Image de 1 066 px dans un cadre de 1 440 px (187 px noirs de chaque côté) et de 1 920 px (427 px) ; la légende chevauche le bord de l'image (S-home-1440, 3e vue). Correction : cadre à la largeur de l'image, ou composition assumée en deux colonnes (photo + légende), sans agrandir la source.

**F2-3 · Page Chef : remplissage, et la devise du chef manque.** `chef.astro:19`, `:30`, `:40`.
- « Le chef de Toque & Chez Vous, celui qui vient cuisiner chez vous » répète le h1.
- « Cousu de trois dates » ne veut rien dire.
- L'étape 2022 « Un portrait du chef paraît dans L'Avenir, cité ci-dessous » ne raconte rien, et le titre de presse occupe ensuite un écran entier.
- « Quand c'est beau, on y va, mais quand c'est bon, on y revient ! » (`dossier.md`, matière n° 10) n'apparaît nulle part (0 fichier).
- Correction : chapeau utile (formation, maisons), titre simple (« Son parcours »), devise en citation, article réduit à un lien.

**F2-4 · Carte au bureau : mur de texte et grands vides.** `menus.astro:51`, `:72`, `:94`. Toutes les fiches sont ouvertes (8 295 px à 1440). La colonne de gauche reste vide sur plusieurs écrans sous la photo de Walking dinner et de Buffets, et « Buffet Voyage » flotte seul en colonne du milieu (capture pleine page Menus 1440). Correction : grille qui remplit les colonnes (ou photo collante), ou fiches repliées sauf la première.

**F2-5 · Salle et publics presque absents.** La Salle sur Demande (jusqu'à 40 personnes, écran, Wi-Fi, parking aisé) n'est qu'un lien sur Devis et Chef ; « entreprises et événements privés » tient en une phrase du hero. Correction : un bloc court avec ces faits du dossier.

**F2-6 · Surtitre au-dessus de presque chaque titre.** « Trois façons de recevoir », « Le chef », « En ce moment », « Votre date », « Le parcours », « Ce qui compte en cuisine », « À table », « Debout, verre en main », « À partager » : motif générique répété (§ C, AI slop). Correction : n'en garder que là où il porte une information absente du titre.

**F2-7 · Plan dessiné inventé sur Devis.** `devis.astro:34`. Une route diagonale stylisée intitulée « Chaussée de Dinant » n'a aucun rapport avec la géographie réelle et n'est pas signalée comme schéma (S-devis-1440, 2e vue). Correction : la retirer (le lien OpenStreetMap suffit) ou la légender « schéma, sans échelle ».

**F2-8 · En-tête redondant et haut au téléphone.** Bouton « Devis » + lien « Devis & contact » côte à côte (bureau et mobile). À 390 px, en-tête sur deux lignes + sous-navigation Menus collante prennent environ 160 px sur 844 (planche S-menus-390). Correction : un seul intitulé par destination, en-tête compacté au défilement (règle aussi F1-1).

### F3 finition

- **F3-1** axe `landmark-no-duplicate-contentinfo` (moderate) sur les 6 pages : `footer.pied` + pied KYW. Passer le pied du site en `div` et vérifier que la règle `region` reste verte.
- **F3-2** 404 : le cadre rose du bloc et celui du pied se superposent en deux « L » décalés, lus comme un défaut (S-404-1440).
- **F3-3** « Pas d'horaires d'ouverture : chaque prestation se fixe sur devis. » est répété au pied de chaque page et deux fois sur Devis ; préférer « Sur rendez-vous, devis à la demande », une seule fois.
- **F3-4** « Le chef répond aussi au téléphone » (`devis.astro:15`) promet un comportement que le dossier ne donne pas : « Ou par téléphone ».
- **F3-5** Accueil, les trois formules (`index.astro:43-52`) portent une pastille d'interface mais ne sont pas cliquables : les lier à `/menus/#assis`, `#walking`, `#buffets`.

## Vérifications sans écart

- Build : OK (QA), `dist/` postérieur aux sources.
- Faits : adresse, téléphone, e-mail, prix connus, réseaux, URL Fillout et JSON-LD conformes ; lignes de carte absentes du dossier : seulement des textes d'interface.
- Mention, logo KYW, `noindex`, un seul `h1`, `lang="fr-BE"` : présents sur les 6 pages.
- 0 débordement de page ; `prefers-reduced-motion` : aucun texte à opacité 0 sur l'accueil ; OG : 5 images correctes.
- Deux alertes du QA sont fausses : le contraste axe de la 404 vient de la réponse brute de `serve.mjs` (`404.html` réel : aucune violation de contraste) ; `sitemap-index.xml` existe dans `dist/`.

## Ce qui est bien (à ne pas casser)

1. Le système « veste de chef » : liseré rose, col entre les sections, étiquettes cousues de Cadeaux, cohérent et propre à ce client.
2. La carte : complète, fidèle aux PDF, avec de vrais plats sur l'accueil ; fiches repliées au téléphone.
3. Les photos du client bien cadrées et le hero (sauce versée, titre, devis au premier écran, bureau et mobile).
