# ETAT : parfums-d-asie-awwwards, construction-2

## Fait (phase 1)
- Brief, concepts, Concept Card, système, pages, contenu réel, favicon, og.png, JSON-LD (voir DESIGN.md).

## Fait (phase 2)
- `src/motion/numero.ts` : pilote « le numéro », odomètre à 3 roues construit en JS (31, 55, 45, 100, noms et prix réels en `data-odometre`), nouveau numéro toutes les 4 s, respiration + pointeur au ticker, clic = numéro suivant, pause hors écran et onglet caché.
- `src/motion/idle.ts` (entrée de repos), `src/motion/menu.ts` (menu mobile accessible), `src/motion/setup.ts` (rideau du bon avec numéro de page).
- `src/styles/motion.css` : trois traitements (roulement, remplissage, trait), menu plein écran sous 760 px, odomètre, rideau, cibles tactiles, mouvement réduit ; tous les `:hover` retirés de site.css.
- Reveals sur toutes les pages (h1 split intro, hero, statement, index, formules, paire, mur, réservation, 404 en chars).
- Correctifs : accents des capitales coupés par le masque SplitText, copies de roulement qui débordaient, virgule tabulaire de l'index, bouton papier inline remplacé par `.btn--encre`.
- Build OK (`.logs/pda-awww-build4.log`). Contrôle navigateur (`.logs/pda-aw2-check4.log`) : 0 erreur JS, scrollWidth 1440 et 390 sur 5 pages, menu, Échap, réduit OK.
- DESIGN.md : checklist 19 à 47 (phase 2).

## Reste (phase 3)
- Shoot complet (agent captures) puis : `hover.noHoverChange`, `idleMotion`, `reduced.*`, contraste, cibles (points 35, 36, 41, 45, 47).
- RAPPORT.md ; og.png à refaire si le hero change (il n'a pas changé de composition).
- Vérifier à l'œil un roulement complet sur `.index__ligne` et `.plat` après le correctif de marge (capture statique faite avant).

## Décisions et pièges
- Pas de loader, pas de GL, pas de follower de curseur.
- L'odomètre n'existe qu'avec `.motion` : en réduit ou sans JS, le « 31 » imprimé reste.
- Les numéros du rideau viennent des données (116 plats, n° 11 rue Patenier, indicatif 081) ; 404 pour une adresse inconnue.
- Port 4471 occupé par un autre agent : serveur de contrôle sur 4497.

## Phase 3 (construction-3)
- Cibles tactiles et survol du logo corrigés (motion.css), rebuild OK, audit 0 FAIL, captures ciblées réservation et a-propos propres. RAPPORT.md écrit.
- Reste : critique jury indépendant (non lancé), contraste de la note du pied KYW (paquet).
