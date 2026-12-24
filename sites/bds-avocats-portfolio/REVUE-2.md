# Revue portfolio · BDS – Avocats · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 1 F2, 8 F3)

Lecture en une ligne de l'idée du site : deux portes, « particulier » et « entreprise », reliées par une couture où l'on fait passer une matière d'un côté à l'autre, avec une seule équipe derrière.

Contrôle : `QA-revue2.md` et ses planches (build OK ; crawl limité à 3 pages), complétés par un script sur les 16 pages à 1440, 390 et 320 px et un script d'interactions (serveur arrêté).
- 0 erreur console, 0 requête en échec, 0 débordement, 65 liens distincts testés (ancres comprises pour les liens internes), 0 lien interne mort.
- Un h1 par page, `noindex`, `lang="fr"`, mention et pied KYW partout ; aucun saut de niveau de titre.
- axe : une seule règle, `landmark-no-duplicate-contentinfo` (modérée). Le contraste signalé sur la « 404 » par QA vient de la 404 racine servie par `serve.mjs`, pas de `404.html` du site.
- LCP mobile 1,0 s, CLS 0 ; 1,8 Mo pour tout le site.
- Grep § 9 : aucun « spécialiste », « expert », avis, promesse ou comparaison ; « 21 % » (TVA publiée par le cabinet) et valeurs CSS ou d'URL seulement. Formulaire : mise en garde, `mailto:`, aucune requête non GET.
- Mouvement réduit : seul le contenu des faces fermées de la couture est masqué (19 éléments, révélés au clic).

## Scores /10
- Design : 7. Système à deux faces net ; grands vides au-dessus des titres des pages intérieures (`avocats-1440`, `honoraires-1440`).
- Usabilité : 7,5. Matières visiblement cliquables, erreur du formulaire visible ; pages matière alourdies par de longues listes.
- Créativité : 7,5. La couture est propre au contenu et sa consigne est maintenant lisible (19 px au bureau, 17 px au mobile).
- Contenu : 7. Fidèle au cabinet, texte « Le cabinet » clair ; matières toujours minces (le cabinet ne publie rien).
- Technique : 9. 0 lien mort, 0 erreur, 0 débordement ; doublon de `contentinfo`.

## Vérification des corrections de REVISION-1.md

| Finding | État | Preuve |
|---|---|---|
| F0-1 BCE de D. Philippot | corrigé | « BE 0765.526.176 » sur `/mentions/` (capture 390), sans adresse de la base |
| F1-1 liens matière invisibles | corrigé | soulignement permanent et flèche (accueil, Particuliers, Entreprises, 390 et 1440) |
| F2-1 « Voir le côté… » | corrigé | « L'autre porte : entreprise / particulier » (pénal, médiation) |
| F2-2 champ sous l'en-tête | corrigé | envoi vide à 360, 390, 1440 : radio focalisée à 140 px, bas de l'en-tête 69 px |
| F2-3 héros sans identité | corrigé | « BDS – Avocats, à Namur et Embourg » visible ; bouton entreprise à 764 px (390×844) et 610 px (360×640) |
| F2-4 couture | corrigé | consigne nommant les deux côtés ; rien d'ouvert ; boutons au-dessus du pli à 1366×700 (668 px), 1280×720, 1024×700 |
| F2-5 libellés de remplissage | corrigé | pastilles redondantes retirées des matières doubles et pages annexes ; phrase des Mentions remplacée (reste : F3-8) |
| F2-6 fiches matière vides | corrigé, avec réserve | méthode de calcul, protection juridique, honoraires, téléphone, matières publiées (réserve : F2 ci-dessous) |
| F2-7 texte « Le cabinet » | corrigé | phrases courtes, mêmes faits ; « Outre les avocats » absent |

## Findings

### F0 (bloquant)
Aucun.

### F1 (majeur)
Aucun.

### F2 (mineur)
- **F2-1 · « Les matières qu'ils publient » est un mur de texte.** `src/pages/matieres/[id].astro`. Chaque fiche matière recopie toutes les matières préférentielles de chaque avocat cité, enchaînées par des « ; » (`matieres-famille-390` : plus d'un écran et demi pour quatre avocats ; idem Contrats, cinq avocats). La matière consultée se perd et la page Avocats est dupliquée. Correction : retirer le bloc et lier chaque portrait à sa fiche (`/avocats/#…`), ou le replier dans un `details`, ou passer en listes courtes.

### F3 (finition, sans effet sur la publication)
- **F3-1** Cibles sous 44 px : « Exposer » mobile 85×42, liens du menu 43 px, « Voir la matière » de la couture 32×34.
- **F3-2** Deux `contentinfo` (`.footer` et pied KYW) sur les 16 pages.
- **F3-3** Pastilles portraits de 44 px en gris, illisibles et sans nom visible (`/particuliers/`, `/entreprises/`).
- **F3-4** Mentions : « (barreau de Namur) » répété six fois dans une phrase ; barreau de Liège de M. Delforge absent ici (publié sur `/avocats/`). Une ligne par avocat.
- **F3-5** Titres des pages intérieures calés en bas d'un seuil presque vide au bureau.
- **F3-6** « Sociétés et ASBL » reste sous Droit des contrats côté entreprise (`src/data/site.ts:85`).
- **F3-7** Titre de l'actualité : « ? » renvoyé à la ligne à 390 px (accueil, `/avocats/`) ; mettre une espace insécable avant « ? ».
- **F3-8** Pastille « Côté particulier / entreprise » au-dessus du h1 des deux portes, redondante avec le titre.

Note pour le cabinet (hors findings, déjà dans `RAPPORT.md`) : la page Honoraires reprend fidèlement son texte sur le pourcentage et la commission en cas de gain ; à confirmer au regard de l'art. 446ter du Code judiciaire. « Baux à loyers » est aussi la graphie de la source.

## Ce qui est bien (à ne pas casser)
1. Couture : consigne claire, état initial neutre, fonctionne au clic et au mobile.
2. Téléphone et adresse au premier écran, formulaire avec mise en garde et sans envoi réel.
3. Honoraires et fiches avocats complets et fidèles, photos réelles du cabinet.
