# Revue raw-skills · Brasserie 126 · passe 2

Verdict : A_CORRIGER (0 F0, 0 F1, 4 F2, 5 F3)

Lecture en une ligne de l'idée du site : la brasserie est la maison au n° 126, qu'on traverse par sa porte (plaque de rue, imposte en éventail, vantaux bordeaux).

Réserve de publication hors site, inchangée : faillite de la SRL GODELFRAY ouverte le 06/03/2026, activité non confirmée (dossier.md, « ALERTE »). À confirmer avec le client avant toute diffusion.

## Scores /10
- Design : 7. Héros tenu de 360 à 1920 px (planche heros) ; reste le schéma d'accès presque vide (infos 1440).
- Usabilité : 7,5. Téléphone et horaires nets, menu opaque ; /maison/ n'a aucun bouton d'appel dans la page.
- Créativité : 6,5. Plaque, imposte et coupe de la maison propres à l'adresse ; motif de l'arc très répété.
- Contenu : 7. Carte illustrative marquée, procédures inventées retirées ; une phrase reste non prouvée.
- Technique : 9. Build OK (QA) ; 5 pages à 390 et 1440 : 0 violation axe, 0 erreur console, liens internes en 200 ; débordement 0 sur 5 pages x 360/390/768/1024/1440/1920 ; CLS 0, LCP mobile 864 ms au plus.

## Corrections annoncées par REVISION-1.md : vérification
| id | état | preuve |
|---|---|---|
| F0-1 | tenu | sources des 5 pages relues : plus de procédure ni de service inventé (voir toutefois F2-a, autre phrase) |
| F1-1 | tenu | 4 blocs de plats et prix, chacun « illustratif », `placeholder: true` |
| F1-2 | tenu | 3 photos CC0 légendées « Photo illustrative », chiffres romains des fenêtres retirés, vantaux dessinés, og.png refait |
| F1-3 | tenu | « Brasserie » ne touche plus la photo (captures 390, 768, 1024, 1440) |
| F1-4 | tenu | 768 et 1024 : adresse et boutons sous la porte, bouton 235 x 48 sur une ligne |
| F1-5 | tenu | bandeau sans numéros, noms du menu |
| F1-6 | tenu | rue, îlots et bâtiment retirés, légende visible (effet de bord : F2-c) |
| F2-1 | tenu | en-tête `static` à 390, `sticky` et opaque à 1440 |
| F2-2 | tenu | 4 pièces empilées à 390, débordement 0 |
| F2-3 | tenu à partir de 768 | 760 x 281 chargé pour 560 x 280 ; reste sous 700 px (F3-a) |
| F2-4 | tenu | « à la Brasserie 126 », « pour en faire la Brasserie 126 » |
| F2-5 | tenu en partie | cartes réécrites ; les trois navigations restent (F3-b) |

## Findings
Captures citées (carte-390, infos-1440, heros) : QA dans `.shots-brasserie-126-raw-skills-revue2/`, vues ciblées de la revue dans `/tmp/claude-0/s/189761010805/scratchpad/rv2-b126/`.

### F0, F1
Aucun.

### F2
- **F2-a · Affirmation non prouvée.** `src/pages/index.astro:60` : « la plaque donne son nom à la brasserie ». Ni dossier.md ni donnees.json ne parlent d'une plaque ni de l'origine du nom. Correction : « Avenue du Bourgmestre Jean Materne, au numéro 126. » (même prudence pour le titre « Trouver la plaque », `infos.astro:54` : « Nous trouver »).
- **F2-b · « Plats et prix ci-contre » est faux sur mobile.** `carte.astro:16` : sous 760 px l'ardoise est en dessous (carte-390). Il manque aussi l'article. Correction : « Les plats et les prix de l'ardoise sont illustratifs. »
- **F2-c · Le schéma d'accès ne montre plus rien.** `infos.astro:60-66` : à 1440, un grand arc clair avec une seule barre noire et une petite plaque ; il se lit comme un bloc non chargé (infos-1440, infos-390 : 350 x 245 px). Correction : supprimer la figure et agrandir l'adresse et le lien « Itinéraire », ou la remplacer par la porte dessinée du 126.
- **F2-d · Aucune action de réservation dans /maison/.** 0 lien `tel:` dans `main` ; depuis que l'en-tête n'est plus collant sous 760 px, il faut remonter en haut ou descendre au pied d'une page de 3 700 px. Correction : reprendre le bloc « Réserver une table » de `carte.astro` avant « Page suivante ».

### F3
- F3-a : à 360 et 390 px (DPR 1), la photo du héros est agrandie 1,31 fois (304 x 112 pour 294 x 147). `index.astro:20` : `sizes="(max-width: 700px) 106vw, 760px"`.
- F3-b : menu, bandeau « Page suivante » à 4 cases et colonne « Pages » du pied se suivent sur chaque page.
- F3-c : les mentions « illustratif » de l'ardoise sortent en Bodoni 12 px, déliés peu lisibles (`global.css:313` : `var(--texte)` n'existe pas, la police voulue est sans doute `var(--lecture)`).
- F3-d : les hachures de « La terrasse » passent toujours derrière le texte (home 1440 et 390).
- F3-e : « une brasserie familiale » (`maison.astro:22`) vient du champ `positionnement` de donnees.json, synthèse de recherche ; le texte du site actuel dit seulement « ancienne maison de maître, rénovée par leurs soins ». Retirer « familiale » ou le faire confirmer.

## Faux positifs du QA (ne rien corriger)
- « Lien d'évitement en premier : non » : le premier Tab donne « Aller au contenu » sur les 5 pages.
- 404 à 4,36:1 et cible 128 x 20 : c'est la 404 racine servie par `serve.mjs` ; le `404.html` du site a 0 violation.
- 11 tirets sur Infos : plages horaires.

## Vérifié, sans défaut
Nom, adresse, téléphone, e-mail, Facebook, horaires conformes à donnees.json ; mention, logo KYW, `noindex`, un `h1`, `lang="fr-BE"` sur les 5 pages ; aucun texte masqué après défilement avec le mouvement actif.

## Ce qui est bien (à garder)
1. Le héros : « Brasserie », l'imposte avec la photo du client et la plaque 126.
2. Le tableau des horaires et le numéro en très grand sur Infos, lisibles d'un coup d'oeil à 390 px.
3. La 404 « Cette porte n'existe pas au 126 », avec deux sorties claires.
