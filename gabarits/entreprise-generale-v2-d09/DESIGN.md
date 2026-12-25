# d09 Triptyque · entreprise générale v2

## Concept Card
- Idée : chaque service se montre avec trois photos à lui et rien d'autre.
- Métaphore : le retable à volets qu'on ouvre pour montrer l'ouvrage.
- Verbe de mouvement : ouvrir. Code M : M2.
- Moment mémorable : les volets passent de 120° (photos visibles en biais) à 180° sur une course courte, titre en vue, et les trois photos se rangent entre deux montants prune, 1:2:1 (révision de collection, 24/12).
- Étalon : koto.design (trois images qui se répondent, air, texte court).

## Système
- Palette : safran #E2B04A (fond), aubergine #3D1E3A (texte, boutons), aubergine clair #5A3456 (dos, texte second),
  chaux #F1ECE3 (texte sur aubergine, champs), ombre #22101F (charnières). Erreur #6E100B, succès #12421F.
- Typo : Zilla Slab 500/600 (titres, dos), Source Sans 3 variable 400-600 (texte). Google Fonts, auto-hébergées.
- Grille : 75rem ; triptyque 1152 px au plus (centre 576, volets 288), rangée 3:1, borné par la largeur permise des photos.
- Radius 0, ni ombre portée ni texture ; panneaux et cartes à filet aubergine.

## Triptyque (`src/components/Triptyque.astro`)
- CSS posé ouvert ; `--a` = angle d'ouverture depuis fermé (0deg fermé, 60deg entrouvert, 180deg à plat), sur `.trip`.
  Volet gauche `rotateY(180deg - a)`, `transform-origin: right` ; droit opposé. Face = photo, revers = dos (inclus).
- États : `entrouvert` (html.motion seulement), `ouvert` (fiche), `ferme` (404). Sans JS, mouvement réduit ou sans 3D : ouvert.
- Sous 700 px : rangée de 140cqi (centre 70 %), recadrée quand entrouvert, défilable une fois ouverte.
- Phase 1 : bascule au bouton « Ouvrir » ou au toucher (transition CSS 0,8 s) ; survol sur l'index.

## Wireframes
```
Accueil                          Service                     Réalisations
[en-tête]                        [titre + résumé]            [titre]
 H1 (2 lignes)                   [triptyque]                 [titre | titre ]
 sous-titre        [bouton]      [inclus liste | capacité]   [trip  | trip  ] x 9 (2 par rang)
 \ dos |  photo  | dos /         [ouvrage : titre, triptyque] x n
 [voie A | voie B]               Fiche : triptyque ouvert, grille 2 colonnes, services, suite
 6 x (titre, triptyque, 2 liens) Devis : [voie A|voie B] / formulaire | contact / méthode
 liste des 9 réalisations        Entreprise : [faits | équipe | engagements]
 entreprise | zone               Zone : [zones | siège+horaires] / FAQ / services
 devis                           404 : titre, triptyque fermé, deux voies
```

## Test de généricité
Les six services, leurs inclus et leurs photos rattachées (`actifs.json`) sont ceux du client : avec un autre dossier,
chaque triptyque change (`src/data/d09.ts` porte le choix des photos).

## Consignes de construction et façon de les tenir
- 25 ans rattachés à Eric Depasse, seulement sur /entreprise/ ; début 2010 pour l'entreprise.
- Pas de bouton « Devis gratuit » ; la gratuité vient une fois de la méthode (/devis/).
- Aucun délai, visite, garantie, aide, commune, année, surface ni budget affiché.
- Légendes = sujet d'actifs.json + « en cours de chantier » selon `phase` + titre de la réalisation (`legende()`).
- Un triptyque = un même service (`jeuService`, `jeuRealisation`) ; pages service : une réalisation par triptyque.
- Intérieur sous 640 px et largeur_max (`plafondPhoto`, `max-width` calculé par triptyque et par figure).
- Aucun visage, compteur, note ni icône de métier. annexe-05 et neuf-01 absents de l'accueil.
- Deux voies : regroupement exact des ids de services ; sur /devis/ elles remplissent « Type de travaux ».
- Fond safran, texte aubergine, aucun gris ; pivot CSS 3D sans canvas, repli ouvert.
- « Voir les services en photos » visible à 1440×900 (bas 297 px) et 390×844 (bas 329 px).

## Phase 2 · signature et mouvement (M2)
- Scrub : `src/motion/triptyque.ts`, appelé par `motion/gsap.ts` pour `data-motion="triptyque"` (posé sur `.trip`
  entrouvert seulement). Triptyque du premier écran : 60° → 180° de 0 à min(30 vh, haut de rangée − en-tête − 16 px)
  de défilement (240 px à 1440×900, photos entières à plat : haut 93 px sous un en-tête de 77 px ; 253 px à 390).
  Suivants : 60° → 180° de « haut de rangée à 80 % » à « centre de rangée au centre ». `scrub: 0.4`, `ease: none`.
  Pendant le scrub, `.trip--scrub` retire la transition CSS du volet ; à 180° l'évènement `trip:etat` pose
  `.est-ouvert`, le libellé « Refermer » et `aria-expanded`. Un geste (bouton, toucher de la scène) pose
  `data-manuel` : le scrub s'arrête, la transition 0,8 s revient. Index des réalisations en pointeur fin : survol, pas
  de scrub. Aucun épinglage, aucune molette captée.
- 390 : rangée de 140cqi recadrée pendant l'ouverture ; à plat, rangée feuilletable avec aimant par panneau
  (`scroll-snap` start / center / end, recentrée sur le panneau central) ; légendes empilées, collées au bord gauche de
  la scène et repérées « Volet gauche / Panneau central / Volet droit » (aucune coupée par le bord).
- Légendes des volets : dévoilées par `clip-path` (0,5 s) quand les volets sont à plat.
- Retours d'action, verbe « ouvrir » : boutons, l'aplat s'ouvre du milieu vers les deux bords (`background-size`
  0 → 100 %), même état au focus clavier, pression `scale 0.97` ; lignes de la liste des réalisations, filet de 2 px
  ouvert depuis le milieu ; cartes « deux voies », filet épaissi au survol et au `:focus-within`.
- Entrées : `data-motion` (monte) sur les têtes de service, les deux voies, la tête des réalisations ; liste en fondu.
  Jamais sur l'ouverture (h1, image LCP).
- Mouvement au repos : décision de s'en passer. Brief calme (entreprise générale) ; les volets entrouverts au
  chargement sont déjà l'état d'attente, et les retours d'action portent la vie.
- Mouvement réduit : `html` sans `.motion`, volets à plat dès l'arrivée, bouton masqué, légendes visibles.
