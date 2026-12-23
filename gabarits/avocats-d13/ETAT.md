# ETAT avocats-d13 « Lamelles des matières »

## Fait (phase 1, 23/12/2026)
- `DESIGN.md` (concept, système, wireframes, généricité, contrat DOM).
- Site statique, 17 pages, build : `scripts/q.sh d13-build node scripts/build-site.mjs gabarits/avocats-d13` → `dist/gabarits/avocats-d13/`.
- Polices Cabinet Grotesk 400/500/800/900 ; portraits détourés `public/photos/detoure-*.webp` (GrabCut) ; pénal sans nom.
- Données ajoutées à `site.ts` : `affiches`, `memos` ; anciennetés chiffrées neutralisées.

## Fait (phase 2, 23/12/2026, opus)
- `src/motion/trivision.ts` : calque de lamelles-prismes à trois faces (base triangulaire, apothème w/(2√3)) ; la face
  avant reçoit une copie de l'état de départ, la face suivante une copie de l'arrivée (face cachée réécrite avant de
  tourner), rotation 120°, 0,7 s, décalage 25 ms de gauche à droite (de droite à gauche en remontant). Calque caché au
  repos : le contenu réel reste lu, cliqué, focalisé.
- `src/motion/panneau.ts` (accueil) : vue collante CSS (`html.motion .panneau__vue`, piste `--n` écrans), 9 affiches
  empilées, `.est-active` ; 24 lamelles en bureau, 8 au téléphone (glisser vertical natif) ; cran déclenché à 12 % d'écran
  dans le sens du geste ; aimant au repos (160 ms) ; file qui ne garde que la dernière affiche visée ; sommaire, Tab
  (focusin) et flèches/PageUp/PageDown sautent en UNE bascule ; ancre `#a-0N` au chargement. L'IntersectionObserver
  de `index.astro` est supprimé.
- Entrée (toutes les pages, `Affiche.astro` prop `entree`, défaut niveau 1 + affiche 01 de l'accueil) : 24 lamelles
  « face vide » de l'aplat en CSS seul, qui basculent à -90° (120 ms + i × 25 ms, 8 lamelles à 55 ms en mobile) ; le
  texte est peint dessous dès le premier rendu (LCP), aucun loader.
- Transition de page (`motion/setup.ts`) : rideau de 24 lamelles noires (8 en mobile) qui se ferment de gauche à
  droite, puis l'entrée de l'affiche de tête de la page suivante.
- Vitrine d'équipe (`motion/vitrine.ts`) : 6 lamelles basculent de l'ancien portrait au nouveau (pointeur fin ;
  le :has CSS reste la base sans JS).
- Pastille (`motion/pastille.ts`) : noire sur chartreuse, chartreuse sur noir (lecture sous la pastille, mise à jour
  à la fin d'une bascule). Voie réservée en bureau : `.panneau .affiche` finit à `--h-sommaire + 6rem`.
- États par rôle (`styles/signature.css`) : bouton = aplat opposé qui entre de gauche à droite par paliers
  (`steps(6)`, lamelles) ; nav = filet tiré de gauche à droite ; sommaire = aplat actif, focus contour opposé.
- `data-reveal` sur les deux blocs Honoraires (situations déjà en `data-reveal`).
- Aucun mouvement au repos (décision : le panneau trivision est immobile entre deux crans, comme le vrai).
- Reduced motion : pas de `.motion` → affiches en aplats à la suite (8100 px), pas d'entrée, pas de lamelles.
- Vérifié (Playwright ciblé, port 4524) : molette, flèche, sommaire 07, Tab 07→09, bascule mi-course visible, vitrine,
  /avocats/ (entrée), transition vers /honoraires/, 390 px (texte 356-692 px, sommaire à 708, scrollWidth 390),
  reduced motion ; 0 erreur console (hors 404 volontaire du test). Planche étalon ario frame-2 faite.

## Reste (phase 3, sonnet)
- Audit et captures complètes (l'agent captures) ; `public/og.jpg` (encore celui du socle), `apercu.png` (après ~3 s :
  l'entrée dure ~1,4 s), `FICHE.md`, `RAPPORT.md`.
- Mesurer LCP mobile (texte sous les lamelles d'entrée) et CLS ; FPS pendant une bascule (48 faces clonées au plus).
- Pastille fixe sur les pages intérieures : vérifier qu'elle ne couvre pas un texte à droite (bureau) ni le pied KYW.
- Portrait Bayet : encoche noire en bas à droite du détourage (visible dans la vitrine) ; van Helleputte 125 x 162 px.

## Pièges
- Les règles de la vue collante visent `.panneau__vue > .affiche` (enfant direct) : les copies dans les lamelles ont
  la classe `affiche` et ne doivent pas hériter de `opacity: 0`.
- Le clic du sommaire fait `stopPropagation` : Lenis (`anchors: true`) viserait sinon la section empilée.
- `scrollToTarget(cible, { duration, immediate, lock, onComplete })` (engine/scroll.ts étendu) ; un filet de
  minuterie libère le saut si Lenis n'appelle pas `onComplete`.
- Captures mobiles Playwright pendant un défilement : bande noire en haut (artefact du calque et de la perspective
  en cours de bascule), l'état final est juste.
- Pas de loader : l'entrée est la bascule des lamelles. Les sections `.affiche` réelles restent le contenu lu.
- Parcours des avocats : les années viennent du dossier client (données, pas en dur dans les `.astro`).

## Fait (phase 3, 23/12/2026)
- QA : 0 FAIL, accueil recapturé (axe, console, LCP ok), voie pastille, portrait Bayet retouché, og.jpg, apercu.png, FICHE.md, RAPPORT.md. Gabarit terminé (non commité).

## Fait (révision de collection, 23/12/2026, opus)
- Voir `REVISION-collection.md` : trois compositions en cycle (gauche, droite, écran partagé) + portraits détourés en
  couche (contour chartreuse sur noir, `public/photos/contour-*.webp`), effacement du texte sortant en mobile, contenu
  pénal et mémos dédoublonnés (75 → 6 phrases répétées), « Me » sur `avocats/`, premier rendez-vous « à préciser par le
  cabinet ». Build OK, non commité. Reste : `apercu.png` à régénérer (clôture).
- Piège : la composition `partage` place `.affiche__visuel` en absolu (grid-area: auto) ; ses règles de centrage sans
  portrait sont réservées au bureau (sinon débordement en haut à 360×640).
