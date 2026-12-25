# ETAT · consultants-gestion-d14 (Place des Célestines)

## Phase 1 (structure et contenu) : FAITE
- Copie du socle `_socle-consultants-gestion`, `motion: M2`, Cabinet Grotesk 400/500/800, palette du cahier.
- 15 pages ; build OK ; `controle-gabarit` : 0 FAIL, 7 WARN `page-pauvre` (fiches sous 300 mots : prévu par le cahier
  pour les fiches peu documentées ; acquisition 264 et levée de fonds 248 visaient 350, matière du dossier épuisée).
  Détail : `controle.json` (dernière retouche d'une phrase de `data/voix.ts` après ce contrôle, non recontrôlée).
- Accueil vérifié à 1440×900 (h1 86 px, panneau 378 px, ligne visible) et 390 (ligne verticale, Namur en aplat).
- Écarts au socle : action d'en-tête = « Demander un entretien » (V1) ; champ facultatif « Bureau le plus proche de
  vous » sur V1, prérempli par `/contact/?bureau=<commune>` ; alt des portraits élidé (`Personne.astro`) ;
  « LinkedIn » au pied.

## Phase 2 (signature, art direction, mouvement) : FAITE
- Détail dans `DESIGN.md`, « Phase 2 (faite) ». Fichiers : `components/LigneBureaux.astro` (plaque de station,
  flèche, fondu, aplat tactile), `motion/ligne.ts` (nouveau), `motion/gsap.ts` (genre `ligne`), `pages/index.astro`
  (`.ouverture`, entrées), `data/bureaux.ts` (`region` = nom du bureau s'il diffère de la commune), `styles/base.css`.
- Preuves (port 5506) : capture-gabarit `--pages accueil` 0 erreur, épinglage détecté 1440 (119 vh) et 1024 (112 vh),
  états 0/25/50/75/100 % lisibles (Namur, Gosselies, Herstal, Louvain-la-Neuve, Watermael-Boitsfort) ; 360-768 sans
  épinglage ; mouvement réduit complet. `controle-gabarit --pages /` : 0 FAIL, 0 WARN. Aucune erreur console.
- Comparaison à l'étalon (bruunhjejle) : sobriété tenue ; le panneau garde un vide entre adresse et commune pour Namur
  et Gosselies (pas de nom de bureau distinct) : vide de plaque assumé.

## Phase 2b (pages intérieures) : FAITE
- `components/Plaque.astro` (nouveau) : la plaque de station de l'accueil à l'échelle d'une tête de page, au-dessus
  d'une courte ligne (flèche sur la station active ; sous 900 px, liste point + nom qui passe à la ligne). Variantes
  `page`, `seule`, `hors`. Tête `.tete--plaque` (texte 7/12, plaque 5/12, h1 borné à 4,5 rem ; `base.css`).
- /expertises : « 8 expertises », ligne des 2 familles (ancres `#famille-N`). /expertises/[id] : plaque de la famille,
  « Station k sur 4 », opérations et cas comptés, ligne des expertises de la famille (station active = la page).
  /etudes-de-cas : « 9 cas publiés », lien vers `#registre`, ligne des expertises avec nombre de cas.
  /cabinet : « Sept bureaux », siège (rue, tél.), ligne des 7 communes (Namur active, liens `/contact/?bureau=`).
  /contact : `Panneaux.astro` réécrit = ligne complète (stations pleines) et sept plaques réduites, « Choisir <commune> »
  qui préremplit le bureau (`?bureau=…#demande`). /proposition : station seule du siège (Namur). /404 : plaque en
  creux « Hors ligne », tronçon interrompu et station détachée.
- Premier bloc (px, 1440 / 390) : accueil 813 / 1419 ; expertises 525 / 689 ; fiche cession 375 / 481 ; études
  363 / 477 ; cabinet 403 / 602 ; contact 434 / 347 ; proposition 371 / 505 ; 404 605 / 757. Tous différents de l'accueil.
- Mots visibles : accueil 194, contact 257, cabinet 1253, expertises 318, études 1522, proposition 211, 404 44 ;
  fiches : cession 411, conseil financier stratégique 288, acquisition 279, montage 272, évaluation 270, reporting 266,
  levée de fonds 263, transmission familiale 221.
- `controle-gabarit` complet (port 5506) : 0 FAIL, 7 WARN `page-pauvre` (les 7 fiches sous 300 ; acquisition et
  levée de fonds visaient 350 au cahier, matière du dossier épuisée, pas de remplissage). `controle.json` à jour.
  Captures 1440/390 de toutes les pages relues : 0 erreur.

## Phase 3 (QA, essai 1, build) : FAITE
- Build OK, captures complètes, `qa/controle-build.json` : 0 FAIL, 7 WARN `page-pauvre`. `apercu.png`, `FICHE.md`,
  `RAPPORT.md` écrits. Correction : noms de la plaque /cabinet sur deux rangs (`Plaque.astro`, `.plaque--dense`).

## Révision 1 (jury p1) : FAITE
- Détail et preuves : `REVISION-1.md`. Contrôle : 0 FAIL, 5 WARN page-pauvre (`qa/controle-revision.json`).
- Fichiers : `index.astro` (h1, bande du chiffre), `LigneBureaux.astro` (repli mobile, panneau fixe), `motion/ligne.ts` (70 vh),
  `contact.astro` + `Panneaux.astro` (formulaire d'abord, liste sur un tracé), `cabinet.astro` + `Portrait.astro` (cadre commun),
  `etudes-de-cas/index.astro` (groupes, détails), `expertises/[id].astro` (plaque, cas liés, sans atouts), `Plaque.astro`, `voix.ts`.

## Révision 2 (jury p2) : FAITE
- Détail et preuves : `REVISION-2.md`. Contrôle : 0 FAIL, 6 WARN (`qa/controle-revision.json`).
- Signature de l'accueil = cinq temps de la méthode suivis sur un cas au choix (`components/LigneParcours.astro`,
  `data/parcours.ts`) ; `LigneBureaux.astro` n'est plus utilisé ; bureaux en liste (`Panneaux.astro compacte`).
- Fichiers : `index.astro`, `cabinet.astro`, `etudes-de-cas/index.astro`, `expertises/[id].astro`, `proposition.astro`,
  `Plaque.astro`, `Ligne.astro`, `Personne.astro`, `Panneaux.astro`, `voix.ts` (`concret`), `base.css` (`.coiffe`).

## Révision finale (revue de collection) : FAITE
- Détail et preuves : `REVISION-collection.md`. Contrôle : 0 FAIL, 6 WARN (`qa/controle-revision.json`).
- Épinglage du seul bloc `[data-reseau]` sous l'en-tête ; h1 resserré, panneau compact (ligne au pli à 1440) ; panneau
  réservé à `html.motion` (cinq temps visibles en mouvement réduit) ; cas suivi sans déroulé générique ; plaque des
  fiches = place de la mission (temps 3 et 4) ; études de cas : année, ligne d'issue, détail replié ; `fait()` dans `metier.ts`.

## Reste
- Hors gabarit : `pitch_galerie` demandé par la critique à reporter dans `directions.json` et la galerie.

## Pièges
- `controle-gabarit` signale « de Omega Group » : ne pas écrire « de ${client} » dans un libellé.
- Sous `html.motion` et ≥ 900 px, les adresses sous les stations sont masquées (le panneau les porte) ; elles
  restent visibles sans JS et en mouvement réduit.
- Serveurs utilisés : port 4714 (phase 1), 5506 (phases 2 et 2b), arrêtés.
- Liens de 14 px dans les plaques : `inline-block`, `min-height: 24px` (sinon WARN `cible-trop-petite`).
- Le socle force `[hidden] { display: none !important }` : un fondu entre vues passe par une classe (`est-masquee`).
- La course d'épinglage dépend de `innerHeight` (120 vh) ; `ScrollTrigger.refresh()` en rAF après création.

## Révision final 2 (jury final) : FAITE (en partie)
- Détail et preuves : `REVISION-final2.md`. Contrôle : 0 FAIL, 7 WARN (page-pauvre 5, image-surdimensionnee 1, phrases-copiees-accueil 1) (`qa/controle-revision.json`).
- Fichiers : `LigneParcours.astro` (ligne au-dessus du panneau, bloc plein écran, dossier du cas qui s'enrichit, frise verticale réduite 900-1279),
  `index.astro` (bande 23 stations, chiffre sous le h1), `Plaque.astro` (ligne horizontale ≥ 1280), `expertises/[id].astro` (« Mise en œuvre »,
  « en 2026 »), `expertises/index.astro`, `etudes-de-cas/index.astro` (résumé structuré, un lien), `cabinet.astro` (lignes compactes < 600,
  summary en lien, plus de « … »), `Panneaux.astro`, `404.astro` ; `directions.json` d14 (signature réalignée).
- Reste : F2 21 (rythme des pages intérieures, logotype), F3 25 (colonne du formulaire, listes), bureaux/familles hors trait (20), WARN image-surdimensionnee à identifier.

## Révision final 3 : FAITE (en partie)
- Détail : `REVISION-final3.md`. Contrôle : 0 FAIL, 5 WARN (`qa/controle-revision.json`).
- Fichiers : `data/parcours.ts` (TEXTES par projet, PIECES par cas, `textesPour`), `LigneParcours.astro` (panneau titre+texte, dossier lisible, F0 1024 réduit, fond du bloc épinglé),
  `expertises/[id].astro` (ligne des cinq temps, cas courts, plaque famille), `etudes-de-cas/index.astro` (issue en tête), `cabinet.astro` (dépliant), `Portrait.astro`/`Personne.astro` (176 px),
  `index.astro` (bande 23 datée, totaux), `404.astro`, `proposition.astro`.
- Reste : F2 18 (libellés sur deux rangs, /cabinet 1440), F3 20 (vide sous « La suite »), contenus null (13, 16) chez le client.
