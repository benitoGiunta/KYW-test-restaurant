# ETAT — le-darville · portfolio · phase 3 sur 3 (QA) : TERMINE

## Fait (phase 1)
- Gabarit velours adapté (matrice dans DESIGN.md), contenu complet, 7 pages, photos, favicon, og.jpg, build OK.

## Fait (phase 2)
- Signature : filet orange sous l'en-tete qui suit l'avancement de la lecture (`--progres`, ScrollTrigger, `signature()` dans `src/motion/setup.ts`) ; le monogramme se remplit d'orange une fois le hero passe (`.header.is-rempli`). Une horloge, aucun nouveau composant. Reduced motion : filet masque, monogramme sans transition.
- Monogramme « D » au lieu de « LD » (articles Le/La/Les ignores) en en-tete et pied de page ; `aria-label` du logo = « Le D'Arville, accueil ».
- Lien du hero « Decouvrir la maison » : ancre `#services` inexistante corrigee en `#prix`.
- Onglets Villa Barabas : photos en z-index -2, voile lateral (90deg) + degrade haut, `brightness(1.15)` sur les photos (lecon le-54, defaut velours) : texte lisible sur la photo claire de la salle.
- Etats et finitions : `:active` des boutons, onglets (focus decale), survol des lignes de carte, `scroll-padding-top` pour les ancres, `overscroll-behavior-x` de la galerie, voile de galerie leve aussi au focus, `.footer`/`.kyw-footer` en `position: relative; z-index: var(--z-content)`.
- Verifie par Playwright cible (pas de shoot complet) : 6 pages x 3 modes (1440, mobile 390, reduced motion) sans debordement horizontal (scrollWidth = clientWidth), 0 erreur console ; clics reels sur les 4 liens de nav (URL change, elementFromPoint = le lien) ; bas de page en 1440 et 390 (mention Maquette KYW + pied KYW visibles) ; menu mobile ouvre/ferme (Echap) ; onglets fleche droite ; reduced motion (pas de classe `motion`, rideaux masques, compteurs a leur valeur finale, barre d'onglet pleine).
- Nom du hero « D'ARVILLE » tient en 390 (pas de debordement mesure).
- `pnpm build:site` passe (7 pages), noindex et mention Maquette KYW presents.

## Reste (phase 3 + agent captures)
- Shoot complet, audit axe/contraste (orange sur boutons), planches mobile/reduced : agent « captures ».
- RAPPORT.md (placeholders, resultat audit) a ecrire en phase 3.
- A confirmer visuellement : portraits de La maison (recadrage), filigrane « 20 » de La maison en mobile, galerie N&B en 390 (item 70vw), contraste du degrade des onglets sur les offres 2 et 3.
- Defaut gabarit velours (onglets z-index, `#services` mort, monogramme sur initiales) a reporter dans `gabarits/velours/` a la prochaine passe autorisee (gabarits/ intouche ici).

## Hypotheses
- Horaires de services illustratifs (inchanges). Aucune donnee nouvelle ajoutee en phase 2.

## Phase 3 (QA)
- aria-label du logo retire (axe 0 violation), meta description 148 car., build OK. RAPPORT.md ecrit. Points ouverts : voir RAPPORT.md.
