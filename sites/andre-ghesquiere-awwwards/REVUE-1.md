# Revue awwwards · Julie André et Blaise Ghesquiere, avocats · passe 1

Verdict : A_CORRIGER (F0 : 0 · F1 : 2 · F2 : 2 · F3 : 5)

Lecture en une ligne de l'idée du site (formée avant DESIGN.md) : une porte à deux montants, un par avocat ; chaque matière est une pierre qui montre d'un regard qui la pratique.

Scores /10
- Design : 7,5. Palette pierre et ardoise, glyphique et photo de porte cohérentes (`home/d-01-hero.png`, `extra/p1440.png`) ; la 404 et la légende de la baie sont plus faibles.
- Usabilité : 8. Téléphone et adresse au premier écran de 320x568 à 1366x768, ancres et retour corrects ; chevauchement d'en-tête à 320 px et noms cliquables peu reconnaissables.
- Créativité : 7. La baie des matières est propre à ce cabinet (`home/d-03-scroll.png`) ; le reste est une mise en page sage.
- Contenu : 7,5. Aucun fait inventé, couples avocat / matière exacts ; le texte sur l'internement omet une condition.
- Technique : 8,5. 0 erreur console, 0 violation axe (6 pages x 1440 et 390), 0 débordement, LCP mobile 2,0 s, CLS ≤ 0,007.

## Contrôles métier (déontologie § 9)

- Contrôle métier (`QA-revue1.md`) : aucune ligne ALERTE. Les deux liens avocats.be répondent 200, 0 police tierce.
- Grep § 9 sur `dist/` : aucune occurrence dans le texte (les seules correspondances « n % » viennent du CSS et des URL encodées).
- Couples avocat / matière (script, pages Matières, Cabinet et accueil contre `donnees.json`) : 7 pour Julie André, 5 pour Blaise Ghesquiere, 0 écart.
- Tarifs : aucun montant sur le site, aucun honoraire publié par le cabinet.
- Mentions contre le § 7 : dénomination, personnes physiques, barreau, adresse, deux BCE, `tel:`, `mailto:`, Ordre, AVOCATS.BE, code de déontologie, responsable du traitement présents. Aucun assureur publié. TVA : voir F3-3.
- Formulaire : mise en garde au-dessus du bouton, bouton désactivé sans JS (URL inchangée après Entrée), `<noscript>` présent, bouton actif après navigation ClientRouter.
- Agrément de médiation limité à la matière familiale (annuaire) : correct. Mandats non datés non publiés : correct.

## Findings

### F1-1 · En-tête : le nom passe sous le bouton téléphone à 320 px (toutes les pages)
- Preuve : `extra/accueil-ecran-320.png` (« André et Ghesquiere081 313 913 ») ; mesure à 320 px : texte de la marque jusqu'à x = 187, bouton à partir de x = 173, soit 14 px de recouvrement. À 340 px et au-delà : pas de recouvrement.
- Cause : `src/styles/site.css:145` place `.tete__nav .tete__tel` en `position: absolute` ; la marque ne lui réserve aucune place (`scrollWidth` reste à 320, donc invisible pour le QA).
- Correction : sous 22rem, sortir le téléphone de l'absolu ou réduire la marque et le bouton jusqu'à laisser au moins 8 px entre eux. Vérifier à 320, 340 et 360.

### F1-2 · Texte « Droit de l'internement » : la condition principale manque
- `src/data/site.ts:64`, rendu sur `/matieres/#internement` (`extra/ancre-390.png`).
- Le texte dit qu'un juge décide la mesure à l'égard d'une personne atteinte d'un trouble mental, « lorsque les conditions fixées par la loi sont réunies ». Il ne dit pas que la personne doit avoir commis un crime ou un délit : un proche peut confondre avec la mise en observation d'un malade mental (déontologie § 1, « effet juridique = condition comprise » ; loi du 5 mai 2014, art. 9).
- Correction proposée : « L'internement est une mesure de sûreté qu'un juge peut ordonner à l'égard d'une personne qui a commis un crime ou un délit portant atteinte à l'intégrité physique ou psychique d'autrui, ou la menaçant, et qui est atteinte d'un trouble mental abolissant ou altérant gravement son discernement ou le contrôle de ses actes, avec un risque de nouvelles infractions, dans les conditions fixées par la loi. »

