# ETAT : la-chine-namur-portfolio (construction-3, phase 3 sur 3 : TERMINÉ)

## Fait (phase 1 + phase 2)
- Phase 1 : gabarit ardoise adapté, 7 pages, carte de 104 plats, photos WebP, KywFooter, noindex (voir DESIGN.md).
- Phase 2 :
  - `public/photos/` nettoyé : 9 fichiers restent (37 photos héritées supprimées), dist 1,7 Mo.
  - Motion : code mort retiré de `src/motion/setup.ts` (suggestion du jour, onglets, formulaire). Ajouts : `rubriques()` (scroll-spy de l'index sticky : `aria-current`, trait doré glissant `.rubriques__trait`, défilement horizontal de l'index pour garder la rubrique visible en mobile, mise à jour au clic), titres de rubrique qui s'écrivent (clip-path) avec filet brique qui se trace, `dragon()` (le logo respire lentement, ralenti au survol).
  - Signature : l'ardoise qui se réécrit (lignes, titres, filet brique) + trait doré de l'index qui suit la lecture.
  - Interactions et états : survol de ligne (filet doré, nom décalé, prix doré, seulement `hover: hover`), `:active` sur lignes, barre basse, boutons, liens ; flèches « → » qui avancent ; nombre de plats par rubrique (« 20 plats », donnée réelle) quand elle n'a pas de prix.
  - Mobile : numéro de carte en colonne fixe (plus de numéro au-dessus du nom quand il passe à la ligne) ; index défilant mesuré sans débordement à 375 px sur les 6 pages.
  - Loader joué sur l'accueil seulement (`data-accueil` dans `Loader.astro`, `display: none` CSS sur les autres pages, `finish()` dans `engine/loader.ts`) : il masquait l'en-tête pendant ~2 s sur chaque page directe (clic réel sur « Réserver » interceptée par `#loader`).
  - Reduced motion : pas de classe `motion`, lignes toutes visibles (106/106), trait d'index masqué, `aria-current` + soulignement statique, aperçu photo statique au focus.
  - Contrôles faits (Playwright ciblé, 1440 et 375, 0 erreur console) : clics réels de l'en-tête sur 6 pages OK, aucun débordement horizontal, bas de page avec bande KYW + mention « Maquette KYW… » + barre basse, aperçu photo au survol (canard, hors-d'œuvre), scroll-spy desktop et mobile, clic d'ancre (cible à 128 px du haut, sous l'index).
  - Build OK : `scripts/q.sh build node scripts/build-site.mjs sites/la-chine-namur-portfolio`.

## Reste (phase 3, agent captures puis revue)
- Shoot complet et audit (non faits ici) ; vérifier le contraste `.ex` et `.cat__n` (muted 7:1, probable OK), `.mots` 3 mots en mobile sur `/salle/`.
- Clic d'ancre depuis très loin : Lenis met ~1,4 s, le trait de l'index suit à l'arrivée (normal).
- `gabarits/UTILISATION.md` : ajouter la-chine-namur à la ligne ardoise (hors périmètre). `pnpm index` et RAPPORT.md à faire en fin de passe 3.
- CSS mort hérité (`.onglets*`, `.jour__*`, `.panneau`) dans `base.css` : sans effet, à retirer si le temps le permet.

## Décisions et hypothèses
- Une seule carte (midi = soir), horaires du dossier, histoire 2000 / années 80 « issue du site officiel », aucun avis ni presse inventés, placeholders : aucun, pas de caractères chinois affichés.
- Les liens d'aperçu photo (canard n° 71-76, hors-d'œuvre n° 23) sont illustratifs.
- Le dragon respire (échelle 1 → 1,04, rotation 4°) : repos du site, désactivé en reduced motion.

## Phase 3 (QA) : fait
- QA ciblée 8 pages x 2 largeurs, audit 0 FAIL. Corrigés : alignement en-têtes horaires, h3 -> h2 des rubriques. Build OK, RAPPORT.md écrit. Reste : `pnpm index` et publication par la session mère ; CSS mort optionnel.

## Révision 1 (02:15) : F1-1..3 et F2-1..6 corrigés, voir REVISION-1.md. Reste : captures /salle/ et accueil, axe, passe 2.

## Revue passe 2 (relecteur-site, 01/12) : TERMINÉ
REVUE-2.md écrite : A_CORRIGER, F0 0 · F1 0 · F2 2 · F3 8. Les 9 corrections de REVISION-1 sont vérifiées OK. Reste : F2-7 (pied du site hors landmark, axe `region`, `Footer.astro`) et F2-8 (nav d'en-tête déborde à 320 px, 359 px de scrollWidth). Serveur 4857 arrêté. Planches : `.shots-la-chine-namur-portfolio-revue2/passe2/`.
