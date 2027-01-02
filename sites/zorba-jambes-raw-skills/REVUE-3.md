# Revue raw-skills · Le Zorba (Jambes) · passe 3

Verdict : **PUBLIABLE**

Lecture en une ligne de l'idée du site : la façade aux néons bleus devient le site (titres « allumés », fenêtres, frises en marches, fond nuit, crème et brique).

Périmètre : QA-revue3 (build exit 0) et ses planches accueil et carte, puis scripts ciblés sur les 5 pages (accueil, carte, infos, maison, `404.html`), familles ouvertes, de 320 à 1920 px (16 largeurs, tactile et fenêtre sous 900 px), filtre, défilement, sans JS.
Mesures : 0 erreur console ou requête >= 400, 0 violation axe (320, 390 et 1440 px), 0 lien interne mort, 0 ressource manquante dans `dist`, 1 `h1` par page, 0 débordement horizontal, mention, logo KYW, `noindex` et JSON-LD sur chaque page ; `donnees.json` du site identique à celui du dossier ; prix mis en avant recoupés. LCP mobile 1,0 à 1,1 s, CLS 0 (QA).

## Vérification des corrections de REVISION-2

| Finding | État | Preuve mesurée |
|---|---|---|
| R18 débordement de la carte | tenu (reste cosmétique : R26) | `scrollWidth` = largeur à toutes les largeurs testées et à chaque pixel de 320 à 420 ; « + » entier à 342, 355 et 360 px |
| R19 « famille grecque » | tenu | 0 occurrence dans les pages de `dist` ; `<title>` « Le Zorba, tenu en famille à Jambes depuis 1982 » conforme au dossier |

Filtre inchangé et juste : moussaka 2, végétarien 8, « zzzz » 0, « boeuf » et « bœuf » 7, remise à zéro 82. Sans JS : contenu visible.

## Scores /10
- Design : **7**. Identité néon tenue ; le titre de « La maison » touche toujours la photo à 1440 px.
- Usabilité : **8**. Filtre, familles et appel fonctionnent de 320 à 1920 px.
- Créativité : **7**. Fenêtres, frises en marches, 404 « fenêtre éteinte » propres au lieu.
- Contenu : **8**. Faits conformes au dossier ; moyens de paiement et limite du soir absents (R21).
- Technique : **8**. 0 erreur, 0 axe, CLS 0, aucun débordement.

## Findings

### F0 bloquant
Aucun.

### F1 majeur
Aucun.

### F2 mineur
Aucun.

### F3 finition
- **R20.** Apostrophes droites : 18 contre 0 courbe sur la carte, 6 contre 0 sur l'accueil (texte extrait de `dist`). Attendu : apostrophe courbe.
- **R21.** `donnees.json`/dossier : Bancontact, Visa, Mastercard, Sodexo et 6 personnes maximum par table le soir (2023) absents de « Venir ». Attendu : les ajouter, le plafond marqué « à confirmer ».
- **R22.** Lien « Le Zorba, accueil » haut de 15 px (390 px) ; meta description de l'accueil à 173 caractères (cible 160) ; titre de « La maison » collé au bord droit de la photo à 1440 px (`src/pages/maison.astro`, `gap: 0`).
- **R23.** Accueil, « À la carte » : photo de scampis, aucun scampi dans la liste voisine.
- **R24.** Accueil à 360 x 800, 20 % de défilement : le CTA « Réserver par téléphone » est à moitié sous l'en-tête et « Réserver » reste masqué (`src/scripts/neon.ts`). La moitié visible reste touchable.
- **R25.** En-tête sur deux rangées plus barre des familles ; en paysage 844 x 390, la carte laisse 260 px sur 390 (bandeaux jusqu'à 130 px).
- **R26** (nouveau). De 341 à 344 px, « SUPPLÉMENTS » se coupe en « SUPPLÉMENT / S » (`src/pages/carte.astro`, règles `@media` 420 et 340 px, `overflow-wrap: anywhere`). Attendu : porter le second seuil à 350 px.
- **R27** (nouveau). À 320 et 342 px, « La carte » et « La maison » passent sur deux lignes dans l'en-tête (`src/components/Entete.astro`). Attendu : `white-space: nowrap` et écart ou interlettrage réduit sous 350 px.
- **R28** (nouveau). « Venir » : « Un appel, et la table est à vous » promet une table sans réserve. Attendu : « Réservez par téléphone ».

Écartés (faux positifs du QA) : `color-contrast` de la sonde « 404 » (réponse brute du serveur ; `404.html` : 0 violation), `skipLinkFirst: false`, WARN sitemap/robots.

## Ce qui est bien (à ne pas casser)
1. Le filtre de la carte : compte annoncé égal aux lignes visibles, tolérant aux accents et à « œ ».
2. L'identité néon tirée de la façade, sur les cinq pages et les images de partage.
3. Contenu entièrement visible sans JS ; réservation par téléphone assumée, sans faux formulaire.
