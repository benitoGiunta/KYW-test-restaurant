# État : lydie-potelle awwwards, phase 3 sur 3 terminée

## Fait (phase 1)
- Concept « Le trait » (DESIGN.md), tokens, polices Jost et Source Sans 3.
- Pages : accueil, matières (4 sections ancrées), cabinet, rendez-vous (formulaire mailto avec mise en garde), mentions, 404. Favicon, og.jpg, JSON-LD, pied KYW à 17 px.

## Fait (phase 2)
- Module pilote `src/motion/trait.ts` : traits du monogramme tracés (`--t1`, `--t2`), panse ouverte par clip-path depuis un trait, fil de lecture fixe au bord droit (`--lire`), pointeur sur le portrait (`--mx`, `--my`), repos borné (un seul retracé après 6 s, réarmé par l'interaction).
- Transition de page « trait qui s'élargit » (`src/motion/setup.ts`), pas de loader.
- Ancres : `src/motion/ancres.ts` (liens `#` de la page courante par Lenis, focus sur la cible) ; `jumpTo` en nombre avec `scroll-padding-top` ; `anchors: false` ; retour arrière sans remise à zéro (déjà dans `astro.ts`).
- Révélations en opacité seule (reveal.ts, engine.css), révélées sur `focusin` ; minuterie de secours dans Base.astro ; masque SplitText élargi (0,16 em).
- Survols sous `(hover: hover)`, mêmes états au focus, `:active` ; sigle de la marque, liens du pied KYW ; `::selection` en accent ; favicon PNG 32 et apple-touch-icon 180.
- Traits d'un `.wrap.trait` (Matières, 404) ramenés dans la gouttière (ils touchaient le bord de l'écran à 1440).
- Espaces insécables avant « : ; » « » dans site.ts et les pages (« Langue : » coupé à 390).
- Build OK, contrôle métier : 0 ALERTE (§9 : intitulés de diplômes « finalité spécialisée » et « experts » médicaux, légitimes).
- Mesures Playwright 1440, 390, 390 réduit : voir DESIGN.md (fin).

## Fait (phase 3)
- QA : adresse dans l’en-tête (toutes pages), retirée du hero ; marge de la bande d’appel ; og.jpg refait.
- Contrôle métier 0 ALERTE, audit 0 FAIL, Tab/Maj+Tab 0 écart, formulaire sans JS inerte. Détail : RAPPORT.md.

## Reste
- Score jury non fait ; relecture indépendante à venir ; hypothèses de RAPPORT.md à valider par le cabinet.

## Décisions
- En-tête collant seulement dès 62rem, avec `scroll-padding-top` ; aucun `scroll-margin-top`.
- Pas de menu mobile : trois liens toujours visibles (DESIGN.md point 19).
- Accueil : h1, chapô et boutons peints d'emblée (LCP, personne pressée) ; seuls traits et portrait s'animent.
- Statut vis-à-vis de Derenne & Associés non repris ; stage non raconté. « Au barreau de Namur depuis 2020 » : fait daté (page équipe de Derenne & Associés).
- « Matières préférentielles », « expertise », « spécialisé » non repris. Le texte « Responsabilité » réécrit la phrase source sans « avocate en détermination des responsabilités ».
- Secret professionnel : seule la première phrase de la FAQ. Valeurs « Dévouement » et « Confiance » non reprises.
- Aucun crédit photo (auteur inconnu). Aucune page Honoraires (rien de publié).
- Paragraphe vie privée rédigé à partir du fonctionnement du site : le cabinet n'a publié aucune politique (à valider par lui).
