# ETAT avocats-d15 « Nom en mémos »

## Phase 1 (structure et contenu) : faite. Build OK (18 pages), non commité.

Build : `scripts/q.sh d15-build node scripts/build-site.mjs gabarits/avocats-d15` → `dist/gabarits/avocats-d15/`.

### Fait
- `DESIGN.md`, polices locales (Clash Grotesk, Plus Jakarta Sans), portraits recadrés en WebP, favicon, og.jpg.
- Données : `src/data/site.ts` (socle) et `src/data/memos.ts` (111 titres, dont 43 avec réponse).
- Pavage : `src/lib/paves.ts` (partagé build et navigateur), `src/lib/glyphes.ts`, `src/scripts/noms.ts` (mesure après police, recalcul au redimensionnement, déplacement des mêmes nœuds entre lettres et réserve `[data-reserve]`), composants `Lettre`, `Memo`, `Entete`, `Visage`.
- Pages : accueil (nom + mosaïque), questions (filtre, ancre `#q-<id>` qui ouvre la réponse), matières (index + 9), avocats, honoraires, rendez-vous, contact, mentions, 404.
- Au build, sur l'accueil : 39 pavés à titre (estimation 1440 × 900). Contrôle HTML : aucun mémo en double par page, KYW et noindex partout, aucun tiret cadratin.
- Préchargeur du socle retiré (la page est peinte au premier rendu).

## Phase 2 (signature, art direction, mouvement) : faite. Build OK (18 pages), non commitée.

