# ETAT · entreprise-generale-v3-d12

## Phase 1 (structure et contenu) : faite
- 20 pages, build OK, `dist/gabarits/entreprise-generale-v3-d12/` élagué. Contrôle : 0 FAIL, 32 WARN (`qa/controle.json`).
- `DESIGN.md` (wireframes, consignes, écarts, R1 à R11). Police Albert Sans variable dans `public/fonts`.
- Fichiers propres : `components/BandesServices.astro`, `components/Tete.astro`, `data/{categories,photos,textes}.ts`,
  `styles/gabarit.css`, toutes les pages de `src/pages/`. `Base.astro` : police, gabarit.css, « Appeler » en en-tête.
- Vérifié à l'œil : accueil 1440 et 390 (avant le dernier allègement du voile). Pages intérieures non regardées.
- Non lus faute de budget : `references/*.md` du skill awwwards.

## Phase 2 (signature, art direction, mouvement) : faite (26/12)
- Signature (`BandesServices.astro`) : une seule bande active, celle qui croise le milieu de la fenêtre ; **aucune**
  quand c'est un intertitre (état 0 % propre, plus d'état résiduel hors écran) ; en bureau à pointeur fin, la bande
  survolée prend la main (retour au centre en quittant les bandes). Boîte fixe 40 vh, scène de 56 vh découverte par
  `clip-path` (450 ms), résumé puis lien en cascade (150 / 230 ms), filet bleu clair 3 rem → 12 rem (verbe agrandir).
- Voile repensé (opacités sur blanc pur) : 0,54 sous le nom (grand corps gras, ≥ 3:1) jusqu'à 80 % de la largeur,
  0,66 sous résumé et lien (≥ 4,5:1, calque `::before` visible seulement quand le résumé l'est), photo dégagée côté
  opposé (0,16 active, ~0,4 au repos par `::after`). Mobile : voile uniforme 0,67.
- 390 : pas d'agrandissement (cahier) ; la bande au centre « se pose » (photo 1,05 → 1) et son filet s'allonge.
- Intertitres affirmés : 40 → 72 px à 1440 (toujours < noms, R1), filet bleu clair jusqu'au bord, marge de sûreté
  8vh + 3vh en bureau piloté (la bande agrandie ne touche plus le mot).
- Ouverture : bloc bleu ouvert vers le haut à l'arrivée (clip-path depuis 34 %, photo LCP immobile). Photo terrasse-03
  gardée (1920×1200, à 1440 le recadrage ne coupe que 64 px : `object-position` sans effet ; le flou est dans la source).
- Réalisations : cascade 70 ms des cartes sous l'écran (opacité 0,3 + 2,5 rem, état posé par le script seul, cartes
  sautées posées sans animation). `data-motion="bandes"` et `"cascade"` neutralisés vis-à-vis du filet M1.
- Preuves (script maison, scratchpad `entreprise-generale-v3-d12/sig.mjs`) : états 0 / mi-course / 100 % à 1440×900,
  1366×768, 1280×720, 1024×768, 390×844 : 0 texte hors cadre, 0 pageerror ; survol OK ; mouvement réduit : 6 résumés
  visibles. Contrôle accueil seul (`--pages /`) : 0 FAIL, 0 WARN. Build OK, dist élagué.
- Non fait : planche à côté de l'étalon (cahier sans étalon, `etalon: null`) ; references/*.md du skill non relus.

