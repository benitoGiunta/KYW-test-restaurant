# Revue awwwards · Englebert (Namur) · passe 3

Verdict : PUBLIABLE (un F2 reste, à corriger avant publication si une passe de correction suit)

Lecture en une ligne de l'idée du site : le trait orange du logo devient surligneur, puis barre de censure qui se lève, pour un avocat de la liberté d'expression.

## Scores /10
- design : 8 (7 pages tenues à 1440 et 390 : grille, contrastes francs, photos créditées).
- usabilité : 8 (les trois ancres de Matières et les trois ancres depuis l'accueil arrivent à `top=0` ; retour arrière restauré).
- créativité : 7 (barre de censure liée au métier, transition en aplat orange, `d-00` et `d-90` de la planche accueil).
- contenu : 8 (contradiction e-mail levée ; grep § 9 limité à des occurrences sourcées).
- technique : 8 (7 pages à 1440, 1024, 390, 360, 320 : 0 erreur console ou requête, 16 liens internes en 200, 0 débordement).

## Vérification de REVISION-2
| id | résultat | preuve (Playwright sur le `dist/`, serveur local) |
|---|---|---|
| F1-1 ancres internes | tenu | 1440x900, 1280x720, 1920x1080, 1024x768, 390x844, 320x640 et 1440x900 en mouvement réduit : 3/3 à `top=0` (-1 px sur une à 320) au clic direct, après navigation depuis l'accueil et au clavier ; focus sur la cible ; accueil vers `matieres/#…` 3/3 ; retour arrière à la position quittée ; lien d'évitement fonctionnel ; 0 erreur de page |
| F2-1 contradiction e-mail | tenu | « La correspondance et les documents s'échangent par e-mail ; le cabinet ne tient aucun dossier papier. » dans `rendez-vous/index.html` |
| F2-2 espaces insécables | tenu dans le HTML, **pas à l'écran sur un titre** | 0 espace simple avant `: ; ? ! »` ni après `«` dans les 7 HTML ; voir F2-1 ci-dessous |
| F2-3 en-tête à 320 px | tenu | nom non rogné à 320, 360 et 390 ; `scrollWidth` = largeur sur les 7 pages |

Note sur F2-3 : mesuré à 320, 360 et 390 ; 340 n'a pas été remesuré.

Déontologie : grep § 9 = « Spécialisation(s) » (prouvées), « garantie » (texte du cabinet sur la procédure), « 100% » (CSS). Aucun avis, chiffre commercial, cas client ni tarif ; mise en garde présente sur le formulaire, Mentions complète. Mention KYW, logo, noindex, `lang="fr"` et h1 unique sur les 7 pages.

## Findings

### F0 bloquant
Aucun.

### F1 majeur
Aucun.

### F2 mineur
- **F2-1 · Matières : au téléphone, une ligne du titre commence par « : »** · `src/pages/matieres.astro:25` (`h2[data-split="lines"]`, texte `src/data/site.ts:39`) « Droit de la création : droits d'auteur et droits voisins ». À 320, 360 et 390 px : « Droit de la création / : droits d'auteur / et droits voisins » (planche `englebert-law-item` m-03 du QA, capture ciblée à 390). La U+00A0 est bien dans le HTML ; la coupure apparaît après le découpage en lignes (cause probable : SplitText coupe aussi à l'insécable). Le même titre sur l'accueil, sans découpage, est correct. Correction : retirer `data-split` de ce titre quand il contient « : », ou rendre « création : » dans un `<span style="white-space:nowrap">` ; vérifier à 320, 360, 390.

### F3 finition (reports, non traités par REVISION-2)
- F3-1 : deux `contentinfo` (pied du site + `kyw-footer`), non remesuré.
- F3-2 : liens des Mentions bas (17-19 px), non remesuré.
- F3-3 : Honoraires, les deux derniers paragraphes flottent avec de grands vides (visible à 1440 et 390).
- F3-4 : sans JS, le bouton « Menu » ne fait rien, non remesuré.
- F3-5 : accueil, mots-clés séparés par des virgules avec majuscules.
- F3-6 : une ancre suivie ne crée pas d'entrée d'historique (« retour » quitte la page) ; choix assumé par la révision.

## Ce qui est bien
1. Interception des ancres : fiable à toutes les tailles, au clavier et en mouvement réduit.
2. Contenu sobre et rattaché au cabinet, parcours contact dès le premier écran mobile.
3. La barre levée sur « liberté d'expression » donne une identité nette.

## Limites de la revue
- Build, LCP, CLS, axe et clavier : ceux de `QA-revue3.md` (accueil et Matières). Les 7 pages ont été parcourues par scripts temporaires (scratchpad, non commités) sans nouvel audit axe.
- La « 404 » de `QA-revue3.md` (axe color-contrast, cible 128x20) est la page générique du serveur à la racine de `dist/`, pas celle du site : faux positif. La `404.html` du site a été vérifiée à part.
- Chromium headless seulement ; liens externes (PDF, LinkedIn, OpenStreetMap, doctrine) non ouverts.
