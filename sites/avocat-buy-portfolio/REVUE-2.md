# Revue portfolio · Julien Buy, avocat fiscaliste · passe 2

Verdict : A_CORRIGER (0 F0, 1 F1, 1 F2, 7 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un dossier juridique en « § », annoté au stylo, qui dit qui est l'avocat, ce qu'il traite, ce que cela coûte et comment ouvrir un dossier.

Scores /10 :
- design 7 : portrait en grand à côté du titre et hiérarchie claire (`d-01-hero`), mais les traits au stylo, qui portent l'idée, sortent coupés.
- usabilité 8 : « Appeler » sur les 19 pages à 390, 360 et 320, sommaire 44 px, fiche qui explique ses erreurs, rideau découvert en 392 à 415 ms.
- créativité 6 : le dossier annoté reste cohérent ; les pages intérieures sont uniformes.
- contenu 8 : faits fidèles à `donnees.json`, conditions de facturation avec chaque montant ; quelques redites et libellés faibles.
- technique 9 : 19 pages à 1440/390/360/320 sans erreur console, sans violation axe (1440 et 390), sans débordement ; 64 liens relevés, 0 lien interne ou ancre mort.

Preuves : `QA-revue2.md` et planches, scripts ciblés (`.logs/avocat-buy-r2-*.log`). Grep déontologie § 9 : seuls « 21 % » et des séquences d'URL encodées. Les 12 publications correspondent à `publications.txt`. Chemins relatifs à `sites/avocat-buy-portfolio/`.

## Corrections annoncées par REVISION-1

| id | résultat | preuve |
|---|---|---|
| F0-1 envoi sans JS | vérifié | JS coupé, accueil et fiche, 1440 et 390 : bouton désactivé, Entrée et clic ne changent pas l'URL, message `noscript` visible |
| F0-2 tarif | vérifié | TVA, frais, débours et provisions avec chaque montant (héros, § 4, honoraires, 10 matières, fiche) ; plus de cercle dans le héros |
| F1-1 numérotation | vérifié | héros sans numéro, § 1 à § 6 sans « suite » |
| F1-2 notes de production | vérifié | aucune des phrases citées dans le `dist/` |
| F1-3 publications | vérifié | 12 titres avec auteur, tri 2025 vers 2017 |
| F1-4 corps | vérifié | rien sous 15 px ; 15 px réservé aux libellés et à l'en-tête |
| F1-5 cibles | vérifié | seul « Réalisé par » (pied KYW partagé, 24 px) reste sous 44 px |
| F1-6 appel mobile | vérifié, reste F3-1 | lien `tel:` au premier écran des 19 pages à 390, 360 et 320 |
| F2-1 élision | vérifié | « d'une heure » d'un seul tenant |
| F2-2 numéros de page | vérifié | aucun numéro hors accueil |
| F2-3 redites | vérifié, reste F3-4 | § 2 et § 4 fusionnés |
| F2-4 portrait | vérifié | `d-01-hero` |
| F2-5 rideau | vérifié | 415 ms à 1440, 392 ms à 390 |
| F2-6 situations | vérifié | romain, taille du corps |

## Findings

### F1

**F1-1 · les traits au stylo sont coupés dès que le mot dépasse environ 200 px.** `src/styles/base.css:37` (`vector-effect: non-scaling-stroke`) avec `:134` (`stroke-dasharray: 1 1`) et `pathLength="1"` (`src/components/Annot.astro:7-8`). Preuve : capture du `h1` après 4 s, mouvement actif et réduit : à 1440, le soulignement de « avocat fiscaliste » (470 px) a un trou sous « fiscali » ; à 390 (238 px), il s'arrête avant « te ». Sur la 404, l'ovale de « manquante » est ouvert en bas. Autres traits de plus de 200 px à 1440 : « au barreau de Namur », « 100 à 150 € HTVA », « Registre des publications », « +32 81 40 79 40 », « Les matières du cabinet ».
Attendu : au repos `stroke-dasharray: none` ; animer le tracé sans dépendre du tiret (par exemple `clip-path: inset(0 100% 0 0)` vers `inset(0)` sur le SVG, dans `motion/annot.ts`). Contrôler aussi `.curtain__trait` (`base.css:248`, même construction, non mesuré).

### F2

**F2-1 · guillemet ouvrant seul en fin de ligne.** `src/pages/index.astro:38`, `src/pages/avocat.astro:14`, `src/data/site.ts:31` : espaces ordinaires à l'intérieur de « ». Preuve : accueil à 390, § 1, « à Namur. « » puis « J'entends » à la ligne.
Attendu : U+00A0 à l'intérieur des guillemets.

### F3

- **F3-1 · pages intérieures à 390** : le premier écran montre le mot « Appeler », mais ni le numéro ni l'adresse en clair (sauf contact et fiche pour le numéro). Déontologie § 8. Une ligne de coordonnées sous le titre suffit.
- **F3-2 · citation coupée sans « […] »** (ancien F3-1, non traité) : « … traiter personnellement votre dossier. » alors que la phrase du site continue.
- **F3-3 · descriptions de matières** (ancien F3-2, non traité) : « D'autres problèmes peuvent aussi être traités par Me Buy. » sert de description à « Bail, roulage, actionnaires » ; description tautologique pour les entreprises en difficulté ; majuscule après les deux-points dans les métas.
- **F3-4 · redite** : la phrase « TVA de 21 % en sus ; frais et débours… » figure deux fois sur l'accueil et sur `/honoraires/` (WARN de l'audit). La redite entre héros et § 4 est admissible (une par montant) ; sur `/honoraires/`, une seule mention couvrant taux et première réunion suffit.
- **F3-5 · titre « Les honoraires, écrits d'avance »** : peut se lire comme un prix fixé d'avance alors que la facturation est horaire. Préférer « Honoraires et frais ».
- **F3-6 · liens en bloc dans les phrases sous 900 px** (effet de la règle 44 px) : sans JS, la phrase de la fiche se casse en cinq lignes avec un point seul ; interlignage irrégulier dans « Pour prendre rendez-vous » ; « · » seul après « Toutes les mentions ».
- **F3-7 · fiche** (ancien F3-3, non traité) : « Contentieux fiscal » présélectionné.

## Ce qui est bien (à ne pas casser)
1. Déontologie tenue : ni avis, ni promesse, ni « spécialiste », ni chiffre inventé ; mise en garde au-dessus du bouton ; aucun envoi possible ; mentions complètes.
2. Premier écran : nom, métier, ville, portrait, adresse et téléphone, à 1440 comme à 390.
3. Robustesse : axe, console, liens et débordements propres sur les 19 pages ; lien d'évitement ; sommaire mobile qui se ferme par Échap.
