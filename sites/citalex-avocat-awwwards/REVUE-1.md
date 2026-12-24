# Revue awwwards · CITALEX · passe 1

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (avant lecture de DESIGN.md) : deux avocates photographiées au-dessus de la Meuse, avec un trait ondulé qui évoque le fleuve ; le trait se lit surtout comme un séparateur.

Scores /10 :
- Design 6 : hero solide (photo réelle, titre net, `d-01-hero.png`), mais la liste des matières n'occupe que 57 % de la largeur à 1440 (`d-02-scroll.png`) et la section duo laisse de grands vides (`d-05-scroll.png`).
- Usabilité 7 : téléphone, adresse et rendez-vous au premier écran mobile (`m-01-hero.png`), 0 débordement ; le contact écrit renvoie à l'ancien site.
- Créativité 4 : la signature se réduit à un trait ondulé sous le hero et avant le pied ; rien ne l'associe aux matières.
- Contenu 7 : faits conformes au dossier, sans remplissage ; un titre de section incompréhensible et deux phrases qui parlent du site.
- Technique 8 : CLS 0, LCP mobile 1,33 s, 0 erreur console, 16 liens et ancres internes valides, 7 pages sans débordement à 390, 768 et 1440 ; une violation axe sérieuse.

Contrôles déontologie (§ 9) : grep lu occurrence par occurrence. « garanti » (« sans toutefois pouvoir garantir », « Garanties (biennale, décennale) », « garantie locative ») et « Expert(ise) » viennent du cabinet, `%` vient du CSS ou des URL. Aucun avis, résultat, comparaison, titre de spécialiste, tarif inventé ni cliché. Mentions avec BCE et barreau, noindex et mention KYW avec logo sur les 7 pages. **Aucun F0.**

## Findings

### F1 (majeur)

