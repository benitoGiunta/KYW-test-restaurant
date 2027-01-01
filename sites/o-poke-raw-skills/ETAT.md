# ETAT · o-poke raw-skills (après la phase 2 de la construction, 01/01/2027)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions, choix de « l'anneau rouge » (le O rouge du logo `05-logo.png` = un bol vu du dessus).
- `DESIGN.md` : frontmatter design.md (lint `npx @google/design.md lint` : 0 erreur, 4 avertissements de jetons orphelins), palette du logo et du bandeau, deux voix (Dela Gothic One + Newsreader 400), composants Anneau / Bol / Baguettes / Tiret, table photo, R1 à R22, « Outils raw-skills » (O1, O6, O7, O8, O12 retenus).
- `PLAN-SECTIONS.md` : sections par page, forme exclusive par page.
- Contenu : `src/data.js` lit `data/restaurants/o-poke/donnees.json` (normalisation fr-BE : horaires « 11 h 30 », téléphone « 0493 99 85 99 », prix avec espace insécable).
- Pages : accueil (scène béton + bandeau + anneau sur le bol central, tailles en anneaux, entrées en affiche sur nori, citation « Incroyable », appel), carte (index collant, vedette, entrées, reste en grille ; 41 prix), esprit (roue des 11 sauces autour de l'anneau), infos (plan anneau, grille horaires, téléphone en très grand une seule fois), 404 de marque.
- En-tête collant avec le logo réel, CTA « Commander » (Takeaway.com, seul canal réel) ; CTA collant en mobile ; pied restaurant + pied KYW.
- R19 : og 1200×630 (4), favicon svg/ico, apple-touch-icon, canonical, JSON-LD Restaurant (horaires générés depuis donnees.json), polices 36,6 Ko préchargées ; `verifier-livraison.mjs` : OK.
- Build : `scripts/q.sh o-poke-raw-skills-build node scripts/build-site.mjs sites/o-poke-raw-skills` passe ; sortie `dist/o-poke/raw-skills/`.

## Fait en phase 2 (mouvement, interactions, mobile)
- `src/styles/mouvement.css` + `src/scripts/mouvement.js` (module Astro, amélioration progressive ; sans JS tout reste visible). Courbes Emil Kowalski (`--ease-out`, `--ease-in-out`), skills emil-design-eng / choreograph / improve-animations / fix-layout-shift téléchargées (@3ee2f06) dans `~/.claude/skills/`.
- Entrée (accueil, une fois) : le nom monte (0,65 s), la photo suit (0,12 s), l'anneau se trace sur le bol central comme un coup de pinceau (masque conique `--tour`, 0,3 s → 1 s), sous-titre et intro apparaissent sur place ; le bouton ne bouge pas.
- Révélation au défilement liée à l'objet : chaque anneau (tailles, vedette, roue, plan, 404…) se trace en entrant (`animation-timeline: view()`, plage `entry 0% entry 90%` pour qu'un anneau du premier écran soit complet) ; repli IntersectionObserver (`.tour-js` / `.vu`) sans scroll-timeline.
- Interaction signature (page sauces) : chaque sauce devient un bouton (`aria-pressed`) ; survol, focus ou tap fait « tomber la sauce dans le bol » (nom + note dans un disque riz au centre de l'anneau, `aria-live`) et une goutte tourne sur l'anneau jusqu'à l'angle de la sauce (0,45 s ease-in-out). Goutte masquée en mobile (roue en grille).
- Transition de page à élément partagé : `@view-transition` + `view-transition-name: titre` (h1), en-tête et CTA mobile fixes ; groupe 550 ms ; l'ancien titre sort en 200 ms avant l'entrée du nouveau (250 → 550 ms) : jamais deux textes superposés.
- Survols mesurés (getComputedStyle) : logo (rotate + scale), nav (background-size + couleur), boutons (transform + fond + couleur, appui `scale .97`), liens de contenu et du pied (épaisseur + décalage + couleur), index carte (couleur + gap), téléphone géant (couleur + translate). `.pied a` ne souligne plus le bouton du pied ; `:where(main)` rend l'index carte sans soulignement parasite.
- États : index carte qui suit la lecture (`aria-current`, bande ramenée), sauce choisie, CTA collant mobile qui s'efface quand un autre bouton Commander est à l'écran (une action par écran).
- Mobile : navigation visible à 390 (elle était masquée sans remplacement) ; héros composé plein écran (nom 76 px, bol 17rem centré, adresse + CTA en bas, bouton à 820 px < 844) ; débordement horizontal de la citation « Incroyable » corrigé (scrollWidth 426 → 390).
- Reduced-motion : aucune animation, aucun masque, pas de view-transition (mesuré).
- Build + `verifier-livraison.mjs` : OK.

## Reste (phase 3)
- Phase 3 : QA navigateur 1440 / 390 / 768 / 1280 (R3 premier écran plein — à mesurer, la scène d'accueil peut laisser un vide au-dessus du bandeau ; R17 héros mobile ; R22 ; position de l'anneau sur le bol central du bandeau), `CONTROLE.md` R1–R22, relecture R20, orthographe.
- Skills du socle D (Refero, web-typography, Modern Web Guidance, Emil) non téléchargées dans cette phase (budget de 40 réponses) : décisions prises d'après le harnais local ; seul DESIGN.md lint a été lancé.
- `pnpm index` non relancé (dist/index.html déjà modifié par d'autres sessions) : à faire en fin de construction.

## Décisions et hypothèses
- Action principale « Commander » (pas de réservation connue) ; aucune composition de bol affirmée (inconnue dans donnees.json).
- Seule photo de plats = bandeau générique Takeaway (qualité 2) : marqué « Photo d'illustration », recadré en 3 bols ronds (360 px → affichés ≤ 240 px) ; stratégie R7 : système typographique fort.
- La mention « Maquette KYW… » vient du paquet `@kyw/footer` (prop note par défaut) : pas de deuxième mention dans `Pied.astro`.
- Sauces : noms + prix sur la carte, notes de goût seulement sur la page esprit (R15).
- Avis : seul « Incroyable » (Héloïse, Takeaway.com) est repris ; l'avis négatif et la note « 276 avis » (non structurée) sont écartés.
