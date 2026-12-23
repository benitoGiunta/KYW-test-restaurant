# ETAT · avocats-d12 « Table du premier rendez-vous »

## Phase 1 (structure et contenu) : faite le 23/12/2026
- DESIGN.md, copie du socle, polices IBM Plex Mono/Sans dans public/fonts, portraits recadrés en `badge-*.webp`.
- Données ajoutées à la fin de `src/data/site.ts` : `pieces`, `situations` (6), `piecesMatiere`, `titreAvocat`, `juridictions`.
  Durées « 30 ans » et « 90 années » neutralisées.
- Composants : Table, Doc (SVG vierge + case), Badge, Bande (farde des pages intérieures), Demande.
- `src/motion/farde.ts` : cases synchronisées (sessionStorage), compteur, liste, changement de situation sur place à
  l'accueil, envoi mailto. Préchargeur retiré (Loader.astro supprimé).
- 14 pages : accueil, 6 situations, matières, équipe, honoraires, rendez-vous, contact, mentions, 404.
- Build OK ; contrôle statique : 0 lien ou fichier interne cassé, noindex et mention KYW partout, un h1 par page.
- Non vérifié en navigateur (ni rendu, ni script de la farde, ni 390 px).

## Phase 2 (signature et mouvement) : faite en partie le 23/12/2026 (40 réponses atteintes)
Fait et vérifié par script Playwright ciblé (port 4522, 1440 et 390, reduced motion ; 0 erreur console) :
- `src/motion/table.ts` (desktop ≥ 1024 px, pointeur fin, sans reduced motion, via gsap.matchMedia) : chute des
  documents en stagger dans l'intro (titre peint, documents seuls animés ; filet CSS `d12-filet` si le JS ne part pas),
  oscillation d'un degré des documents posés, glisser Draggable + atterrissage InertiaPlugin (vitesses lues avant
  `untrack`), survol de la farde (`is-cible`, `is-survol`). Un document rangé va DANS la farde : échelle 0,5, le haut
  de la feuille dépasse de 60 px au-dessus du rabat (z 2 sous la farde z 3) ; clic sur la partie qui dépasse = décoche
  (vérifié). Cocher au clic ou au clavier fait le même vol (événement `farde:peinte` émis par farde.ts).
- Changement de situation animé (`crochets.avantChoix` dans farde.ts) : les feuilles partent, les nouvelles tombent.
- Compteur qui avance (yPercent) et pastille du bouton qui rebondit ; jauge verte dans la barre basse 390 px
  (`data-farde-jauge`, part des documents de la page rangés) ; dernier élément de la liste de la farde en fondu.
- Badge de l'accueil (`tel`) : retourné au survol, au focus du bouton « Voir les horaires » et au clic (aria-pressed),
  horaires et mention au dos ; reduced motion = fondu. Numéro hors de la carte, toujours cliquable.
- Transition maison plus courte (rideau 0,5 s / 0,55 s) ; `fermerFarde()` (rabat `.farde__rabat` + feuilles qui
  s'enfoncent) jouée dans le leave quand on clique le bouton de la table.
- Curseur suiveur du moteur masqué (`#cursor { display: none }`) : inutile ici, il gonflait `scrollWidth` à 2100 px
  après un glisser.

## Reste (phase 2 à finir, puis phase 3)
- NON CONFIRMÉ : la fermeture de la farde et le rideau ne se voient pas sur la capture 350 ms / 750 ms après le clic
  sur « Demander un rendez-vous » (navigation SPA OK, liste reprise : 2 pièces). Vérifier que le leave tourne
  (écouter `astro:before-preparation`, regarder `#curtain` pendant 1 s) ; sinon appeler `fermerFarde()` dans le clic
  (preventDefault, puis `navigate()` d'astro:transitions/client) en gardant l'aller immédiat si reduced motion.
- Planche à deux avec l'étalon eliott-markus frame 5 non faite ; passe « retire un accessoire » à faire.
- og.jpg encore celui du socle ; apercu.png absent.

## Phase 3 (QA) : points à regarder
- Table à 1024, 1280, 1440 et 1440x800 : chevauchements documents / farde / colonne du badge (positions absolues).
- 390 px : grille 2 colonnes, barre basse fixe (photo 64 px), nav en défilement horizontal. Le cahier demande la farde
  en bas d'écran : elle est aujourd'hui dans le flux, la barre porte le compte.
- Puis FICHE.md, RAPPORT.md, apercu.png.

## Pièges
- Le dossier n'a aucune liste de pièces : toutes sont illustratives et marquées, garder la mention.
- Sélecteur de situation : liens réels vers /situations/<id>/, interceptés seulement sur la table `surPlace`.

## Phase 3 (QA) : faite le 23/12/2026
Terminée : FICHE.md, RAPPORT.md, apercu.png, og.jpg ; les points « Reste » ci-dessus sont traités (sauf la planche à
deux avec l'étalon). Détails dans RAPPORT.md.

## Révision 1 (jury 1) : faite le 23/12/2026
Corrections F2 1 à 7 faites, F3 8, 9, 11 faites, 10 à moitié, 12 non faite : détail et preuves dans REVISION-1.md.
- Farde : places en pointillés par pièce utile (`[data-emplacement]`, Table.astro + farde.ts), « sur N utiles ».
- Doc.astro : en-têtes imprimés (`entete`), tirage photo daté, case à droite (`.doc input { right: 8px }`).
- Pages situations : `.table-zone--situation` (dossier à gauche, onglet, avocat référent via la prop `referent`).
- Mobile : rangée glissable + farde dans le premier écran. Honoraires recomposés + 4 cartes. Matières : sommaire collant.
- À vérifier au jury 2 : vol des pièces avec les nouveaux slots, reduced motion de la rangée mobile, texte équipe.