1. **Titre « Votre question a sa place sur le cours »** (`src/pages/index.astro:31`). « Le cours » ne désigne rien pour un visiteur (cours d'eau, leçon, tribunal). Preuve : `d-01-hero.png`, `m-02-scroll.png`. Correction : un titre qui dit ce que contient la liste, par exemple « Les matières du cabinet ».
2. **Liste des matières bridée, moitié droite vide en bureau.** `src/styles/site.css:14` (`p, li, dd { max-width: 66ch }`) s'applique aux `li` de `.cours__liste` : les filets s'arrêtent à x = 819 sur 1440 alors que le titre va jusqu'à 1068 (`d-02-scroll.png`). Correction : `.cours__liste li { max-width: none }` puis recomposer les colonnes, ou placer un élément utile à droite (fil vertical, photo).
3. **Signature imperceptible.** Le « fil de la Meuse » n'apparaît que deux fois sur l'accueil (sous le hero et avant le pied) ; entre les deux, environ 3 000 px sans lui (planche `1440-home`, `d-02` à `d-05`). La section des matières, censée se lire « sur le cours », n'a aucun fil. Correction : faire suivre le fil le long de la liste des matières (tracé vertical lié au défilement, un repère par matière) et entre les chapitres.
4. **Contact écrit renvoyé à l'ancien site** (`src/pages/rendez-vous.astro:10, 32-34`) : « Le formulaire se trouve sur le site actuel du cabinet. » La refonte remplace ce site, le lien mourra, et le texte expose l'état de la maquette au visiteur. Le formulaire visé n'a pas de mise en garde et propose de joindre un CV. Correction : soit un formulaire court sur la page (`data-endpoint=""`, aucun envoi simulé, mise en garde de la déontologie § 4, ni pièce jointe ni partie adverse), soit la suppression du bloc et de « ou par le formulaire du cabinet » (téléphone seul, aucun e-mail publié).
5. **axe `aria-prohibited-attr` (sérieux) sur l'accueil, 390, 768 et 1440** : SplitText (`src/engine/reveal.ts:24`) pose `aria-label` sur `<p class="grand" data-split="lines">` (`index.astro:55`). Le texte de la première consultation risque de ne pas être lu par un lecteur d'écran. Correction : `aria: 'none'` dans `SplitText.create` pour les révélations par lignes, ou retirer `data-split` de ce paragraphe.

### F2 (mineur)

6. **Retrait d'une matière sur deux** (`site.css:60`, `li:nth-child(even) .cours__nom { padding-left: 8% }`) : « Droit commercial », « Droit de la construction » et « Mandats judiciaires » se lisent comme des sous-matières de la ligne précédente (`d-02-scroll.png`). Correction : aligner, ou porter le décalage par un fil visible qui l'explique.
7. **Corps sous 17 px** (déontologie § 8) : `.note` à 15 px (vacances scolaires, frais de procédure, matières préférentielles sur l'accueil), sous-titre d'en-tête à 14 px, boutons Menu et téléphone à 16 px. Correction : porter à 1,0625rem au moins (`site.css:20`).
8. **Cibles sous 44 px** (déontologie § 8) : noms des avocates 24 px (390) et 28 px (1440), numéro de l'en-tête mobile 39 px. Correction : `min-height: 44px` avec `display: inline-flex; align-items: center`.
9. **Phrase « Leur association date de 2005… » orpheline** (`index.astro:50`) : collée en bas de la colonne gauche, loin du titre et des portraits, avec de grands vides autour (`d-05-scroll.png`). Correction : la placer sous « À qui parlerez-vous ? ».
10. **Hiérarchie des photos sur `/cabinet/`** : la photo de l'équipe administrative prend toute la largeur (environ 1 400 px), bien plus que les photos des deux associées, et la photo en toge du hero reste petite et détachée à droite (capture pleine page `/cabinet/` 1440). Correction : réduire la photo d'équipe (6 à 7 colonnes) et agrandir la photo en toge.
11. **« Telles que le cabinet les présente. »** (`src/pages/matieres.astro:9`) : commentaire de rédacteur, sans information pour le visiteur. Correction : supprimer la phrase et garder « Vous hésitez entre deux ? Appelez le 081 23 01 07. »

### F3 (finition)

12. « La première consultation » en titre, puis le paragraphe recommence par les mêmes mots (`index.astro:54-55`). Changer le titre, par exemple « Le premier rendez-vous ».
13. 404 : « Le cabinet, lui, n'a pas bougé. » (`src/pages/404.astro:9`) alors que le cabinet a déménagé le 1er septembre 2025. Écrire « Le cabinet est avenue Baron Louis Huart 29. »
14. Menu mobile ouvert : ni téléphone ni adresse, quatre liens sur fond vide (capture `menu.png`). Ajouter un bouton « Appeler le 081 23 01 07 ».
15. Mentions : « Leur code de déontologie est publié sur avocats.be » pointe vers la page d'accueil ; lier la page du code.

## Ce qui est bien (à ne pas casser)

1. Hero : la photo réelle des deux avocates au-dessus de la Meuse, leurs noms dans le `h1`, deux actions claires et l'adresse au premier écran, bureau comme mobile.
2. Contenu factuel et vérifiable : matières dans les mots du cabinet, honoraires et frais complets avec « sans pouvoir garantir le résultat », horaires avec la note des vacances scolaires, aucun cliché du métier.
3. Base technique saine : CLS 0, menu fermé par Échap, focus visible, mouvement réduit respecté, JSON-LD `LegalService` sans donnée inventée.

## Hypothèses et limites

- Captures `d-*`, `m-*`, `r-*`, `h-*`, `k-*` : `.shots-citalex-avocat-awwwards-revue1/home/`. Les pages `/cabinet/`, `/honoraires/`, `/rendez-vous/`, `/mentions/` et `404.html`, absentes du QA, ont été capturées et mesurées par un script ciblé (7 pages à 390, 768 et 1440).
- La violation `color-contrast` de la « 404 » du QA porte sur la réponse brute du serveur ; `404.html` n'a aucune violation.
- L'omission du « pourcentage sur l'enjeu » dans les honoraires est admise par le dossier et introduite par « parmi lesquelles ».
- Non mesuré ici : LCP et CLS sous ralenti CPU au-delà des valeurs du QA.
