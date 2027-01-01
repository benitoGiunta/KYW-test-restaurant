# Revue raw-skills · Brasserie Entre Nous · passe 3

Verdict : PUBLIABLE (0 F0, 0 F1, 1 F2, 7 F3)

Lecture en une ligne de l'idée du site : la carte de la maison devient le site (vignettes à bandeau gris, titre manuscrit rouge, points de suite, trait de feutre).

Scores /10 :
- Design : 7. L'objet « vignette » et le trait continu tiennent sur les 5 pages (planches QA, captures 390 et 1440) ; un titre reste mal coupé au téléphone.
- Usabilité : 8. 15 liens internes, 0 mort ; téléphone au premier écran ; débordement 0 à 320, 360, 390, 768, 1440.
- Créativité : 6. La forme « nom ... prix » est propre au lieu ; « La maison » reste proche d'une seconde carte.
- Contenu : 7. Les trois défauts majeurs de la passe 2 sont corrigés ; restent une faute d'accord et la pagination fictive de la 404.
- Technique : 9. 0 erreur console, 0 réponse 400+, axe 0 sur accueil, carte, maison, infos (5 largeurs), CLS 0,001 au plus, LCP mobile 820 ms au plus (QA-revue3).

Preuves : QA-revue3 et ses 3 planches ; un script de contrôle sur les 5 pages (dont maison, infos et le vrai `404.html`) à 320, 360, 390, 768, 1440, journal `.logs/relecteur-ben-r3.log`. Build non relancé ici : aucun fichier de `src/`, `public/` ni `generer-visuels.mjs` n'est plus récent que `dist/`.

## Corrections annoncées (REVISION-2)

| id | état | contrôle |
|---|---|---|
| S01 | tenu | `meta description` et `og:description` servies : « au 83, rue des Carmes à Namur » |
| S02 | tenu | « soir ? » sur la même ligne à 390 et 1440, et sur la planche carte mobile |
| S03 | tenu | h1 « Une brasserie belge, à Namur », description et `og/maison.jpg` sans « familiale » ; grep sur les 5 HTML : 0 |
| S04 | tenu | « La maison » : une phrase et « Tous les services » ; la liste n'est plus que sur « Venir » |
| S05 | partiel | « rue des Carmes » entier partout ; le retour forcé crée un autre défaut dans le h2 (T01) |

## Findings

### F2 · mineur

- **T01 · Bas d'accueil mal coupé au téléphone** (`src/pages/index.astro:52`, effet de REVISION-2). Lignes mesurées : à 390 px « Du lundi au samedi, au | 83 de la | rue des Carmes » (planche home `m-04` et `m-05`) ; à 320 px « Du lundi au | samedi, au 83 de | la | rue des Carmes », « la » seul. À 360 px la coupure est correcte. Correction : retirer le `<br class="retour-mobile">` du h2 et lier `de&nbsp;la` au début de « rue des Carmes » (ou `text-wrap: balance`), puis vérifier les lignes à 320, 360, 390.

### F3 · finition

- **S06 ·** 404 : « page 1 » à « page 4 », pagination fictive.
- **S07 ·** « Boulettes liégeoise » (accord, accueil et carte) ; « Visa, MasterCard, Maestro, débit ... acceptées » se lit mal, le prix passant à la ligne à 390.
- **S08 ·** À 390, des noms longs renvoient le prix à la ligne ; « Nouilles sautées aux légumes et scampis » laisse les points seuls sur une ligne (planche carte `m-05`).
- **S09 ·** Liens de 20 à 22 px de haut (pied, « Lire toute la carte », « Tous les services »), sous 24 px.
- **S11 ·** Photo d'accueil : fichier Shutterstock du site actuel, marquée « Photo d'illustration » ; droits à vérifier avant diffusion au-delà de la maquette (constat de la passe 2, non recontrôlé).
- **T02 ·** 404 : axe `landmark-unique` (modéré) sur `.vignette--penchee` (`src/pages/404.astro`) ; donner un nom distinct à ce repère.
- **T03 ·** « du centre historique » (`src/pages/maison.astro`, chapeau) : le dossier ne le tire que d'un texte Rankeat généré par IA, « à confirmer ». Correction possible : « au centre de Namur ».

S10 (moitié droite vide) : réglé sur « La maison » (deux colonnes) ; le bloc « Au centre de Namur » de « Venir » reste en colonne de gauche, sans gêne.

Faux positifs de QA-revue3 : la violation `color-contrast` de la « 404 » vient de la 404 brute de `serve.mjs` (le vrai `404.html` n'a que T02) ; les WARN sitemap et robots tiennent à l'audit sous `base` ; les tirets signalés sont ceux des plages d'horaires.

Hors site, signalé par REVISION-2 : conflit de fusion sur `data/suivi.html` et `dist/suivi/index.html` ; le `dist/` de ce site n'est pas commité. À régler avant publication.

## Ce qui est bien (à ne pas casser)

1. Vignettes « bandeau gris, titre rouge, points de suite » et trait continu, cohérents sur les 5 pages.
2. Premier écran au téléphone : nom, adresse, « Réserver par téléphone » avec le numéro, note Google.
3. Horaires identiques entre la page « Venir », le pied et le JSON-LD ; mention, logo KYW et `noindex` sur les 5 pages.
