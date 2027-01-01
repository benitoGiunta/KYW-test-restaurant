# ETAT · brasserie-le-bovesse-raw-skills · fin de phase 1 (construction-1)

## Fait
- Direction (`DIRECTION.md`) : 3 directions sur objets réels, retenue « Le plateau du garçon » (logo `00-logo.png` + `07-serveur-plateau.jpg`).
- Système (`DESIGN.md`) : linté par `npx @google/design.md lint` (0 erreur, 3 avertissements « orphaned-tokens » sans effet), exporté en `src/styles/design-tokens.css` (référence ; les valeurs sont reprises dans `global.css`). Palette, deux voix (Zodiak 700 / Switzer 400-600, 56,7 Ko), R1-R22 en Do's and Don'ts, 4 composants (Cartouche, Plateau, Virgule, Rail), table photo, « Outils raw-skills » (retenus O3, O7, O8, O10, O11).
- `PLAN-SECTIONS.md`, `CONTROLE.md` (état phase 1).
- Pages : accueil, carte (108 lignes depuis donnees.json, familles repliables, index collant, plateau garni, vedette), terrasse & véranda, infos (ardoise horaires, numéro géant unique, plan stylisé SVG), 404 de marque.
- `src/data.ts` lit `donnees.json` directement (normalisation œ, ’, ±, espaces insécables).
- og.png 1200×630, favicons, logo détouré (fond blanc extérieur rendu transparent).
- Build OK (`scripts/q.sh brasserie-le-bovesse-raw-skills-build node scripts/build-site.mjs sites/brasserie-le-bovesse-raw-skills`) ; `verifier-livraison.mjs` : R19 complet ; 0 prix manquant.

## Reste
- Phase 2 : mouvement R10 (entrée, révélation liée au plateau, interaction signature, transition à élément partagé sur la Cartouche / h1), filtre de carte éventuel, jour courant des horaires seulement si R14 le permet.
- Phase 3 : captures 1440/390 de chaque page, mesures section C (R3, R4, R8 contrastes, R11 hauteur mobile, R17, R18, R22), relecture R20, CONTROLE.md complet.
- Points à surveiller en capture : chevauchement `.scene__texte` (marge −12 %) sur le plateau ; cartouche de la véranda en absolu sur la photo à 1024-1280 px ; ovale du plateau garni à 1024 px ; lisibilité du texte du plan SVG en mobile.

## Décisions et hypothèses
- Skills du harnais copiées dans `~/.claude/skills/` et appliquées depuis leur SKILL.md. Socle D : seul `@google/design.md` utilisé (npx) ; Refero, web-typography, Modern Web Guidance et Emil Kowalski non téléchargés en phase 1 (budget de réponses), à prendre en phase 2 pour le mouvement.
- Pas de QA navigateur dans cette phase (consigne).
- Faits retenus : horaires du site officiel (donnees.json) ; « 100 couverts » (donnees.json, analyse du site) ; menu des fêtes masqué hors décembre ; « À emporter » omis (modalités inconnues) ; parking, terrasse chauffée omis (Cirkwi seul).
- Photos écartées : 03, 06, 08 (doublons / qualité), 15 (texte seulement).
- Socle technique (package.json, astro.config.mjs, structure du verifier) repris d'un autre site raw-skills d'un autre restaurant ; rien de la direction des autres variantes du Bovesse n'a été lu.
- `pnpm install --filter … --offline` a modifié `pnpm-lock.yaml` : non commité.
