# Revue portfolio · Arcis Avocats · passe 3

Verdict : A_CORRIGER (0 F0 ; 2 F1, 0 F2, 4 F3). Les deux F1 sont à corriger avant publication.

Lecture en une ligne de l'idée du site : le nom ARCIS est bâti en pavés qui portent les matières et les publications, puis les pavés se détachent au défilement pour former la mosaïque de l'accueil.

Scores /10 :
- design 6 : mosaïque et typographie tenues, plus de trou en mouvement réduit (`cibles/pl-reduit.png`), mais le nom disparaît après un retour ou un rechargement (`cibles/r4-1024-haut.png`).
- usabilité 6 : adresse et deux téléphones au premier écran de 320 à 1440 px, position rendue au retour, mais focus entièrement masqué sous l'en-tête à partir de 900 px.
- créativité 7 : le nom en pavés reste une idée propre au cabinet, entier sur une rangée à 1100, 1150 et 1199 px.
- contenu 8 : 12 matières sans écart avec `donnees.json`, Mentions complètes, aucune invention ni montant.
- technique 6 : 0 erreur console, 33 liens internes sans mort, 0 débordement à 320, 390 et 1440, mais deux défauts d'état et de clavier.

## Corrections de REVISION-2 vérifiées

| id | résultat | preuve (dist/, port 4935) |
|---|---|---|
| F1-a (focus) | **partiel** | 0 masqué à 320, 390, 844x390 et 899 ; ancres sous l'en-tête (390 : 64 px pour un en-tête de 56 ; 1440 : 72 pour 72) ; focus dans l'en-tête sans défilement. Toujours masqué dès 900 px (F1-2) |
| F2-a (retour) | **partiel** | position rendue (300, 900, 1800 px, avant et arrière), mais le nom est détruit ensuite (F1-1) |
| F2-b (nom 1100-1199) | tenu | une rangée à 1100, 1150, 1199 ; pavés à 1200 ; 0 débordement |
| F2-c (mouvement réduit) | tenu | 1440 et 1920 : « Publications » prend sa rangée, 12 matières et 4 publications dans le nom |
| F2-d (pied à 17 px) | tenu | 0 texte sous 17 px sur 8 pages à 320, 390, 1440 |

## Contrôle métier et contrôles croisés (§ 9)

- Aucune ligne ALERTE. Liens avocats.be 200, code lié sur 8 pages, polices tierces 0.
- 3 lignes §9 jugées justifiées : titre d'ouvrage « Expertise… », titre de spécialiste (formulation exacte, inchangée depuis la passe 2), diplôme « à finalité spécialisée ». Les « 201% » et « 205000% » du grep sont l'encodage de l'adresse dans le lien OpenStreetMap.
- Couples avocate et matière : 12 matières, 0 écart. Mentions : BCE, barreau, adresse, `tel:`, `mailto:`, code, forme, vie privée présents. Aucun montant. WhatsApp présent dans `donnees.json`.
- Formulaire JS coupé : bouton désactivé, `method="dialog"`.
- Pied KYW, mention et `noindex` sur les 8 pages.

## Findings

### F0 bloquant

Aucun.

### F1 majeur

- **F1-1 · Le nom ARCIS disparaît après un retour arrière ou un rechargement fait plus bas que le haut de page.** `src/scripts/noms.ts`, pose (`gsap.fromTo(… autoAlpha: 0 …)`, filet abandonné si `scrollY > 2`), `armer` et `armerMobile`. Accueil, molette à 300 px, lien « Publications », retour, remontée en haut : il ne reste que les pavés étiquetés à 1440 et 1366 (`cibles/r2-1440-300-haut.png`, `r2-1366-300-haut.png`), deux carrés à 1024 (`r4-1024-haut.png`), quelques carrés à 390 (`r4-390-haut.png`). Au retour, un pavé plein recouvre aussi le h1 (« Ar…cats », `r2-1440-300-retour.png`). Même destruction au rechargement à 300 px (`r5-390-reload-haut.png`, `r5-1440-reload-haut.png`). Témoins intacts : chargement neuf, descente puis remontée, retour par le logo, retour arrière depuis le haut (`pl-r3.png`). La cause existe au rechargement indépendamment de REVISION-2 ; la restauration de position (F2-a) l'étend au retour arrière. Correction attendue (hypothèse à vérifier : la pose et le scrub se marchent dessus) : quand la page arrive déjà défilée, ne pas jouer la pose, ou tuer ses tweens et `clearProps` avant `armer`/`armerMobile`. Vérifier retour et rechargement à 390, 1024 et 1440, puis remontée en haut.
- **F1-2 · Focus clavier entièrement masqué par l'en-tête collant à partir de 900 px (WCAG 2.4.11).** `src/styles/base.css:124-128` : `scroll-padding-top` n'est posé que sous 900 px. En Maj+Tab depuis le bas, sur matières, avocates, contact, rendez-vous et publications : 12 liens ou champs entièrement cachés à 1024x700, 6 à 1280x720, 2 à 1440x900 ; 12 à 900x700 sur les 8 pages (« Maître Coralie Devies » y = 0 à 44 sous un en-tête de 72 px ; « Préparer l'e-mail » ; `cibles/majtab-1024.png`). Correction : appliquer à toutes les largeurs `scroll-padding-top`, la remise à 0 des `scroll-margin-top` des ancres et la marge négative des éléments d'en-tête (bloc « Revue 2 »), puis revérifier les ancres à 1440.

### F2 mineur

Aucun.

### F3 finition (restes des passes 1 et 2)

- **F3-a** h1 et accroche effacés alors qu'ils sont encore à l'écran : à 1366x768, opacité 0,40 à 300 px et 0 à 380 px (h1 à 245 px du haut) ; 0,73 puis 0 à 1440.
- **F3-b** À 844x390, le h1 est sous le premier écran (haut à 405 px).
- **F3-c** axe modéré `region` sur `.coordonnees` (8 pages) et `page-has-heading-one` sur l'accueil 1440 après défilement ; la 404 reprend la méta description de l'accueil.
- **F3-d** « Matière » répété sur les tuiles ; « Avocate, associée fondatrice. Avocate au barreau… » ; « Posez la question à ce moment-là » ; « Contact et accès » sans information d'accès.

## Ce qui est bien (à ne pas casser)

1. Adresse et téléphones au premier écran à 13 tailles testées ; barre d'appel nominative au téléphone.
2. Données et déontologie rigoureuses : aide juridique, titre de spécialiste, Mentions, formulaire sûr sans JavaScript.
3. Nom entier sur une rangée de 320 à 1199 px au chargement ; mosaïque sans trou en mouvement réduit.

## Mesures

`QA-revue3.md` (captures et audit du crawl : accueil, matières, 404) complété par des scripts Playwright ciblés (8 pages, clavier, premier écran, retour, rechargement) ; preuves dans `.shots-arcis-avocats-portfolio-revue3/cibles/`. Build non relancé (aucune source plus récente que `dist/`). Serveur sur 4935, arrêté après chaque série.
