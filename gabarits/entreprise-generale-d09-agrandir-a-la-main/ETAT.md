# d09 Agrandir à la main : état

## Fait (phase 1, 22/12/2026)
- DESIGN.md (Concept Card, système, wireframes, test de généricité).
- Socle copié, polices Bungee et Figtree auto-hébergées, photos client, favicon, og.jpg (annexe-05).
- Données : `src/data/site.ts` (export `volumes` : travaux, photos, alts).
- Dessin : `src/lib/axo.ts` (axonométrie militaire 45°, sans trait) + `components/Dessin.astro`.
- Pages : accueil (plateau, 4 sections volumes aux compositions distinctes, chantier, méthode, devis), agrandissements,
  realisations, entreprise, devis, 404 (maison sans porte). noindex et mention KYW sur 6/6 pages.

## Fait (phase 2, 22/12/2026)
- Signature (`components/Plateau.astro`) : Draggable + InertiaPlugin sur `[data-poignee]` (≥ 768 px, pointeur fin,
  mouvement permis). À la prise : soulèvement de 6 px et ombre, le bloc grandit à l'échelle du plateau, les autres
  zones s'effacent, la zone cible se teinte (plus fort au survol). Hit-test : point du pointeur dans le polygone de la
  zone (`isPointInFill` via `getScreenCTM`) ou recouvrement 45 %. Réussi : le volume s'emboîte depuis la position du
  bloc (`back.out(1.6)`, 0,45 s), le bloc de réserve devient fantôme gris, la fiche passe du dessin à la photo
  (calque `[data-calque]` en fondu 0,6 s, photo 1,04 → 1). Raté : retour par inertie à la réserve.
  Boutons Poser/Retirer et clic sur une zone au sol gardés (clavier, toucher, 390 px) ; clic sur un volume posé
  affiche sa fiche. Annonces aria-live avec le nom du volume.
- Première image : décision, l'annexe est posée par défaut (`volumeInitial` dans `site.ts`, rendu serveur : classe
  `is-pose`, bouton « Retirer annexe », fiche annexe visible) ; à l'entrée elle s'emboîte d'en haut après le loader.
- Entrées : volumes de la réserve qui glissent depuis la droite (stagger), titres de section en SplitText lignes
  (`data-split="lines"` sur les h2 de l'accueil et d'agrandissements ; le h1 reste nu, LCP). Oscillation de 2 px au
  repos sur les blocs de réserve, en pause hors écran.
- Loader (`motion/setup.ts`) : fond clair, quatre blocs qui tombent et s'emboîtent, nom en Bungee, compteur masqué
  en mobile ; sortie raccourcie (fin mesurée à 2,4 s en local). Transition de page : quatre bandes aux couleurs des
  volumes montent en escalier puis repartent.
- États : focus 3 px encre (boutons, liens), survol bloc = ombre 4 px, survol zone teintée, survol photo de fiche
  éclaircie, curseur grab/grabbing.
- Reduced motion : pas de glisser, ni rebond ni fondu (volume posé, fiche affichée), transitions de fondu courtes.
- Corrigés au passage : zones au sol rendues noires (attribut `fill="currentColor"` manquant), débordement
  horizontal de la section garage (colonnes `minmax(0, …)`), réserve trop étroite entre 768 et 1100 px, retrait de
  la liste `ul`, lien d'évitement visible (correctif d01 appliqué dans `engine.css`).
- Contrôlé (capture ciblée, port 4516, script scratchpad `d09p2/cap.mjs`) : aucun débordement à 1440, 1280, 1024,
  820, 390 ; glisser réussi (transform final identité, fiche garage) et raté (retour à 0,0) ; 390 tactile : pose au
  toucher ; reduced : pose par bouton ; 0 erreur console. Comparé à l'étalon palaraiffeisen (planche à deux) :
  composition et soin tiennent ; accessoire retiré : l'aide de la réserve réduite à « Ou glissez un bloc contre la
  maison. » (masquée quand le glisser est indisponible). Build OK.

## Reste (phase 3)
- Captures complètes, audit, axe, LCP mobile, clavier (vérifier l'ordre réserve → fiche), apercu.png, FICHE.md,
  RAPPORT.md.
- À regarder : à 820 px les boutons de réserve passent sur deux lignes (acceptable) ; à 1024 et 820 la réserve est
  sous le pli quand le dessin est haut ; transition de page non vérifiée en clic réel jusqu'au bout (capture à
  450 ms et 1,9 s seulement).

## Pièges et placeholders
- Carport : aucune photo publiée (dit à l'écran, pas de calque). Titres des réalisations illustratifs (marqués).
  Méthode 1, 3, 5 et TVA 6 % : « exemple ». Aucun prix, délai ni assurance.
- Sans JS : volumes tous posés, fiches masquées, les sections portent le contenu.
- `dist/` non commité (rôle clôture). `pnpm-lock.yaml` modifié par l'installation du paquet.

## Phase 3 (QA) faite
- Audit 0 FAIL, axe 0 violation, build OK ; FICHE.md, RAPPORT.md, apercu.png écrits. Reste : rôle clôture (commit).

## Révision 1 faite (22/12/2026, REVISION-1.md)
- F1 1-3 faits (puces, plateau au-delà du hero, photos srcset + logos recadrés), F2 4-8 faits, F2 9 en partie (sol, carport ;
  maison à 43 % de la largeur au lieu de 50 %), F3 10, 11 (nav, téléphone), 13 faits ; F3 11 (« Retirer annexe ») et 12 non faits.
- Build OK. Reste : jury 2 (captures complètes, LCP mobile /realisations/ à remesurer, glisser du plateau à revérifier
  après l'ajout du terrain dans le SVG du plateau).

## Révision 2 faite (22/12/2026, REVISION-2.md)
- F2 1-7 faits (liste terrasse, bandeau net terrasse-01 + `sizes`, planches selon le nombre de photos, maquettes à quatre
  volumes sur devis et entreprise et 40svh en mobile, loader à l'accueil seulement, équipe en lignes, devis en 3 étapes),
  F3 9 fait (durées `exemple`, réceptions). F3 8, 10, 11 non faits. Build OK.
- Reste : jury 3. À revoir : chevauchement carport quand les quatre volumes sont posés (visible aussi sur devis et entreprise).
