# Révision 2 — entreprise-generale-v3-d12 (jury p2, verdict A_REVISER, note stricte 6.45)

## Arbitrages
- **Signature (F1) contre « résumé et lien toujours visibles » (révision 1, R4)** : la bande au centre de l'écran
  s'agrandit de nouveau, mais c'est la **photo seule** qui grandit (proposition du critique). Au repos, le texte est
  sur un aplat bleu nuit plein et la photo, sans teinte, n'occupe que l'autre côté (58 %). La bande centrale (ou
  survolée ou focalisée) découvre sa photo sur toute la largeur (clip-path : la boîte ne change pas, pas de CLS). Un
  dégradé limité à la colonne de texte prend le relais. Résumé et lien restent visibles dans tous les états. Le geste
  révèle la photo entière de l'ouvrage (R4 : information nouvelle).
- **Voile (F1 n° 10 et F2 n° 4)** : réglé par la même composition. Au repos, aucune teinte sur la photo. Bande
  active : dégradé sur 40 % au plus de la largeur (≥ 60 % de la photo sans teinte). Sous 900 px, plus de voile du
  tout : photo au-dessus, texte sur l'aplat dessous.
- **Six services listés deux fois (F2 n° 2) contre R1 et F2 n° 13** : non fait. L'index du héros est la réponse à R1
  (six services liés dans les deux premiers écrans ; les bandes commencent après la photo). Le même verdict demande
  aussi de rendre ces six noms plus clairement cliquables (n° 13), ce qui suppose de les garder. R1 est une règle v3 et
  l'emporte sur un F2.
- **Photo du héros (F2 n° 12) contre cahier (« photo pleine de la terrasse à pergola »)** : la révision 1 avait gardé
  le cahier. Le critique redemande un bâtiment pour la deuxième fois, et la lecture « aménagement de jardin » touche
  R10. Le héros passe donc à annexe-05 (annexe bardée bois, finie, nette). La bande photo est bornée à 1400 px, sa
  `largeur_max`, centrée comme un tirage. La terrasse à pergola (terrasse-03) passe sur la bande Aménagements
  extérieurs. La bande Extensions prend annexe-03 (annexe en brique). Sur l'accueil, la réalisation
  annexe-bois-terrasse est remplacée par terrasses-et-allees, pour ne pas répéter la photo du héros. Ce changement
  de photo d'ouverture est à reporter dans la planche des heros (matrice de diversité) par la revue de collection.
- **Mobile (F2 n° 3)** : la photo passe avant le bloc bleu, comme le demande le cahier. Le cadre est carré
  (min(105vw, 52svh)) et non en 4:5 : une 4:5 ne montrait qu'une tranche du bâtiment paysage (piège connu : photo
  paysage sur toute la hauteur à 390). Le h1 reste au premier écran.
- **Tête de la salle de bain (F1 n° 11)** : la vue d'ensemble demandée (sanitaire-06) est cotée « floue » dans
  actifs.json. Les têtes de fiches sont donc recomposées en **cadre photo à droite, sans voile**, sur 48vw au plus
  (≤ 691 px à 1440). La photo y est réduite (échelle 0,56), ce qui rend le flou invisible. Le texte reste à gauche,
  sur l'aplat. Les autres fiches prennent le même cadre : titre aligné à gauche partout (F3 n° 25 réglé du même coup).
  Combles aménagés garde l'aplat : aucune photo nette d'au moins 600 px au dossier.
- **Envoi direct du formulaire (F2 n° 22)** : non fait. Formulaire est un composant du socle, la maquette est
  statique, et un envoi serveur relève de la production (déjà noté en révision 1).
- **Contenu propre à chaque service (F2 n° 18)** : partiel. Le dossier n'a qu'une méthode, donc le déroulé reste le
  même partout : c'est la vraie méthode de l'entreprise, rien n'est inventé. Chaque page service a maintenant deux
  questions au lieu d'une : celle de son service et « Où intervenez-vous ? ». « Pour quels projets » liste les postes
  `inclus` du dossier, qui sont maigres pour Extensions (« Annexes, Garages »). La donnée manque : à demander au
  client, rien n'est ajouté par invention.

