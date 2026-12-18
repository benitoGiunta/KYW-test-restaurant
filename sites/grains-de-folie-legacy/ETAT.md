# ETAT · grains-de-folie-legacy · construction-3 (phase 3 sur 3), 2026-12-18

## Fait
- Audit (`AUDIT.md`), approche, deal 3/3 (Broadside), draw `ded605` (forme remplacée, voir DESIGN.md), scaffold, stamp et critique en tête de `page.css`, `comp.md`, `DESIGN.md` (Picks, Approche, Thème, Composants, Sur-utilisation).
- Contenu : `src/data/site.ts` (faits de dossier.md et donnees.json seulement).
- Huit pages statiques : `/`, `/a-propos/`, `/formules/`, `/salles/`, `/concepts/`, `/contact/`, `/devis/`, `404`. Nav, clôture et KywFooter sur chaque page ; `noindex` partout.
- Build OK (`scripts/q.sh legacy-build pnpm build:site sites/grains-de-folie-legacy`) → `dist/grains-de-folie/legacy/`.

## Phase 2 faite (construction-2, 2026-12-18)
- Nav : bandeau sticky qui se rétracte (JS, jamais sous mouvement réduit), menu `<nav popover>` sous 60rem (feuille encre, Échap, Fermer), bouton « Demander un devis » (verbe), lien courant en contour.
- Hero : affiche en une rangée (GRAINS / DE FOLIE, plafond `--fit-cap` 44 vh) puis texte et plaque 4 / 3 ; bouton visible à 1280 x 800. Signature : « de Folie » se tire en 720 ms au chargement (clip-path, une fois). Compte « 11 » en taille libre à gauche, texte à droite.
- Un reveal par page (opacité + 10 px) sur index, formules, salles, concepts ; visible sans script ; sous `prefers-reduced-motion: no-preference` seulement.
- Devis : validation au blur puis à l'input, aide `min-height: 1lh`, erreurs en pastille papier, focus sur le premier champ invalide, message « Rien n'a été envoyé : ce formulaire n'est pas encore relié » + téléphone ; date `min` posée en JS ; pas de CTA de clôture sur /devis/.
- Responsive : `/salles/` débordait de 97 px à 375 (grid-column inline) : corrigé ; `scrollWidth` = 375 sur 7 pages. Hover sous `(hover: hover)`, cibles 44 px sous `(pointer: coarse)`.
- Contrôles : sloplint hero 0 FAIL / 0 REFLEX ; build OK ; `pnpm index` fait. Hero review : `self` (pas d'outil Agent).

## Reste (phase 3)
- Shoot complet par l'agent « captures » : desktop, 375, reduced motion. Le reveal masque les blocs sous le pli tant qu'on n'a pas défilé (shoot.mjs défile à la molette : OK ; un fullPage sans scroll les montrera vides).
- Un capture lint à 1440 x 900 montre l'affiche à ~130 px (artefact du lint : un chargement frais à 1440 et 1280 donne 396 et 351 px) ; à vérifier sur la planche de l'agent captures.
- Les polices viennent de Google Fonts : `.fit` se recale à `fonts.load` ; vérifier un CLS faible (rangée posée par JS : avant script, les deux lignes sont empilées).
- Photos : 7 sur 33 utilisées ; galerie non faite (hors périmètre phase 2). Portraits d'équipe toujours écartés.
- Sweep gates § 5, revue, RAPPORT.md, entrée finale de `$LOG`, commit de `dist/`.
- Pièges : `.hallmark/shots/localhost-4321-*` sont des captures de lint ; ne pas les commiter. Serveur de dev arrêté (PID 13422).

## Décisions et hypothèses
- Traiteur sans carte ni horaires : pas de Carte ni de Schedule ; l'Index des cinq formules en tient lieu, prix « sur devis » en placeholder. Horaires non affichés (aucune donnée).
- Adresse principale : siège BCE Namur ; adresse du site actuel (Ciney) et second téléphone (+32 497 02 13 46) listés à confirmer. Téléphone principal : celui du site (+32 490 11 25 52).
- Aucune année d'ancienneté affichée (2022, 2023, « 20 ans », « 30 ans » se contredisent).
- Références clients : noms en texte, étiquetés « cités sur le site actuel » (pas de mur de logos) ; à vérifier.
- Blog et Job (menu d'origine) : `dropped`, sans contenu dans le dossier ; à signaler au rapport.
- Formulaire de devis : `data-endpoint=""`, n'envoie rien, lien vers le devis du site actuel.
- Polices : lien Google Fonts (Build hint de Broadside), pas d'auto-hébergement en phase 1.
- Photos : les photos du client gagnent ; `webp` repris de la variante portfolio (`public/photos/`), duotone encre par CSS (base.css du thème).
- Comp : `capture.mjs` n'a rendu qu'un écran ; choix c1 par raisonnement.
- sloplint sur `dist/` statique signale FAIL 26a/34 (CSS externe non lu) : faux positifs prouvés par grep dans `_astro/*.css`. Waive 8 et 23 écrits au stamp.
- `sites/_test-legacy/` (référencé par commun.md pour `astro.config.mjs`) n'existe pas : config copiée de `sites/bayti-legacy/`.

## Phase 3 faite (QA, 2026-12-18)
- Corrigé : CLS accueil (0,297 → 0,095), faux lien 404 du devis, sloplint 6a / 26a / 44d (0 FAIL sur l'accueil). Détail : RAPPORT.md.
- Reste : REFLEX 59, 77, 78, 44a/44c sur pages intérieures ; revue finish, gates jugées, checklist DESIGN.md (72), entrée `$LOG` non faites ; sloplint complet à relancer après le réglage 32svh ; 404 contraste footer à revérifier. Serveurs arrêtés.