### F2-1 · La légende de la baie explique la maquette avec un vocabulaire imagé
- `src/pages/index.astro:31` (`extra/reduit-accueil.png`, `home/planche.png` m-02) : « Une pierre qui traverse toute la baie est une matière des deux avocats. Une pierre d'un seul côté... ».
- « Pierre » et « baie » obligent à décoder le dessin ; le § 8 demande un langage clair pour un public en situation de stress.
- Correction : « Les matières sur toute la largeur sont pratiquées par les deux avocats ; les autres par celui ou celle dont le nom figure au-dessus. Choisissez un nom pour voir ses matières. »

### F2-2 · La signature interactive ne se voit pas
- Les deux noms du linteau sont des boutons sans aucun signe (ni bordure, ni soulignement, ni consigne) : au repos ils se lisent comme des titres de colonne (`home/d-03-scroll.png`). Au toucher, rien n'annonce que l'appui éclaire les matières (`extra/linteau-ghesquiere-390.png`).
- Correction : style de bouton visible au repos sur `.porte__nom` (`src/styles/site.css:172`) et consigne dans la légende (F2-1).

### F3-1 · 404 : grand rectangle vide au téléphone
- `404-site/planche.png`, m-01 à m-05 : la porte vide (`.baie-vide`, `src/styles/site.css:112`, `max-height: 55svh`) occupe environ un demi-écran de gris uni entre les boutons et le pied ; elle se lit comme une image manquante.
- Correction : la réduire à 30svh sous 40rem.

### F3-2 · « Les rendez-vous ont lieu au cabinet » n'est pas dans le texte du site client
- `src/pages/rendez-vous.astro:8`. `donnees.json` porte `lieux: ["cabinet"]`, mais `site-actuel/textes/accueil.txt` ne parle pas de rendez-vous : c'est une déduction.
- Correction : garder « Par téléphone ou par e-mail. » seul.

### F3-3 · Mentions : pas de numéro de TVA
- Le pied du site actuel publie « BE0817612901 » et la BCE donne les deux avocats assujettis à la TVA ; `donnees.json` retient « aucun numéro TVA publié ».
- Correction : ajouter « TVA BE 0817.612.901 » et « TVA BE 0817.575.188 » à côté des numéros BCE (`src/pages/mentions.astro:14`), ou noter la décision contraire en `a_verifier`.

### F3-4 · Accueil : le titre « Au cabinet » colle à son paragraphe
- `home/d-05-scroll.png` : aucune marge entre le h2 et le texte, alors que les autres titres de section respirent.
- Correction : marge de 1rem à 1,5rem sous le h2 de `.duo__texte`.

### F3-5 · Transition de page longue
- `home/d-90-transition-b.png` : écran entièrement sombre ; `src/motion/seuil.ts:17-24` enchaîne 0,8 s puis 0,9 s.
- Correction : environ 0,45 s puis 0,55 s. Au passage, la méta de l'accueil dit « roulage » (`src/pages/index.astro:10`) là où le site dit « circulation routière » : harmoniser.

## Ce qui est bien
1. La baie des matières répond d'un regard à « qui s'occupe de quoi », avec des liens directs vers chaque matière et des noms lus par les lecteurs d'écran.
2. Contenu sobre et fidèle : texte « À propos » mot pour mot, aucun chiffre ni promesse, pas de note de travail visible, aide juridique formulée correctement.
3. Contact robuste : téléphone dans l'en-tête, adresse au premier écran à toutes les largeurs mesurées, focus jamais masqué (28 Tab et 28 Maj+Tab sur 3 pages), mouvement réduit respecté.

## Preuves
Captures QA : `.shots-andre-ghesquiere-awwwards-revue1/{home,andre-ghesquiere-item,404-site}/`. Captures ciblées : `.shots-andre-ghesquiere-awwwards-revue1/extra/`. Mesures : `.logs/andre-ghesquiere-awwwards-mesures.log`, `-entete.log`, `-croise.log`.

Non jugés ici (à signaler au cabinet, sans correction sur le site) : adresse 317 (site actuel) contre 343 boîte 4 (BCE, annuaire) ; GSM de Me Ghesquiere 0475 (site) contre 0495 (BCE).