## Phase 2b (pages intérieures) : faite (26/12)
- `Tete.astro` = variante de la bande de service (prop `variante`) : voile latéral, filet bleu clair qui s'allonge à
  l'arrivée (0,25 → 1, sous `prefers-reduced-motion: no-preference`), nom en très grand. `page` (service, photo de sa
  bande, 56 vh, texte à gauche) ; `fiche` (meilleure photo nette, 64 vh, texte à droite = alternance des bandes, titre
  ET service en très grand, lien vers le service) ; `index`/`contact` (aplat bleu franc 36 vh, filet jusqu'au bord =
  forme de l'intertitre) ; `vide` (404). Fiche sans photo nette ≥ 1200 (combles) : aplat.
- Premier bloc mesuré (accueil 824 px à 1440, 878 à 390) : service 540 / 473, fiche 576 / 439, aplats 324 / 304,
  404 576 / 791. Tous différents de l'accueil.
- Mots visibles (contrôle) : services 250-282 (toiture 256, rénovation 265 après ajout), fiches 253-313
  (salle de bain 262 après ajout), /realisations/ 178, /services/ 182, /contact/ 159, 404 45.
- Contenu propre : `data/textes.ts` → `fiches` (contexte 2-3 phrases + travaux, tirés seulement du texte et des sujets
  d'actifs.json), `conseils`/`titresConseils` + `exemple(id)` (matière d'exemples.json, jamais `visite-sur-place` :
  le cahier exclut toute visite ; « préparer la visite du projet » retiré). Le résumé de l'accueil n'est plus repris
  (en-tête service = `projets[id].texte[0]`, /services/ = sous-titre `projets[id].titre`).
- Structure R6, par type :
  - service : en-tête (nom, ce que c'est, devis pré-rempli) · pour quels projets (inclus, une ligne chacun) · déroulé
    (appel sur Échange) · bon à savoir (préparer la demande + 2 exemples) · réalisations liées · une question (FAQ
    filtrée) · appel pré-rempli. Tout présent. Plans alternés casse / blanc, appel sur nuit.
  - fiche : en-tête · le projet · les travaux réalisés · séquence (garage-et-piscine, batiment-en-pierre) · galerie
    (vue nette et finie d'abord ; ≥ 400 px en grille de 3, petits formats en rangée à leur taille, jamais agrandis) ·
    pour un projet semblable (déroulé si pas de séquence, lien service + 2-3 exemples) · à voir aussi (toujours 3 :
    même service, puis photos du même service) · appel pré-rempli. Aucune commune/année/surface (null).
    batiment-en-pierre : galerie absente (ses photos sont dans la séquence et l'en-tête).
  - index : filtre en HTML (radios + une règle `:has` par service, sans JS ; testé : tous 9, intérieur 2, extensions 2,
    extérieur 4, grille sans trou), mise en avant = bande (photo, voile, filet, titre posés dessus), service en petit
    (nom du service, plus le type brut), note « en cours », appel rédigé.
  - contact : aplat bleu franc · coordonnées une par ligne, horaires, zone en une ligne (« · ») · Formulaire du socle
    (type pré-rempli par `?service=`, vérifié : extensions → « Extensions et annexes »).
  - 404 : bande bleue vide, une phrase, Tous les services + Demander un devis, services par catégorie en petit.
- Contrôle complet (`qa/controle.json`, avant les trois petits ajouts de texte) : 0 FAIL, 14 WARN = cliche-metier 13
  (« devis gratuit » de methode[1], fait du client) + phrases-copiees-accueil 1 sur /contact/ (pied du socle « zone »
  et deux mentions du Formulaire du socle, présents aussi à l'accueil : structurel, non corrigible sans réécrire le socle).
- Captures ciblées (scratchpad `entreprise-generale-v3-d12/cap.mjs`, 10 pages × 1440/390) : 0 débord, 0 pageerror, 1 h1.

## Phase 3 (reste)
- Regarder à l'œil la séquence de garage-et-piscine à 1440 (très haute, héritée de la phase 1) et le filet de l'en-tête
  fiche (aligné à droite).
- `apercu.png`, `FICHE.md`, `RAPPORT.md` à produire.

## Phase 3 (QA), étape build : faite (26/12)
- Capture complète puis contrôle `qa/controle-build.json` : 0 FAIL, 14 WARN (justifiés dans RAPPORT.md).
- Correction : casse de « Au programme » (`pages/services.astro`), rebuild, dist élagué. `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits.

## Correction de diversité (planche des heros, tour 1) : faite (26/12)
- Paire d12 / d15 : l'encart bleu d'angle sur photo plein cadre devient deux bandes pleine largeur (aplat bleu en haut :
  h1 | sous-titre + boutons, filet bleu clair jusqu'au bord ; bande photo terrasse-03 dessous, recadrée à 55 %).
  Part d'accent bleu au premier écran 0,188 → 0,381 (1440), 0,301 → 0,555 (390). Matrice inchangée (0 FAIL).
- Rebuild, dist élagué, `qa/controle-revision.json` : 0 FAIL, 14 WARN (inchangés). `apercu.png` recopié. Détail :
  `REVISION-heros.md`.

## Phase 3 (QA), étape heros : faite (26/12)
- Capture complète (800, 0 erreur) puis `qa/controle-heros.json` : 0 FAIL, 14 WARN (inchangés). Aucune correction de code.
- `apercu.png` recopié depuis `qa/captures/accueil/1440-normal-p0.jpg` ; `FICHE.md` (héros) et `RAPPORT.md` à jour.

## Révision 1 (jury p1, A_REVISER 6.05) : faite (26/12)
- Corrections F1/F2 appliquées (index des six services sous le h1, dégradé local, bandes toujours lisibles et cliquables,
  séquences bornées à largeur_max et 65svh, grange à l'accueil, photos sur /services/, blocs répétés retirés).
  Détail et arbitrages : `REVISION-1.md`.
- Reprise après interruption : noms des bandes ramenés sous le h1, légendes de galerie (sujet d'actifs.json).
- `qa/controle-revision.json` : 0 FAIL, 29 WARN. Non fait : héros photo des combles (pas de photo ≥ 1200), envoi direct
  du formulaire (socle), F3 non vérifiés.

## Révision 2 (jury p2, A_REVISER 6.45) : faite (26/12)
- Signature rétablie : la photo seule de la bande centrale s'agrandit (clip-path), texte sur aplat au repos, pas de voile
  sous 900 px. Héros : annexe-05 bornée à 1400 px, photo avant le bloc bleu sur mobile. Têtes de fiche en cadre photo
  sans voile (salle de bain : sanitaire-06). Séquences à cadre fixe, phrases d'étape, inactives lisibles. Filtres en
  rangée défilante, contact, grilles remplies, FAQ à deux questions. Détail et arbitrages : `REVISION-2.md`.
- `qa/controle-revision.json` : 0 FAIL, 29 WARN. Reste : services listés deux fois (arbitrage R1), envoi direct
  (socle), réalisations mises en avant (n° 21), `sizes` par vue dans la séquence de la grange, F3 « œuvre ».

## Révision finale (revue de collection) : faite (26/12)
- F0 titres de bande bornés à l'aplat (0 débord sur 240 mesures, 900-1920, normal et réduit) ; séquence déclenchée à
  l'entrée du titre (85 %), pas resserrés ; cartouche au lieu du voile sur /realisations/ ; bandes sur ouvrages finis
  (annexe-05, transformation-08, neuf-08) ; ouverture sur la grange refermée (transformation-03, cadre portrait ≤ 500 px),
  cahier `directions.json` (photo/chantier d'ouverture, `type_heros: photo_cadree`), matrice 0 FAIL.
- `qa/controle-revision.json` : 0 FAIL, 30 WARN. Reste : grange répétée à l'accueil (héros, récit, carte), `sizes` par
  vue de la séquence. Détail : `REVISION-collection.md`.

## Révision final 2 (jury final, A_REVISER 6.3) : faite (26/12)
- Ouverture sur terrasse-06 (fini, lumineux ; cahier directions.json et matrice à jour, 0 FAIL), deux colonnes dès 700 px,
  mobile : photo 33svh et index avant les boutons. Bandes sous un titre de section, noms réduits, résumé révélé par la bande
  active (hauteur inchangée : consigne pas de CLS), grille compacte 2 × 3 sous 900 px. FAQ accordée, voile des têtes de
  service limité, étiquette de service sur les fiches, vue seule à côté des travaux, légendes de galerie retirées (R11),
  « Copier ma demande », « Sur vos travaux » dans le bloc contact, sizes des cartes de service.
- `qa/controle-revision.json` : 0 FAIL, 31 WARN. Reste : déroulé par métier (donnée absente), F3 (combles sur Rénovation,
  libellés, filtres, srcset transformation-01), 21 px de services sous la flottaison à 360×740. Détail : `REVISION-final2.md`.

## Révision final3 : faite (26/12)
- Voir `REVISION-final3.md`. Héros neuf-01 (maison à baie cintrée), bande active 56 vh par débordement sans CLS, résumé
  toujours visible (cartes une par ligne sous 700 px), engagements[] affichés, pages service texte sur aplat + cadre photo,
  fiches recomposées, filtres à la ligne. Contrôle : 0 FAIL, 30 WARN (`qa/controle-revision.json`).
- Reste : envoi du formulaire (socle, point d'envoi demandé au client), fiches racontées (données null), F3 7-10 et 23.
