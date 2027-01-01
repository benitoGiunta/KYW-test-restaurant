# Revue raw-skills · Le Servais · passe 3

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 1 · F2 : 0 · F3 : 11)

Lecture en une ligne de l'idée du site : le lieu raconté par ses assiettes rondes à double filet turquoise, sur crème et sol moucheté, avec la typographie condensée de l'enseigne.

## Scores /10
- Design : 7. Assiette et enseigne tenues d'un bout à l'autre ; défauts de finition seulement (fondu de l'index mobile, axe du hero).
- Usabilité : 6. Les ancres arrivent désormais au bon endroit, mais à partir de 1024 px la carte ne défile plus quand la souris est sur l'index.
- Créativité : 7. Assiette, cadran 24 h et 404 « Rien dans cette assiette » restent propres au lieu.
- Contenu : 8. La contradiction sur la réservation est levée ; restent les apostrophes mêlées.
- Technique : 8. 0 erreur, 30 liens internes sans mort, 0 débordement sur 5 pages à 6 largeurs (360 à 1920), axe 0 à 390 et 1440, CLS mobile 0,023 au plus, LCP mobile 1184 ms au plus (QA).

## Méthode
QA-revue3.md et ses planches (build de 20:05, postérieur à REVISION-2). Mesures ciblées : 21 liens de l'index cliqués à 360, 390, 767, 768, 900, 1023 et 1024 px ; chargement direct des 21 ancres à 360, 390 et 768 ; molette réelle sur l'index à 6 tailles ; 5 pages (dont le vrai `404.html`) à 6 largeurs. Liens externes non testés. Preuves : `.shots-le-servais-raw-skills-revue3/relecteur/`.

## Corrections de REVISION-2

| Finding | État | Preuve |
|---|---|---|
| F1-1 titre caché sous l'index | tenu | 0 titre caché au clic (7 largeurs) ni en chargement direct (3 largeurs) ; « Desserts » à y 193 sous un index à 160 (390), 161 sous 124 (768) |
| F2-1 vide en-tête / index | tenu | en-tête bas 67, index haut 66 à 768, 900 et 1023 px (voir F3-9 avec texte agrandi) |
| F2-2 fin d'index hors écran | tenu, avec régression | « Digestifs » atteignable à la molette à 1024x768, 1280x720, 1366x768, 1280x560 ; mais le défilement de la page est bloqué (F1-1) |
| F2-3 réservation contradictoire | tenu | « Réservez en ligne ou appelez le 081 73 65 52. », lien `tel:+3281736552` (voir F3-10) |

## Findings
Fichiers relatifs à `sites/le-servais-raw-skills/src/`.

### F1
- **F1-1 Sur la carte, la page se fige quand la molette est sur l'index (régression de REVISION-2).** `styles/global.css:184` (`overscroll-behavior: contain`).
  Preuve : souris sur la colonne de gauche, 16 gestes de 300 px espacés de 700 ms depuis le haut : la page s'arrête à y 600 à 1440x900 (index débordant de 3 px seulement), à y 900 à 1366x768 et 1280x720, sur 4519 à 4721 px. Avec `overscroll-behavior: auto` injecté, elle atteint 4200 à 4500 au même protocole. Capture `relecteur/molette-1440.png` (état bloqué).
  Attendu : retirer `overscroll-behavior: contain` (garder `max-height` et `overflow-y: auto`), puis revérifier à la molette réelle, pas seulement par `scrollTop`.

### F3 (nouveaux)
- **F3-9** `styles/global.css:219` : `top: 66px` est figé. Avec une police de 125 % (injectée), l'en-tête monte à 81 px et recouvre 15 px de l'index à 800 et 1023 px. Les libellés restent lisibles. Attendu : hauteur exprimée en unité qui suit la police, ou mesurée.
- **F3-10** `pages/index.astro:85` : le nouveau lien « 081 73 65 52 » du bandeau n'a aucun changement au survol (`report.json`, h-03 : `react: none`).
- **F3-11** `styles/global.css:46` : l'en-tête à 96 % d'opacité laisse lire en filigrane le texte qui passe dessous (« Boulette frites 12,50 € » à 390, titre « Sharing food » à 1366 ; `relecteur/clic-desserts-390.png`, `index-1366-bas.png`). Attendu : fond opaque.

### F3 (repris de REVUE-2, hors périmètre de REVISION-2, fichiers non modifiés sur ces points)
- **F3-1** Index mobile : le fondu de droite (`mask-image`) rend aussi le fond transparent, le texte de la page transparaît.
- **F3-2** Accueil : adresse et actions décalées de l'axe du badge.
- **F3-3** Apostrophes droites et typographiques mêlées.
- **F3-4** En-tête mobile de 100 px, plus 58 px d'index sur la carte.
- **F3-5** Plan d'infos sans mention « plan schématique ».
- **F3-6** Pastilles de producteurs dessinées comme des boutons, non cliquables.
- **F3-7** Petites cibles (8 sur l'accueil, QA) ; texte en arc minuscule sur la 404.
- **F3-8** Le cadran d'infos ne montre pas la cuisine jusqu'à minuit le vendredi et le samedi.

Faux positifs du QA : la violation `color-contrast` de la « 404 » vient de la page brute du serveur (`404.html` réel : axe 0) ; robots.txt et sitemap sont hors champ sous une base.

Hors site (non compté) : `data/restaurants/le-servais/donnees.json` porte toujours « (menu enfants) » sur le Bolo du mardi.

## Ce qui est bien (à ne pas casser)
1. Les ancres de la carte : rubrique ouverte et titre visible à toutes les largeurs testées.
2. La carte complète et lisible, avec l'index actif et son focus clavier visible.
3. Le socle : mention et logo KYW, `noindex`, `lang="fr-BE"`, JSON-LD et un seul `h1` sur les 5 pages.
