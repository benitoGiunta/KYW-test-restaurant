# REVISION-1 · entreprise-generale-v3-d02 « Cadres emboîtés » (verdict JURY-1, A_REVISER, 6,2)

## Arbitrages
- **Épinglage contre signature (F1 usabilité, R4, R12 contre cahier « épinglage 120 vh »)** : F1 et règles v3 d'abord. La scène
  épinglée (`motion/emboitement.ts`, supprimé) est retirée. La signature reste en majeur, une fois, à l'arrivée : les trois
  tirages partent emboîtés dans la colonne du milieu (grand, moyen, petit) et s'écartent en 1,1 s vers leur colonne (CSS,
  `html.motion`, ≥ 900 px). Rien d'autre ne bouge : intertitres et services sont lisibles dès le premier instant, rien n'est
  jamais couvert. Mouvement réduit : état final direct. Écart au cahier (épinglage, états à 0/50/100 %) assumé.
- **R6 « service en grand » contre F2 « catégorie qui concurrence le H1 »** : étiquette liée (aplat de la catégorie, filet
  d'encre, 18 px, flèche) : le service reste en tête de fiche, lié, mais nettement sous le h1.
- **« Agrandir la photo » de la séquence** : garage-piscine-03 et -04 ont `largeur_max` 600 (sources 800×450) : le cadre reste
  à 37,5 rem en 16/9 (consigne du cahier) ; on resserre les étapes à la place.
- **Photos d'ouverture (boue, bâches)** : les trois tirages sont imposés par le cahier (garage-piscine-05, transformation-02,
  exterieur-05) : gardés. Le « plus de finis » est appliqué à la page toiture-façade (annexe-08, `fini`).

