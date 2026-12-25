# Boplaw awwwards : état (fin de phase 2, 24/12/2026)

## Fait
- Phase 1 : concept « le trait du B », 7 pages, formulaire mailto avec mise en garde, favicon, og.png, polices auto-hébergées.
- Phase 2 :
  - pilote `src/motion/trait.ts` : `--trait` par coupe (entrée, défilement, pointeur, repos borné à une respiration de 4 s) ;
  - transition « deux moitiés qui se rejoignent sur le trait » (`motion/setup.ts`, 0,6 s et 0,7 s) ;
  - menu mobile `<dialog>` (`Header.astro`, `motion/menu.ts`) sous 60 rem ;
  - reveals `data-split`/`data-reveal` ; survols sous `(hover: hover)` et sur `:focus-visible` ;
  - ancres sans `anchors` de Lenis (`engine/scroll.ts`) ; alias `--c-*`/`--z-*` attendus par `engine.css` ajoutés à `tokens.css` (rideau et lien d'évitement les utilisaient sans valeur) ;
  - lien d'évitement masqué quelle que soit la gouttière ; `favicon-32.png` et `apple-touch-icon.png`.
- Build OK ; contrôle métier : 0 ALERTE.
- Mesures Playwright (`.logs/boplaw-awwwards-test.log`, script `.logs/boplaw-awwwards-test.mjs`, serveur 6051) :
  - aucun débordement sur 7 pages à 320, 360, 390, 1024 et 1440 ; téléphone visible (bas à 98 px au téléphone, 54 px au bureau) ;
  - menu : Tab bouclé, Échap ferme et rend le focus, lien ferme le menu puis navigue ;
  - ancres accueil → `matieres/#societes` (cible à 16 px du haut), sommaire (focus sur la cible), retour arrière qui garde la position, à 1280 et 390 ;
  - transition 1 326 ms aller-retour ; réduit : 0 texte caché, ni `.motion` ni Lenis ; 0 erreur console.

## Reste (phase 3)
- Shoot, audit et jury : lire `hover.noHoverChange`, `desktop.idleMotion` (la respiration unique peut tomber hors de la fenêtre de mesure : c'est voulu, immobilité au-delà de 7 s), `reduced.*`, contraste, `keyboard.stops`.
- Vérifier l'œil sur la respiration et la pente du trait au pointeur (amplitude 14 points) au bureau.
- Formulaire sans JS et « Zoé & fils » ; RAPPORT.md ; `pnpm index` (dist/index.html non régénéré).
- og.png inchangé (premier écran inchangé).

## Décisions
- Pas de loader ni de GL. Repos : une respiration après 3 s d'inaction, puis immobile jusqu'à l'interaction suivante.
- Les titres `.coupe` ne sont jamais découpés par SplitText (texte en dégradé) : seule `--trait` bouge.
- Au téléphone, la nav passe dans le menu ; le numéro reste en en-tête sur sa propre ligne.
- Le B de la marque se retourne au survol (ses moitiés échangent leur place) : seul détail ajouté hors des trois traitements.
- Barreau Namur-Dinant (annuaire) ; tarifs « coût horaire » selon la phrase du cabinet ; « résultat obtenu » cité parmi les critères, en complément ; « la garde des enfants » (mot du cabinet) ; pas de page par matière ; pas de crédit photo.

## Phase 3 (24/12/2026) : terminée
- QA 7 pages à 1440 et 390, audit 0 FAIL / 3 WARN justifiés, contrôle métier 0 ALERTE, formulaire testé avec et sans JS, survol du grand numéro corrigé, RAPPORT.md écrit (auto-notation 7,4).
- Reste : revue indépendante ; `pnpm index` laissé à la publication (dist/index.html partagé) ; aucun push.
