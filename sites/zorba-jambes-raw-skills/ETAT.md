# ETAT · zorba-jambes-raw-skills · fin de phase 3 (construction-3, 02/01/2027)

## Fait
- Direction : `DIRECTION.md` (audit observations / hypothèses, 3 directions, choix motivé). Objet directeur : les tubes néon bleus de la façade (`photos/01-facade-soir.jpg`). Concept : « la nuit, la maison du Zorba est dessinée au néon bleu ; le site est tracé de la même ligne ».
- Système : `DESIGN.md` (front matter design.md, lint : 0 erreur, 7 avertissements), palette du lieu avec fichiers, deux voix (Syncopate 700 + Literata 400, 55,1 Ko), R1 à R22 dans Do's and Don'ts, 5 composants nommés (Faîtière, Fenêtre à jardinière, Enseigne, Tube, Nappe), table photo → emplacement, « Outils raw-skills » (O2, O3, O7, O8, O12 retenus ; les autres écartés avec leur raison).
- Plan : `PLAN-SECTIONS.md` (une forme exclusive par page : scène façade, index néon, frise des trois fenêtres, plan stylisé).
- Pages statiques : accueil, carte (82 lignes, 9 familles en `details`, index collant bureau et mobile, sélection illustrée à 3 niveaux), maison, infos (numéro en très grand une seule fois, tableau des horaires, plan SVG), 404 de marque. Données : `src/data/site.ts` lit la copie `src/data/donnees.json` (normalisation fr-BE, tzatziki).
- Livraison : og 1200×630 par page (PIL), favicon svg/ico, apple-touch-icon, canonical, JSON-LD Restaurant, noindex, polices préchargées. `verifier-livraison.mjs` : OK R19. 82 prix sur 82 retrouvés dans la carte rendue (R12). Build : `scripts/q.sh zorba-jambes-raw-skills-build node scripts/build-site.mjs sites/zorba-jambes-raw-skills` passe.

## Fait en phase 2 (construction-2, 02/01/2027)
- R10 : `src/styles/mouvement.css` + `src/scripts/neon.ts` (détail dans DESIGN.md « Mouvement et interactions »). Entrée (h1 qui s'amorce comme un tube, façade dévoilée, textes décalés), Faîtière tracée au défilement + Fenêtres qui s'ouvrent + jardinières qui se garnissent, signature « allumer une rubrique » (carte et plats signatures) + index qui suit la lecture, transition entre documents `@view-transition` avec h1 partagé (groupe 560 ms, sortie 220 ms puis entrée, fond nuit : vérifié image par image carte → maison, aucun double titre lisible). Tout est sous `html.motion` ; reduced motion : 0 animation, 0 texte caché sur les 5 pages (Playwright).
- Survols : 85 liens mesurés, tous à 2 propriétés ou plus (pied du restaurant compris, pied KYW non touché).
- R11 : filtre de carte (mot + végétarien), formulaire `hidden` sans JS, `aria-live`. Hauteur mobile de la carte à l'ouverture : 5 109 px (< 6 000).
- R16/R17 : en-tête mobile à deux rangs (marque + Réserver, puis les 3 pages ; `--entete: 100px` sous 720 px). Bouton d'en-tête masqué (visibility) sur accueil et infos en mobile pour garder une seule action par écran. 390×844 : accueil marque + façade + CTA (bas à 725 px), carte et maison : Réserver dans l'en-tête ; numéro en très grand : 1 seule fois (infos).
- R22 : 390 / 768 / 1280 / 1440 et 390 → 800 → 390 : scrollWidth = largeur partout (corrigé : h1 accueil `width: max-content` en mobile, grille carte mobile `minmax(0, 1fr)`). 0 erreur console.
- R18 : h1 intérieurs à 163 à 352 px du haut à 1440.
- og:image refaites par capture Playwright du rendu réel (1440×756, échelle 1200/1440, reduced motion) : 4 × 1200×630.
- Build : `scripts/q.sh zorba-jambes-raw-skills-build node scripts/build-site.mjs sites/zorba-jambes-raw-skills` passe ; `node sites/zorba-jambes-raw-skills/verifier-livraison.mjs` (depuis la racine du dépôt) : OK R19.
- Contrôle réutilisable : `/tmp/claude-0/s/678479361863/scratchpad/zorba-raw2-controle.mjs` (serveur sur 4391 ; scratchpad, peut avoir disparu).

## Fait en phase 3 (construction-3, 02/01/2027)
- QA terminée : `CONTROLE.md` (R1 à R22, relecture R20), `RAPPORT.md`. Corrections : texte ≥ 15 px, phrase de la carte sous la photo, sur-titres mobiles, frise « Aujourd'hui » sans débordement, libellés du plan. Build final et `verifier-livraison.mjs` passent.

## Reste
- Commit non fait (mode figé de test) : ajouter seulement `sites/zorba-jambes-raw-skills` (sans `dist/` interne ni `node_modules`) et `dist/zorba-jambes/raw-skills`, jamais `pnpm-lock.yaml`.
- Facultatif : raccourcir la meta description de l'accueil (173 caractères).

## Décisions et hypothèses
- Skills du harnais copiées dans `~/.claude/skills/` et lues (website-art-direction, section-layout-systems) ; socle D (Refero, web-typography, Emil Kowalski, Modern Web Guidance) non téléchargé par sobriété : seul `npx @google/design.md lint` a été lancé. Export CSS fait à la main dans `src/styles/tokens.css`.
- Horaires : ceux de `donnees.json` (11 h 30 à 14 h, 18 à 22 h, fermé le mardi) ; pas de statut ouvert/fermé calculé (jours fériés inconnus, R14). Aucune note d'avis (null).
- « Table de 6 maximum le soir » et moyens de paiement : seulement dans le dossier, pas dans donnees.json : omis.
- La note des grillades (suppléments) n'est pas rendue car elle répète la famille « Suppléments » (R15). « (selon la carte) » retiré de la description de la feta.
- Photo `07-salade-assiette` écartée (doublon de sujet avec 08 et 09). La façade est affichée à 62 % de largeur pour respecter source / 1,5.
- Frise maison : 1972, 1982 et « Aujourd'hui ».
- Phase 2 : transition de page par `@view-transition` CSS (entre documents) plutôt que le ClientRouter d'Astro : aucun JS de routage, les scripts en ligne de la carte se rejouent normalement. Pas de CTA collant mobile : Le Zorba réserve par téléphone, ce n'est pas un restaurant de commande (R16) ; l'en-tête sticky porte « Réserver » sur carte et maison.
- Socle D Emil Kowalski non téléchargé (sobriété) : principes appliqués de mémoire (sortie ease-out, durées < 0,7 s hors entrée, pas d'animation au clavier répété, `:active` en scale 0,97, propriétés transform/opacity/clip-path seulement).
