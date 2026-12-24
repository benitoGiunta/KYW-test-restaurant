# Revue portfolio · Yvon Brion (avocat-brion) · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 0 F2, 9 F3)

Lecture en une ligne de l'idée du site : dix volets en affiches bicolores, une matière par écran, avec un sommaire en
pied de fenêtre qui bascule de l'une à l'autre.

## Scores /10

- Design : 7,5. Palette et typographie tenues sur les 9 pages ; les pages intérieures de bureau restent peu remplies
  (grands aplats sous l'affiche de `/matieres/divorce/`, 1440).
- Usabilité : 8,5. Téléphone et rendez-vous à tout défilement, volet actif visible dans le sommaire de 320 à 1440.
- Créativité : 7,5. La bascule en lamelles et le sommaire à dix entrées sont une signature reconnaissable.
- Contenu : 7. Aucun fait inventé ; matières et rubriques courtes, faute de texte du cabinet.
- Technique : 9. 0 erreur console, 0 réponse HTTP en échec, 38 liens et ancres internes sans erreur, 0 débordement,
  0 violation axe serious ou critical ; LCP mobile 888 ms, CLS 0,022 (QA-revue2) ; `dist/` 916 Ko.

## Corrections annoncées par REVISION-1 (toutes vérifiées)

| id | résultat | preuve de la passe 2 |
|---|---|---|
| F0-1 | tenu | 11 liens `https://avocats.be/deontologie`, `curl` 200 |
| F0-2 | tenu | 0 fichier de `dist/` ou `src/` avec les consignes retirées |
| F1-1 | tenu | 10/10 volets à 1440, 1280, 768, 390, 360 ; entrée active dans l'écran ; mouvement réduit 10/10 à 1440 et 390 |
| F1-2 | tenu | « juges de la famille » ; « affaires familiales » : 0 |
| F1-3 | tenu | seules `matieres/famille` et `matieres/divorce` (sitemap idem) ; matières en texte simple sur `/avocat/` |
| F1-4 | tenu | affiche famille distincte du corps ; « En concertation » absent des pages de matière |
| F2-1 | tenu | barre « Rendez-vous / Appeler » au téléphone, pastille au bureau, sur les 9 pages |
| F2-2 | tenu | 0 texte < 17 px hors pied KYW, 9 pages à 7 largeurs |
| F2-3 | tenu | 0 lien de pied ou de pastille < 44 px (restent le Menu, F3-6, et le lien du paquet KYW) |
| F2-4 | tenu | `h1` « Yvon Brion, avocat au barreau de Namur » visible sur le volet 01, jusqu'à 320×568 |
| F2-5 | tenu | 9 descriptions différentes |
| F2-6 | tenu (reste F3-8) | aucun chevauchement chiffre / texte sur 10 volets à 390, 360 et 320 |
| F2-7 | tenu | « Namur » sur `/contact/` |

Le volet 10/10 à 320×568 passe aussi ; au volet 01, le `h1` entre de 2 px dans la boîte de l'en-tête sans
recouvrement visible (capture), comme annoncé.

## Contrôles faits

- QA-revue2.md et planches `home` et `avocat`. Compléments : 9 pages à 1440, 1280, 1024, 768, 390, 360, 320 (console,
  HTTP, débordement, corps, cibles ; axe et liens à 1440 et 390) ; 10 volets capturés ; 7 pages intérieures en planches ;
  clavier (44 Tab), menu (ouverture, Échap), sans JS (10 volets lisibles), matière préremplie par `?matiere=`.
- Déontologie § 9 : 3 occurrences sur `contact/index.html`, toutes dans l'URL encodée de la carte (faux positifs).
  Aucun avis, chiffre d'argument, tarif, promesse, comparaison ni « spécialiste ».
- Textes relus contre le dossier : aucun fait hors source ; les descriptions générales des huit matières et les deux
  voies du divorce sont exactes en droit belge et sans engagement du cabinet.
- Mention maquette, pied KYW, `noindex` et un seul `h1` sur les 9 pages. Formulaire : mise en garde au-dessus du
  bouton, `data-endpoint=""`, envoi par la messagerie du visiteur.
- La violation de contraste « 404 » du QA porte sur `.kyw-footer__note` : c'est `dist/404.html` (racine du dépôt),
  pas `/avocat-brion/portfolio/404.html`, qui n'en a aucune.

## Findings

F3 reportés de la passe 1 (hors périmètre de la révision) :

- **F3-1 · axe (moderate) `landmark-no-duplicate-contentinfo`** sur les 9 pages (pied du site + pied KYW). `region` est réglé.
- **F3-2 · Volet 01 sans « Domaine de prédilection »**, présent sur 02 et 03 et sur la page famille
  (`src/pages/index.astro:14`, condition `i > 0`).
- **F3-3 · « Langue : français »** (`src/pages/avocat.astro:20`) : déduit du site, à retirer si le cabinet ne le publie pas.
- **F3-4 · Titre et `h1` « Mentions »** au lieu de « Mentions légales » (`src/pages/mentions.astro:7` et `:9`).
- **F3-5 · Phrase « tribunaux en Belgique… Luxembourg »** répétée sous « Venir au cabinet » (`/contact/`).

Nouveaux :

- **F3-6 · Bouton « Menu » de 42×44 px** à 390, 360 et 320 (`src/styles/base.css:92`). Correction : `min-width: 44px`.
- **F3-7 · `/honoraires/` dit deux fois la même chose** : affiche (`honoraires.astro:8`) puis « Ce que vous saurez »
  (`:15`). Correction : une phrase d'affiche sur un autre point, ou supprimer le bloc redondant.
- **F3-8 · 320×568, volet 02 : chiffre minuscule** en haut à droite sous un grand aplat vide, alors que les autres
  volets l'affichent en grand (planche des volets à 320).
- **F3-9 · `og.jpg` composée dans une police de repli**, pas dans celle du site.

## À confirmer avant toute publication réelle (inchangé, hors correction du site)

- Adresse : le site affiche celle de la BCE (Chaussée de Charleroi 63/002) ; le site actuel du cabinet et
  `data/avocats.json` disent Rue des Quatre Maisons 1.
- Photo de Namur : auteur et licence inconnus.

## Ce qui est bien (à ne pas casser)

1. Le sommaire suit le volet à toutes les largeurs, et tout reste lisible sans JS ou en mouvement réduit.
2. Prudence déontologique : « domaine de prédilection », aucun tarif, mise en garde exacte, mentions avec BCE, TVA,
   Ordre et RGPD.
3. Contrastes nets, corps lisible, contact à portée sur chaque écran.
