# ETAT · napoli-jambes · raw-skills · phase 2 sur 3 faite (30/12/2026)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (nœud papillon tricolore, lettrage « Napoli », carré blanc Takeaway), critères écrits, choix : **le nœud papillon tricolore du logo** (`photos/05-logo.png`).
- `DESIGN.md` : front matter design.md (lint : 0 erreur, 2 avertissements « wing-green / wing-red non référencés par un composant », assumés : ornement seul) ; export `css-vars` → `src/styles/design-tokens.css`. Implementation principles, palette du logo (R9), deux voix (Bodoni Moda + Figtree, 45 Ko), composants Noeud / Ailes / Pli / Bord-aile / Logo (R1), table photo, R1–R22 en Do's and Don'ts, « Outils raw-skills » (O2, O5, O7, O8, O12 retenus ; autres écartés avec raison).
- `PLAN-SECTIONS.md` : sections par page, forme exclusive par page, R11/R13/R15/R16 logés.
- Site : `src/data.ts` (tout depuis donnees.json : pizzas 30/50 fusionnées par nom, « di polo » = « di pollo », œ, ponctuation, prix fr-BE), `Base.astro` (noindex, og complet, canonical, JSON-LD Restaurant, favicon, polices préchargées, logo réel en en-tête, pied restaurant + `@kyw/footer`, CTA collant mobile), pages accueil / carte / maison / infos / 404.
- Build OK (`scripts/q.sh napoli-jambes-raw-skills-build …`), `verifier-livraison.mjs` : R19 complet. Contrôles par script sur dist : 144 prix sur 144 (R12), 0 glyphe d'icône Unicode (R21), 0 « à confirmer / source », mention KYW une fois par page, un h1 par page.

## Fait en phase 2
- R10 mouvement (Emil Kowalski : emil-design-eng, choreograph ; courbes `--ease-out` / `--ease-in-out` dans site.css) :
  - entrée « le nœud se noue » (clip-path des ailes, centre qui se serre, photo qui se pose, surtitre / h1 / chapeau / actions en décalage non uniforme, 1,4 s) ;
  - révélation au défilement : ailes de prix qui s'écartent du nœud, plis qui se déplient, barres horaires qui se tendent (`src/scripts/mouvement.ts`, IntersectionObserver une fois, `html.motion` posé en tête seulement hors reduced motion) ;
  - signature : bascule 30 / 50 cm dans l'index collant de la carte (boutons `aria-pressed`, cachés sans JS ; le nœud penche du côté choisi, prix choisis en rouge et agrandis, les autres à 0,62 d'opacité, contraste 4,9:1) ;
  - transition de page entre documents : `@view-transition { navigation: auto }`, h1 partagé `titre-page` (groupe 560 ms, ancien titre éteint en 200 ms, nouveau à 240 ms), en-tête et CTA mobile fixes ;
  - survols : 88 liens testés à 1440 sur les 5 pages, tous ≥ 2 propriétés (pied KYW exclu, intact). letter-spacing retiré des survols (décalage de mise en page).
- R16 : en-tête opaque ; CTA d'en-tête en trait sur l'accueil tant que le CTA plein du héros est à l'écran (`scene-passee`) ; en mobile le CTA d'en-tête disparaît au profit du CTA collant du bas (une action par écran), la nav tient sur la ligne du logo (en-tête 67 px, `--entete-h`).
- R17 / R3 : 390×844 sur les 5 pages : logo, h1 (bas à 563 px sur l'accueil) et CTA collant (787–835) dans le premier écran. 1440×900 : nœud plafonné à `(100svh - 4.5rem) × 1.15` de large, h1 de l'accueil entier dans l'écran (bas à 823 px).
- R11 : carte mobile 5 870 px (< 6 000) : spéciales repliées par défaut (s'ouvrent par l'index, `#speciales` ou hashchange), taille et prix sur une ligne en mobile.
- R22 : scrollWidth = largeur à 390 / 768 / 1280 / 390→800→390 sur les 5 pages. R19 : `verifier-livraison.mjs` OK. R21 : 0 glyphe. Reduced motion : pas de `motion`, aucune animation, prix opaques.

## Reste (phase 3)
- CONTROLE.md (tableau R1–R22 avec preuves) et relecture visuelle R20 composant par composant sur les captures de l'agent « captures ».
- Capture image par image de la transition de page dans un vrai Chromium avec rendu (headless : seule l'image intermédiaire quasi vide a été vue, pas de superposition).
- Index mobile de la carte : la bascule prend ~60 % de la barre, une seule famille visible avant le fondu (indice de défilement présent) ; à juger sur capture.
- R5 : naturalWidth / largeur affichée du héros non mesuré.
- `pnpm index` non lancé (fichier commun du dépôt, laissé à la session mère).
- Pièges : les révélations cachent les prix hors écran tant qu'on n'a pas défilé (capture pleine page sans molette = prix absents, pas un défaut) ; `.ailes__prix` a ses transitions redéfinies sous `html.motion` (retard `--retard` retiré après 1 s).

## Décisions et hypothèses
- Socle D (Refero, web-typography, Modern Web Guidance, Emil Kowalski) non téléchargé en phase 1 (sobriété) ; seul design.md (lint + export) a été utilisé. Skills du harnais copiées dans `~/.claude/skills/` et lues en SKILL.md.
- Seule photo : l'image générique Takeaway, en héros de l'accueil seulement, légendée « Photo d'illustration » ; stratégie R7 = système typographique fort.
- Téléphone : 081 30 45 51 (champ `telephone` de donnees.json), en très grand une seule fois (infos).
- Horaires : champ `horaires` (site client) ; aucun statut ouvert/fermé (R14).
- Avis : note 4,5 / 952 (Takeaway) sur l'accueil seulement ; une seule citation (extrait du 16/11/2026, coupé avant « A recommander++++ ») en grande citation sur la maison ; les autres extraits ont des fautes et ne sont pas cités.
- Mention « Hallal » et numéros secondaires non repris (incertains).
- Boissons : descriptions publicitaires de la plateforme non reprises ; noms laissés tels quels.
