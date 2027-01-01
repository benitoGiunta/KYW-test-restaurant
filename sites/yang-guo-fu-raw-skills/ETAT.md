# ETAT · yang-guo-fu-raw-skills · fin de la phase 1 (construction-1)

## Fait
- Skills du harnais installés dans `~/.claude/skills/` (website-art-direction, section-layout-systems, design-imagery-photography, website-operating-rules, refero, design-md, web-typography). Emil Kowalski et Modern Web Guidance non chargés (phase 1 sans animation ; MWG non interrogé faute de budget de réponses).
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (affiche orange, coupelle à sauce, napperon), choix motivé : **l'affiche orange de l'enseigne** (`photos/04-affiche-orange-logo.jpg` + pastille du logo `09-logo.png`).
- `DESIGN.md` : front matter design.md (couleurs, typo, composants), implementation principles, palette relevée sur les photos, deux voix (Oswald 600 / Literata, CJK Noto Serif SC 700), 4 composants R1 (sceau, pavage, colonne, fenêtre ronde) avec leurs pages, table photo → emplacement, « Outils raw-skills » (O2, O7, O8, O12 retenus ; autres écartés avec raison), R1 à R22 dans « Do's and Don'ts ». Lint `npx @google/design.md lint` lancé (journal `.logs/ygf-raw-designlint.log`).
- `PLAN-SECTIONS.md` : sections de chaque page, motifs, fonds, contrôle des répétitions et de R15.
- Contenu : `src/data.js` lit `data/restaurants/yang-guo-fu/donnees.json` et normalise (œ, casse des menus, espaces insécables fr-BE, séparation FR / 中文, horaires en phrase, prix du bol minimum calculé 400 g × 3,49 € = 13,96 €).
- Pages statiques : accueil (scène-affiche, quatre gestes, cinq menus, appel), carte (ticket de pesée, index collant, 4 bouillons en fenêtres rondes, 6 sauces, menus 2 versions, suppléments, boissons), le malatang (affiche entière, colonne des quatre gestes, jauge d'épices, saveurs vegan), infos (adresse en affiche, sceau-plan, frise 24 h, numéro en très grand une seule fois), 404 de marque.
- Polices auto-hébergées, sous-ensembles woff2 : 54,1 Ko au total (4 fichiers) ; og 1200×630 composées (PIL) pour 4 pages ; favicon SVG/ICO, apple-touch-icon.
- Build OK (`scripts/q.sh yang-guo-fu-raw-skills-build node scripts/build-site.mjs sites/yang-guo-fu-raw-skills`), `verifier-livraison.mjs` OK (R19/R21), 32 prix de donnees.json présents sur la carte (R12).

## Reste (phases 2 et 3)
- R10 : séquence d'entrée, révélation liée au sceau (tampon), interaction signature, transition de page avec élément partagé (view-transition-name sur h1/héros), survols à 2 propriétés partout (déjà posés sur liens, boutons, index), reduced motion.
- Index de la carte : marquer la rubrique courante (`aria-current`) au défilement (JS léger, phase 2).
- QA navigateur complète : R3 (vides du premier écran à 1440×900), R4 (h1 ≥ 88 px : 7,5 rem au plafond, à mesurer), R17 (premier écran 390×844 de l'accueil : vérifier que le CTA tient au-dessus de la barre de navigation mobile), R18, R22 (débordements 390/768/1280, titre du héros `width: 130%` à vérifier), contrastes réels, CONTROLE.md (tableau R1 à R22) et relecture R20.
- Vérifier la lisibilité du « 楊 » et des noms chinois (sous-ensemble Noto Serif SC) sur capture.

## Décisions et hypothèses
- Pas de réservation (donnees.json : aucune) : action principale « Commander en ligne » vers `https://yangguofubelgium.be/online_order/` (page listée dans `site_actuel_analyse.pages`), téléphone en secondaire. Aucune mention de livraison ou de retrait (non précisé).
- Dimanche à `null` : jamais affirmé ; infos dit « Le dimanche, appelez avant de passer. » ; pas de statut ouvert/fermé (R14).
- Le statut succursale/franchise n'est pas affirmé : le texte dit seulement « l'affiche orange de l'enseigne ».
- Les menus malatang et mala mix ont les mêmes plats et prix : présentés une fois avec les deux versions (chaque prix sur sa ligne).
- Orange de fond assombri après le lint design.md (blanc sur #d0683d = 3,67:1) : fond `#b5512a`, orange clair `#e58a5f` pour le texte sur ardoise.
- Aucune photo de salle ni de façade : l'infos s'ouvre sur un système typographique (R7), le « plan » est un sceau stylisé avec coordonnées et lien OpenStreetMap (pas de géographie inventée).
