# ETAT o-poke-portfolio (phase 2 sur 3, 01/12/2026)
Fait en phase 2 (build OK, audit 0 FAIL, 4 pages ; 320/390/768/1440 sans débordement ni erreur console) :
- Table « Sur la table » : `.table__rail` n'était plus masqué en desktop (écrasé par `.rail`) : `.table .table__rail`. Pièces redistribuées en deux rangées (y 1-5 % et 61-66 %, x 6 à 72 %) : le titre reste libre. Bouton « Remettre la table » (apparaît au premier déplacement, remet les 8 pièces en place) ; flèches du clavier déclenchent aussi l'état.
- Hero : exclusion des objets calculée sur le texte réel (Range + boutons), plus sur la boîte de 60 rem ; `.hero__inner > *` en `pointer-events: none` (sauf boutons) : les objets sous `.actions` sont saisissables. Drag vérifié (hero et table, souris et flèches).
- Marquee d'état : jour et heure en Europe/Brussels (`Intl`), plus de `Date` locale.
- Mobile : objet du manifeste ne recouvre plus le titre ni les boutons ; objets des en-têtes de page calés à droite (citron coupé en contact) ; rail de la table lisible.
- Reduced motion : table en grille 4 colonnes (≥ 64 rem), sans texte caché ; hero et avis statiques.
- Page Commander : étapes en h2 (audit : saut h1 → h3).
- Clics réels sur les 4 liens d'en-tête OK sur 4 pages ; bas de page : bandeau KYW, mention Maquette et un logo visibles.
Reste (phase 3) : RAPPORT.md, passe de finitions sur captures complètes (agent captures), relire crevette et gyoza dessinés à l'estime, `pnpm index`, publication par la session de correction.
Pièges : audit WARN « phrase répétée » (horaires) et « no sitemap/robots » = faux positifs connus ; `gabarits/UTILISATION.md` à mettre à jour par la session mère (guinguette → o-poke) ; pnpm-lock.yaml modifié par pnpm install (phase 1) ; non vérifié : transitions de page (rideau) et loader en capture.
Leçon proposée : data/usage/test-3/lecons-proposees/o-poke.md.

# Phase 3 (QA, 01/12/2026) : terminée
Fait : correctif contraste `.sauce` (carte, section canard) ; rebuild OK ; axe contraste 0 violation sur les 4 pages ; RAPPORT.md écrit.
Reste : `pnpm index`, commit, publication (session de correction) ; `gabarits/UTILISATION.md` (session mère).
Pièges : un bloc blanc posé dans une section `--canard` hérite du texte clair : fixer `color` sur le bloc.