### Fait
- `src/styles/base.css` importe de nouveau `engine.css` (oublié en phase 1 : lien d'évitement visible en haut de page, qui poussait le R hors du premier écran ; rideau, Lenis et curseur sans styles). Nom entier au premier écran à 1440 × 900 vérifié.
- Pose (`scripts/noms.ts`, `poser`) : pavés lettre par lettre, rangée par rangée (0,12 s par lettre, 0,03 s par module, power3.out 0,5 s), sur l'accueil, les pages intérieures (initiale) et les pavés pleins mobiles. Avant composition, lettres à opacité 0 sous `html.motion` seulement (l'accroche, LCP, reste peinte).
- Détachement (accueil, ≥ 900 px, mouvement autorisé) : ScrollTrigger sur 100vh, Flip `scale: true` des 39 pavés-titres vers leur place dans la mosaïque, power3.inOut, paquets de matière (0,06 s par matière, ordre de la mosaïque). En vol : bloc encre sans texte (`.tuile.vol`), texte et couleur de tuile à l'atterrissage de chaque pavé. Pavés pleins et accroche s'effacent vers le haut. Retour en haut : les nœuds reprennent leur place dans le nom (`revenir`). Redimensionnement : `desarmer` puis recomposition. Vérifié : 39 pavés → 132 tuiles → 39 pavés, 0 erreur console.
- Mobile (< 900 px, accueil) : les pavés pleins du nom se défont au défilement (vitesses inégales, légère rotation, fondu, passent sous la mosaïque), 60 % de hauteur de fenêtre. Texte de l'accroche au-dessus (`z-index: 1`).
- Pavés tabulables dans le nom (tabindex -1 retiré de `Memo.astro`, `Lettre.astro`, `noms.ts`) : focus et survol citron, actif encre/citron. Tuiles : focus = survol, actif encre ; titre de matière souligné au survol.
- Tuiles des mosaïques sous la ligne de flottaison : entrée en stagger par lot (`motion/setup.ts`, ScrollTrigger.batch, 0,7 s, 0,05 s).
- Transition de page : rideau encre du moteur (désormais stylé). Mouvement au repos : aucun, par décision (écrite dans `motion/setup.ts`).
- Reduced motion : ni pose, ni détachement, ni chute, ni stagger ; rideau en fondu 0,2 s (moteur). Vérifié à 1440 : 39 pavés restent dans le nom au défilement.
- Données : doublon du site client retiré de `memos.ts` (`…accident-de-la-circulation-2`, même titre que l'entrée précédente) : 110 titres.
- Planche étalon (dnco) : même parti (le nom commande la page) ; nom plus étroit que dnco car limité par la hauteur (module = (100svh − en-tête) / 10,6), assumé.

### Reste (phase 3, QA)
- Shoot complet et audit (axe, LCP mobile, CLS, clavier) : non faits ici. À regarder : ordre de tabulation (39 pavés avant l'accroche et la mosaïque), contraste du texte doux, LCP de l'accueil (lettres masquées jusqu'à la composition, quelques centaines de ms).
- Pendant le vol, la mosaïque a des trous aux places d'arrivée (voulu) ; les tuiles du stagger dont la position a changé après `partir` peuvent entrer un peu tôt (pas de `ScrollTrigger.refresh` au départ, choix de coût).
- Nav mobile : défile horizontalement (dernier lien coupé à 390 px), inchangé.

### Pièges
- `noms.ts` replace les nœuds par `data-o` (rang dans la mosaïque) : tout enfant d'une mosaïque `[data-reserve]` doit en porter un.
- Un pavé-question mène à `/questions/#q-<id>` (clic intercepté) ; il ne s'ouvre pas dans la lettre.
- Pages de matière à moins de 8 liens : les situations de la matière complètent l'initiale (pavés vers le rendez-vous) ; il reste des modules pleins (entreprises : initiale surtout pleine au build).
- Accueil sous 900 px : `.nom__plein` (pavés sans texte) ; sans JS, `.nom__paves` défile horizontalement.
- Le détachement et la chute sont créés après le chargement des polices, hors `gsap.context` : `desarmer()` les tue (nettoyage de `onPage`) ; tout nouvel effet asynchrone doit faire de même.
- `Flip.from` avec `scale: true` (pas `absolute`) : la mosaïque garde sa grille pendant le vol ; `absolute` la ferait se replier.
- Une dizaine de titres sont dans les pages intérieures uniquement en pavé (déplacés de la mosaïque, jamais dupliqués).

### Données d'exemple ou manquantes
- Étapes et documents du rendez-vous : illustratifs, marqués « exemple ». Coût du premier rendez-vous, forfaits chiffrés, provision, aide juridique, RC professionnelle : absents, non affichés. Portraits de Me Colot et Me Pierard : initiale.
- Droits des portraits à confirmer.

## Phase 3 (QA) : faite, non commitée.
- Corrections appliquées et build OK ; FICHE.md, RAPPORT.md (restes connus), apercu.png écrits.

## Révision 1 (JURY-1) : faite, non commitée. Build OK (18 pages).
- 2 F1 et 6 F2 faites, F3 : 1 faite, 2 partielles (détail et preuves : REVISION-1.md).
- Hero : HEG bord à bord (module en `cqw`, `.nom` en `container-type: inline-size`), ER justifié à gauche, accroche sous le nom, texte des pavés `--c-pave-texte`.
- Piège corrigé : un nœud passé de la mosaïque à une lettre gardait l'état d'attente du stagger (`y: 28`, opacité 0) ; `noms.ts` le nettoie (`killTweensOf` + `clearProps`). Tout nouvel effet qui prépare les tuiles doit être nettoyé au montage en pavé.
- Données : 107 titres (3 doublons « -2 » retirés), 37 réponses (6 réponses creuses renvoyées au mémo), U+202F avant ? ! : ; dans les chaînes.
- Mobile : en-tête sur une ligne avec bouton « Menu » (script dans Header.astro, délégation sur le document).

## Révision 2 (JURY-2) : faite, non commitée. Build OK (18 pages).
- 1 F1, 3 F2, 4 F3 faites (détail et preuves : REVISION-2.md).
- Nom incomplet 1 chargement sur 3 : le batch des tuiles (`motion/setup.ts`) tuait la pose des nœuds montés dans les lettres (visibility: hidden restait). Marqueur `data-pose` posé par `noms.ts`, exclu du batch, et filet en fin de pose. Sonde : 3/10 → 0/12.
- Mobile accueil : 5 questions (une par lettre) montées sous le nom dans `[data-cles]` (nœuds déplacés, rendus par `vider`).
- Initiales intérieures en 14 px `#C4C4BE` ; « Dans le détail » sans redite du chapeau ; filtres sur deux lignes en bureau.

### Pièges (ajouts)
- Tout nœud monté hors de la mosaïque (lettre, `[data-cles]`) doit porter `data-pose` : sinon l'entrée en stagger le reprend.
- Les pavés `.pave--cle` sont des `details` ; la lettre est dans `summary[data-l]`, effacée par `rendre`.

## Révision collection (REVUE-COLLECTION § 7) : faite, non commitée. Build OK (18 pages).
- HEGER sur une rangée dès 1200 px (`.nom__ligne` en `display: contents`), cases hors lettre en tuile `#DCDCD6`
  (`span.creux`, prop `creux` de `Lettre.astro`, effacées au détachement). Texte des pavés resserré 1200-1365 px.
  `apercu.png` refait (1440 × 900). Détail et mesures : REVISION-collection.md.
- Piège : `.nom__paves` en ligne doit avoir une largeur explicite (`100cqw − 2 gouttières`), sinon l'accroche le
  porte à toute la largeur et le nom colle au bord gauche.