## Corrections (fait / non fait, preuve)
| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 | Signature rétablie | fait | `BandesServices.astro` : une seule bande `est-active` par mesure du centre de l'écran. Mesure à 1440 aux positions 15 / 50 / 85 % de la section : `100000`, `001000`, `000001`. Captures `a-1440-bandes-0.15.jpg` (bande active, photo pleine) et `-0.5` (au repos, aplat + photo). |
| 2 | F2 | Services listés deux fois | non fait | Arbitrage R1. |
| 3 | F2 | Premier écran 390 sans photo | fait | Photo en tête : à 390, 390×410 dès l'en-tête (`m-390-accueil.jpg`), puis le h1 dans le premier écran. |
| 4 | F2 | Voile lourd sous 900 px | fait | Voile supprimé sous 900 px. Photo dans un cadre de 56vw au-dessus du texte, qui passe du retrait au plein cadre quand la bande est active (`m-390-bandes.jpg`). |
| 5 | F2 | Séquences : colonne blanche, un mot par étape, inactives pâles | fait | Une phrase par étape sur l'accueil. Étapes sur une carte blanche, section sur blanc cassé, cadre ombré. Les inactives passent en texte discret (#454c68, ≥ 7:1) au lieu d'une opacité de 0,45 (`a-1440-grange.jpg`). |
| 6 | F2 | Photos servies trop petites | fait (mesuré sur accueil) | Le cadre de séquence a un `sizes` propre (prop `sizes` ajoutée à `Sequence.astro`, comportement par défaut inchangé). Grange : 500×630 servi en 1200 px. Ouverture 390 : 390×410 servi en 810 px (cover de 752 px). Bandes mobiles à hauteur de 56vw : `100vw` suffit. Garage-piscine : cadre 2:1 au lieu d'un cadre haut. |
| 7 | F3 | Combles sur Rénovation | fait | `services/[id].astro` : une réalisation dont le service principal est un autre service est exclue (sauf pour compléter à deux). |
| 8 | F3 | Galerie combles, contact espacé | partiel | Contact fait : `.coordonnees` en `align-content/align-self: start`. Galerie des combles inchangée (photos de 200-600 px floues, révision 1). |
| 9 | F3 | 14 pages sous 250 mots | partiel | Une question de FAQ en plus par page service. Les fiches sont inchangées. |
| 10 | F1 | Voile sur les six photos | fait | Voir l'arbitrage. Au repos : 0 % de teinte sur la photo. Bande active : dégradé sur 40 % de la largeur au plus. |
| 11 | F1 | Tête salle de bain (et autres têtes) | fait | Cadre photo sans voile, sanitaire-06 avec point focal 50 % 45 % (`p-1440-sdb.jpg`, `m-390-sdb.jpg`). |
| 12 | F2 | Photo de héros molle, terrasse seule | fait | annexe-05, bornée à 1400 px (`a-1440-haut.jpg`). |
| 13 | F2 | Noms du héros peu cliquables | fait | Soulignement bleu clair au repos, flèche « → » qui avance au survol et au focus (`index.astro`). |
| 14 | F2 | « Nous joindre » étiré | fait | Voir n° 8. |
| 15 | F2 | Boutons des étapes pâles, devis sur « Au départ » | fait | Plus d'opacité sur l'étape (texte discret seulement), boutons pleins. Sur la fiche, le devis passe sur la dernière étape (`etape: etapes.length - 1`). |
| 16 | F2 | Cadre qui change de taille | fait | Cadre fixe de 500×630 (4:5) en cover : les trois vues mesurent 500×630. |
| 17 | F2 | Étapes sans phrase sur l'accueil | fait | Trois phrases tirées des sujets d'actifs.json, formulées autrement que la fiche. |
| 18 | F2 | Contenu par service | partiel | Voir l'arbitrage. |
| 19 | F2 | Filtres empilés à 390 | fait | Rangée défilante sous 640 px (`m-390-rea.jpg`), scrollWidth 390. |
| 20 | F2 | Grilles à moitié vides (Rénovation) | fait | `.conseils` et « Des chantiers de ce type » en `auto-fit` : les colonnes se remplissent. |
| 21 | F2 | Réalisations : annexe inachevée en grand | non fait | Hors budget. L'annexe bardée bois finie est désormais la première vignette (ordre de tri inchangé). |
| 22 | F2 | Envoi direct | non fait | Arbitrage socle. |
| 23 | F3 | « œuvre » seul, filet | non fait | Hors budget (F3). |
| 24 | F3 | Liste à 768 sur une moitié | fait | Deux colonnes de 560 à 899 px. |
| 25 | F3 | Titre de fiche à droite | fait | Titre à gauche partout (cadre photo à droite). |
| 26 | F1 | R8 site cru | fait (structure) | Relief par la structure, pas par un effet : alternance des plans de l'accueil (bandes nuit, grange sur blanc cassé avec carte blanche et cadre ombré, réalisations sur blanc, engagements sur blanc cassé, devis nuit) ; têtes de fiche en deux plans (aplat + photo entière) ; bandes en deux plans au repos. |

## Contrôle
- Build `scripts/build-site.mjs gabarits/entreprise-generale-v3-d12` OK, dist élagué (16 → 9 Mo).
- `qa/controle-revision.json` : **0 FAIL**, 29 WARN : cliche-metier 14 (déjà justifiés), page-pauvre 13 (14 avant),
  phrases-copiees-accueil 1 (socle), image-surdimensionnee 1. Ce dernier vient de transformation-03 sur
  /realisations/batiment-en-pierre/ : 1200 px servis pour 500 px. Le `sizes` unique du cadre 4:5 sert la vue paysage
  (transformation-02, ~1175 px affichés en cover) et sur-sert les deux portraits. Un `sizes` par vue réglerait les
  deux : à faire en finition.
- Débordement : scrollWidth = largeur à 1440 (accueil, fiches, contact, rénovation) et à 390 (accueil, fiche, registre).
- `apercu.png` recopié (haut de l'accueil changé).
- Captures de preuve : `<scratchpad>/entreprise-generale-v3-d12/` (a-1440-*, p-1440-*, m-390-*, planche1.jpg).
