# Revue raw-skills · Brasserie Entre Nous · passe 2

Verdict : A_CORRIGER (0 F0, 3 F1, 2 F2, 6 F3)

Lecture en une ligne de l'idée du site : la carte de la maison devient le site (vignettes à bandeau gris, titre manuscrit rouge, points de suite, trait de feutre).

Scores /10 :
- Design : 7. Le trait continu a remplacé la vague (carte 1440 et 390), l'objet « vignette » tient sur les 5 pages ; des titres se coupent encore mal.
- Usabilité : 8. Liens internes en 200 à 390 px, 6 ancres de la carte visibles sous les barres collantes (titre à 112 px), carte à 4712 px au lieu de 5751.
- Créativité : 6. La forme « nom … prix » reste propre au lieu ; « La maison » reprend surtout la carte et la page « Venir ».
- Contenu : 6. Accompagnements et services ajoutés, mais une faute de majuscule, un « ? » isolé et « familiale » sans source.
- Technique : 8. 0 erreur console et aucune réponse 400+ (5 pages à 360, 390, 768, 1440), débordement 0, axe 0 sur accueil et carte, CLS 0,001 au plus (QA-revue2).

Preuves : QA-revue2 et ses 3 planches, plus une capture ciblée des 5 pages (maison, infos et le vrai `404.html` du site compris). La violation axe de la « 404 » de QA-revue2 vient de la 404 racine de `serve.mjs` : faux positif. Logo KYW absent de deux captures pleine page : chargement différé, il est chargé au défilement (720 px). Le build n'a pas été relancé ; `dist/` n'est pas plus ancien que `src/`.

## Corrections annoncées (REVISION-1)

| id | état | contrôle |
|---|---|---|
| R01 | tenu | accompagnements sur accueil, carte, maison |
| R02 | tenu | « Sur place » sur infos et maison (voir S04) |
| R03 | partiel | nouvelle phrase en place, « ? » isolé (S02) |
| R04 | tenu | « écrite à la main. » |
| R05 | partiel | « au 83 » corrigé, « rue des carmes » introduit (S01) |
| R06 | tenu | trait continu sous le nom seul |
| R07 | tenu | plus de dessin, adresse et lien Maps |
| R08 | tenu avec réserve | boulettes et scampis retirés ; 9 lignes de carte restent |
| R09 | tenu | coordonnées et `geo` absents |
| R10 | tenu | note supprimée |
| R11 | tenu | « Six rubriques, du coin du boucher aux pâtes. » |
| R12 | tenu avec réserve | hauteur 4712 px à 390, 4932 px à 360 (S08) |
| R13 | partiel | 1440 correct ; mobile encore mal coupé (S05) |
| R14 | tenu | 4 images OG avec titre propre, Kalam, « Photo d'illustration » |
| R15 | tenu | titres factuels, pas d'adresse en h1 ni au pied d'infos |

## Findings

### F1 · majeurs

- **S01 · « rue des carmes » sans majuscule** (`src/pages/index.astro:14`). `adresse.rue.toLowerCase()` met tout le nom en bas de casse. Preuve : `meta description` et `og:description` servies : « Brasserie belge au 83, rue des carmes à Namur ». C'est le texte affiché par Google et au partage. Correction : « au 83, rue des Carmes » (ne passer en minuscule que « Rue »).
- **S02 · « ? » seul sur sa ligne** (`src/pages/carte.astro:48`). Lignes mesurées à 360, 390, 768 et 1440 px : « … vendredi ou samedi soir | ? » (planches carte `d-07` et `m-05`). Correction : `soir&nbsp;?`.
- **S03 · « Une brasserie familiale » sans source** (`src/pages/maison.astro:13` et `15`, h1, description, `og/maison.jpg`). Le site du client dit seulement « Brasserie Restaurant » ; `dossier.md` donne « brasserie belge traditionnelle », histoire et équipe inconnues. Le mot ne vient que du champ d'analyse `positionnement` de `donnees.json` : rien ne prouve une affaire de famille. Non relevé en passe 1. Correction : « Une brasserie belge, à Namur », puis régénérer l'image OG.

### F2 · mineurs

- **S04 · Vignette « Sur place » recopiée à l'identique** (`src/pages/maison.astro:39-43`, `src/pages/infos.astro:23-26`) : les mêmes 9 lignes sur deux pages, effet de la révision. Correction : la garder sur « Venir » ; sur « La maison », une phrase (terrasse, événements privés) ou rien.
- **S05 · Coupures de titres au téléphone** (`src/pages/index.astro:19` et `52`). Premier écran à 390 : « entre nous, rue / des Carmes » (360 : « rue / des Carmes »). Bas d'accueil à 360 et 390 : « 83 de la rue des / Carmes » (planche home `m-05`). Correction : rendre « rue des Carmes » insécable aussi sous 40 rem en forçant un retour avant « rue », et de même dans le h2.

### F3 · finition

- **S06 ·** 404 : « page 1 » à « page 4 », pagination fictive (R16 non traité).
- **S07 ·** « Boulettes liégeoise » (accord) ; vignette « Sur place » : suite de « oui », et « Visa, MasterCard, Maestro, débit … acceptées » se lit mal.
- **S08 ·** À 390, des noms longs renvoient le prix à la ligne (11 sur 46 selon REVISION-1) ; « Nouilles sautées aux légumes et scampis » met les points seuls sur une ligne.
- **S09 ·** Petites cibles tactiles : 8 sur accueil et carte (QA-revue2), liens du pied compris.
- **S10 ·** Bureau : moitié droite vide sous « Avec les viandes » (maison) et dans « Au centre de Namur » (infos).
- **S11 ·** La photo d'accueil est le fichier Shutterstock du site actuel (même md5 que `photos/hero-stock.jpg`), marquée « Photo d'illustration ». Le dossier annonçait des photos libres : droits à vérifier avant toute diffusion au-delà de la maquette.

## Ce qui est bien (à ne pas casser)

1. Vignette « bandeau gris, titre rouge, points de suite » et trait continu : lisibles et cohérents sur carte, accueil, maison, infos, 404.
2. Réservation par téléphone au premier écran ; horaires, services et paiements concordent avec le site du client.
3. Aucune erreur console, aucun débordement aux 4 largeurs, mention, logo KYW et `noindex` sur les pages.
