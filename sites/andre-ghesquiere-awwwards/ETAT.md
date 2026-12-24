# État après la phase 3 (construction-3)

## Fait
- Phase 1 : DESIGN.md (concept « Le seuil »), pages `/`, `/matieres/`, `/cabinet/`, `/rendez-vous/`, `/mentions/`, 404, `og.png`.
- Phase 2 :
  - Module pilote `src/motion/seuil.ts` (appelé par `motion/setup.ts`) : linteau en deux boutons `aria-pressed` qui montrent les pierres d'un avocat ; survol et focus d'un nom ou d'une pierre allument nom, montant et pierres par CSS `:has()`.
  - Signature « poser » : la baie se maçonne rang par rang depuis le bas, le linteau en dernier ; demi-pierres des matières posées au défilement.
  - Intro : porte du hero ouverte depuis le milieu (clip-path), titres SplitText en `data-intro`, chapô et actions en reveal ; titres h2 en lignes.
  - Transition « franchir » : deux montants se joignent puis s'écartent (0,8 / 0,9 s) ; `#curtain` avec deux `.curtain__montant`.
  - Ancres et ClientRouter : Lenis sans `anchors`, `jumpTo` à l'arrivée (`engine/index.ts`), retour arrière sans remise à zéro (`engine/astro.ts`), liens `#` de la page courante interceptés en capture (`seuil.ts`).
  - Survols sous `@media (hover: hover)`, mêmes états au `:focus-visible`, `:active`, survol du lien KYW, lien d'évitement masqué hors focus.
  - `favicon-32.png` et `apple-touch-icon.png` (sharp, depuis `favicon.svg`).
- Build OK ; contrôle métier : 0 ALERTE (deontologie 200, aide juridique 200, 0 police tierce, 404 du site présente).
- Test Playwright (`scripts/q.sh andre-ghesquiere-awwwards-test`, port 5436) : intro finie (porte `inset(0%)`, actions opacité 1) ; 8 pierres posées ; survol « Julie André » = ses pierres remplies, montant gauche allumé, pierre de Me Ghesquiere intacte ; appui « Blaise Ghesquiere » = `aria-pressed="true"` ; clic sur une pierre → `/matieres/#patrimonial`, cible à 16 px du haut, rideau caché à l'arrivée ; lien d'évitement premier arrêt, visible au focus, `#main` focalisé ; formulaire actif après aller-retour par le routeur ; mouvement réduit : 0 texte caché sur 6 pages, ni Lenis ni `.motion` ; aucun débordement à 320, 390 et 1024 sur 6 pages ; tap à 390 px sur un nom = état posé ; 0 erreur console.

## Phase 3 (construction-3), faite
- QA sur les captures, pages Cabinet, Mentions et Rendez-vous capturées à 390 et 1440, premier écran 320 à 1366, formulaire testé (JS coupé, « Zoé & fils »).
- Corrigé : soulignement des liens, masque des titres (jambages), phrase des Mentions. Build OK, audit 0 FAIL, contrôle métier 0 ALERTE.
- RAPPORT.md écrit (auto-notation).

## Reste
- Revue indépendante ; `pnpm index` et publication par la session de correction ou de publication.

## Décisions et hypothèses
- Repos immobile et menu mobile sans overlay : décidés et motivés dans DESIGN.md § Mouvement.
- Adresse 343 boîte 4 (BCE, annuaire) et non 317 (site) : à vérifier.
- Médiation : « matière familiale » seulement (annuaire), civile et commerciale à vérifier.
- GSM de Me Ghesquiere : 0475 (site) et non 0495 (BCE). Mandats non datés non publiés.
- Pas de page Honoraires ; paragraphe général et aide juridique (annuaire) sur Rendez-vous.
- Textes de matières : information générale en droit belge, à relire par le réviseur (internement, droit collaboratif en priorité).
- La porte de la photo n'est ni nommée ni située.
