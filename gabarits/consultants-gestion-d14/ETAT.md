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