## Corrections
| Niveau | Correction | Fait | Preuve |
| --- | --- | --- | --- |
| F1 design | Premier écran 1366 : tirages emboîtés, H1 sur 6 lignes, aucun service | fait : H1 pleine largeur (2 lignes à 1440/1366/1280/1024), chapeau + 2 boutons sur une rangée, trois tirages côte à côte, familles et services dessous | sonde : H1 2 lignes ; 1er nom de service bas à 713 (1440×900), 667 (1366×768), 642 (1280×720), 629 (1024×768) ; `premier_ecran` : 3 images, H1+H2, 0 texte < 14 px |
| F1 usabilité | 120 vh épinglés, états à demi vides | fait : épinglage supprimé, aucun état intermédiaire au défilement | hauteur d'accueil 1440 : 5255 → 5205 px sans course ; capture en vol (0,4 s) et posée |
| F1 usabilité R12 | Services pas lisibles au premier écran | fait : six services nommés au premier écran à 1440×900 (deux rangées), trois à 1366/1280 ; 390 : 1er service bas à 814 < 844 | sonde accueil (7 tailles) |
| F2 design | « Aménager » recouvert à mi-course | fait (plus de mi-course ; intertitres hors des tirages animés) | idem |
| F2 design | Bandeaux Construire/Rénover/Aménager pris pour des champs, répétés en mobile | fait : intertitre en capitales Syne + pastille de couleur cernée d'encre, filet d'encre sous l'intertitre ; libellés sous les tirages retirés (une seule fois) | capture 1440, 390 |
| F3 design | 390 : rangée plate à glisser | fait : éventail fixe de trois tirages qui se chevauchent, tous visibles, sans défilement horizontal | sonde 390 : tirages x 24/138/232, scrollWidth 390 |
| F3 design | Libellés translucides à 0,4 | fait (plus d'état intermédiaire) | — |
| F1 technique | Fiche : « Les murs montent » avec la photo de la dalle | fait : étape active calculée sur la position (dernière étape dont le haut passe 42 % de la fenêtre, rAF au scroll) au lieu d'un IntersectionObserver raté par les sauts | sonde par sauts directs, garage 1440×900 et 1366×768 : étape = vue pour les 6 étapes, titre actif à 402-416 px dans le cadre 102-516 |
| F1 contenu | Accueil 5 étapes, fiche 4 sous d'autres titres | fait : la fiche a 6 étapes (fouilles → piscine), l'accueil reprend les 5 dernières avec les mêmes titres, depuis la même source (`FICHES['garage-et-piscine'].suite`) ; textes propres à chaque page (WARN phrases-copiees évité) | dist : 6 étapes fiche, 5 accueil, titres identiques |
| F1 design | Étapes à grande surface vide, photo loin du texte | fait : étapes à 36 svh (accueil, 40 svh fiches), cadre collant à en-tête + 3 rem ; texte actif à hauteur de la photo | sonde : titres actifs 384-398 px, cadre 124-497 (1440) |
| F1 usabilité | « Envoyer ma demande » n'envoie rien | déjà fait au socle (02:23) : bouton « Préparer l'e-mail de ma demande », confirmation « Votre e-mail est prêt » | grep dist/contact |
| F2 design | « Ouvrir l'e-mail » coincé dans la phrase | déjà fait au socle : `<p class="formulaire__ouvrir">` seul sur sa ligne | grep dist/contact |
| F1 design R8 | Site cru | fait par la structure : intertitres de famille nets, filet d'encre, cartes de contact redressées, filtre sans cadre de débogage, étiquettes liées, 404 lisible | captures mix 1440/390 |
| F2 design R2 | Hiérarchie | fait : H1 2 lignes, catégorie de fiche en étiquette, plus de « Étape N sur M » (retiré au socle, vérifié : 0 occurrence sur accueil, fiches, services) | sonde pages (`etape: false`) |
| F2 créativité R4 | Interaction mal placée | fait : plus de défilement captif ; signature courte à l'arrivée, séquence synchronisée | ci-dessus |
| F2 design | Catégorie soulignée presque aussi grande que le H1 | fait (étiquette liée 18 px) | capture fiche annexe-bois-terrasse |
| F2 design | Filtre : radios natives, 6e seul, cadre sable | fait : radios masquées (déjà au socle), grille régulière (une ligne à 1440, « Tous » pleine largeur en mobile), cadre de couleur retiré | sonde : 6 filtres à y 401 (1440) ; 390 : 308 / 360×2 / 430×2 / 482 |
| F2 contenu R11 | Chapeau /realisations/ qui décrit le site | fait : « Du gros œuvre aux abords, en neuf comme en rénovation : choisissez le service qui ressemble à votre projet et voyez les chantiers déjà menés. » + ligne de zone (données) dans l'appel | page-pauvre levé (113 → ≥ 150 mots) |
| F2 contenu | Toiture-façade : pierre à toit en pente | fait : `PHOTO_SERVICE['toiture-facade']` = annexe-08 (sous-face et bardage bois, `fini`) | capture /services/toiture-facade/ |
| F2 design | Contact : carte penchée qui mord le formulaire | fait : rotation et marge négative retirées, deux cadres côte à côte avec gouttière | capture /contact/ |
| F3 contenu | Alt « Grange rénovée » | déjà absent (0 occurrence dans dist) | grep |
| F3 contenu | « Étape N sur M » | déjà retiré au socle | sonde |
| F3 design | 404 : services en petits liens | fait : liens en Syne 1,25 rem, catégorie en petit intertitre ; « Voir les six services » → « Voir tous les services » (compteur) | capture 404 |
| F3 créativité | Second cadre vide de la galerie | non fait : tirage d'écho voulu par le cahier, pas de photo de détail vérifiée pour chaque séquence | — |
| F3 design | Combles : ouverture sombre, 2e vue minuscule | non fait : renovation-05 a `largeur_max` 200 (petit format imposé) ; redressement d'exposition non trivial | — |

## Contrôle
- Build `scripts/build-site.mjs`, élagage, `controle-gabarit` 20 pages : **0 FAIL, 1 WARN** (cliche-metier « devis gratuit »,
  donnée du client, justifié) → `qa/controle-revision.json`. `apercu.png` recopié (haut d'accueil changé).
- Fichiers touchés : `src/pages/index.astro`, `src/motion/gsap.ts` (et `emboitement.ts` supprimé), `src/components/Sequence.astro`
  (script), `src/data/chantiers.ts`, `src/pages/realisations/index.astro`, `src/pages/realisations/[slug].astro`,
  `src/pages/contact.astro`, `src/pages/404.astro`.
