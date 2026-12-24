# Website art direction : Le D'Arville (Wierde) — variante D3

Méthode : skill `website-art-direction` (étapes 1 à 5 ; l'étape 6 « stop for approval » est remplacée, sur consigne, par un choix motivé sur critères écrits). Ancrage obligatoire : chaque direction repose sur un objet réel nommé du lieu, photo à l'appui.

## 1. Cadre de la décision
- Site : vitrine de 4 pages (accueil, carte, la maison, infos pratiques) pour une table gastronomique de saison installée dans une ferme du 19e siècle à Wierde.
- Public : couples et familles de la région namuroise qui préparent un repas d'occasion (anniversaire, fêtes, menu « Balade »), clientèle de la villa Barabas, entreprises (séminaires). Lecture surtout sur téléphone, décision : réserver ou appeler.
- Décision à prendre : la direction visuelle (typo, couleur, espacement, image, hiérarchie) avant tout code.
- Contraintes : faits uniquement depuis `donnees.json` ; photos de 2018 (HDR, saturées) seulement ; pas de logo vectoriel ; stack Astro statique sans dépendance ; pied de page KYW imposé ; mention de maquette.
- Décideur : l'agent (choix motivé, section 5).

## 2. Inventaire des preuves et limites
| Preuve | Ce qu'elle apporte | Limite |
|---|---|---|
| `photos/` (22 fichiers, 2000 px environ) | Lieu (façade brique, étang, terrasse sous voiles), deux salles, 4 assiettes, cuisine, chef devant l'enseigne, 6 vues Barabas | Traitement HDR 2018, ciels saturés ; peu de photos d'hiver ; pas de vue de la façade côté rue (vigne) en local |
| `site-actuel/` (captures, HTML brut) | Identité actuelle : fond blanc, accent orange, serif d'affichage pour « Le D'Arville », sans-serif Open Sans, curseur héros, pied de page bicolore bleu canard | Interface Divi générique, fenêtre Zenchef et bandeau cookies qui masquent le haut |
| `dossier.md` (lecture visuelle seulement) | Liste des matières : brique, vigne, plan d'eau, cuisine ouverte, salon | — |
| Manques | Logo vectoriel (favicon seulement), heures précises, photos récentes, avis cités | Pas de logo à redessiner : le nom sera composé en typo ; pas d'heures inventées |

## 3. Audit de l'état actuel
**Observations**
- Le site actuel est blanc, centré, à curseur plein écran ; le nom est en serif classique blanc sur photo sans voile ; les boutons sont des pilules orange vif (`#f07d1a` environ).
- La carte est en texte HTML, une colonne centrée, prix en fin de ligne.
- Les photos sont fortement saturées (ciels bleu cobalt, verts acides, orange des voiles), lumière de plein été.
- Le lieu possède des objets très singuliers visibles en photo :
  - **l'enseigne** de façade : « Le D'Arville » en italique serif blanc, un anneau orange tracé au pinceau autour du D, « RESTAURANT » en capitales espacées, sur un panneau translucide posé sur la brique (`16-chef-facade.jpg`, haut de l'image) ;
  - **la vague bleue de la salle** : un lambris bleu nuit (`#01274e` mesuré) découpé en ondulation, sous un mur de bois blond éclairé par le haut, ambre (`#f4bd6c` à `#bb7630`) ; une lisière lumineuse court le long de la crête (`10-salle-bleue.jpg`) ;
  - **les voiles de terrasse** : triangles tendus orange vermillon et gris anthracite au-dessus des tables, et la grande tente blanche à mâts (`05-terrasse-voile-rouge.jpg`, `08-terrasse-table.jpg`, `11-terrasse-toile-blanche.jpg`) ;
  - la brique de la ferme et l'étang aux nénuphars (`07`, `09`).
- Les assiettes sont photographiées en lumière chaude sur bois sombre ou ardoise (`02`, `04`, `15`).

**Hypothèses de design**
- Le site actuel ne dit rien du lieu au-delà de la photo ; l'identité réelle (enseigne, salle) est plus forte que l'identité web.
- Les photos supportent un traitement commun qui calme la saturation (voile chaud, désaturation légère) sans les dénaturer.
- Le public décide sur téléphone : la carte et le numéro doivent être lisibles d'emblée.

## 4. Directions

### Direction 1 — « La vague » (objet : le lambris ondulé bleu nuit de la salle, `10-salle-bleue.jpg`)
- Concept : le site est construit comme la salle. En haut, le bois blond éclairé (fond ambre clair) ; en bas, le bleu nuit ; la frontière entre les deux est toujours la même ondulation douce, tracée en SVG d'après la crête du lambris (4 ondes sur la largeur). La vague sépare l'accueil (lumière) du service (carte, réservation).
- Système : bleu nuit `#0e2742` (dérivé du lambris, éclairci pour le texte) + bois ambre clair `#f6e3c2` + lisière dorée `#e8a54b` pour les accents ; une serif de texte chaude pour le nom et les titres, une sans humaniste pour la carte. La vague sert de séparateur de sections (jamais d'ornement libre).
- Public : chaleureux, maison de famille, pas « luxe froid » ; la vague rend le site immédiatement attribuable à cette salle.
- Risques : la vague peut devenir un gimmick si elle revient partout → au plus une vague par changement de fond, jamais de vague décorative isolée. Le bleu nuit sous de longues listes demande un contraste soigné (texte crème sur `#0e2742` : ratio > 12).
- Implications : typo à contraste moyen, carte en registre sur fond bois clair (lisible), héros photo voilé de bleu nuit ; photos normalisées par un voile chaud.

### Direction 2 — « L'enseigne » (objet : l'enseigne de façade, anneau orange autour du D, `16-chef-facade.jpg`)
- Concept : le nom est l'image. Chaque page s'ouvre sur un « panneau » : la composition de l'enseigne (italique serif, anneau orange au pinceau, capitales espacées) posée sur une texture brique.
- Système : brique `#5a3a2e`, blanc enseigne, orange anneau `#e0662a` ; serif italique d'affichage ; anneau orange réutilisé comme repère de sélection (page active, prix du menu).
- Public : identifiable, mais très proche de l'identité existante (le site actuel l'exploite déjà via son logo orange).
- Risques : reproduire une marque sans vecteur (anneau à redessiner → « logo improvisé », défaut relevé 8 fois dans les revues) ; serif italique sur fond brique = réflexe « restaurant chic » ; une seule photo montre l'enseigne, en petit et floue.
- Implications : fort besoin de dessin vectoriel inventé ; peu de matière photo.

### Direction 3 — « Les voiles » (objet : les voiles d'ombrage vermillon de la terrasse, `05-terrasse-voile-rouge.jpg`, `08-terrasse-table.jpg`)
- Concept : géométrie de triangles tendus ; aplats vermillon et anthracite coupés en diagonale ; ciel et jardin.
- Système : vermillon `#e4471f`, anthracite `#2d2f33`, vert prairie ; grotesque condensée ; coupes diagonales entre sections.
- Public : estival, convivial ; met en avant terrasse et jardin.
- Risques : saisonnière (la carte actuelle est de chasse et d'hiver : lièvre, biche, homard) ; diagonales et triangles se retrouvent sur des sites de bars, de plages, de festivals : **direction qui pourrait servir à un autre restaurant → éliminée** ; le vermillon saturé aggrave les photos HDR.

## 5. Comparaison et choix
Critères écrits (notés de 1 à 3) :

| Critère | 1 La vague | 2 L'enseigne | 3 Les voiles |
|---|---|---|---|
| Singularité (n'appartient qu'à ce lieu) | 3 — la crête ondulée du lambris n'existe qu'ici | 2 — singulière, mais déjà exploitée par le site actuel | 1 — voiles d'ombrage génériques (éliminatoire) |
| Faisabilité avec les photos | 3 — une photo nette de l'objet, palette mesurable, le voile bleu nuit unifie les 22 photos | 1 — enseigne petite et floue, anneau à redessiner | 2 — 3 photos, mais saturées et estivales |
| Lisibilité de la carte | 3 — registre sur fond bois clair, vague comme frontière de catégories | 2 — fond brique peu lisible, il faudrait un second fond | 2 — aplats vermillon peu reposants pour une longue liste |
| Coût et risque | faible (un SVG, deux fonds) | élevé (dessin de marque) | moyen |
| **Total** | **12** | 7 | 6 (éliminée) |

**Recommandation (choix de l'agent)** : direction 1, « La vague ». Elle est tirée d'un objet que seul ce restaurant possède, elle produit un système complet (deux fonds, une frontière, une lisière d'accent) sans dessiner de faux logo, et elle sert la carte. L'anneau orange de l'enseigne n'est pas repris (pas de logo improvisé) ; le nom est composé en typo.

Évidences manquantes : pas de photo d'hiver ni de la salle de nuit en entier ; on ne peut décider d'un éclairage « soir » que par le voile.

## 6. Principes d'implémentation (vérifiés contre la direction choisie)
- Typographie : une serif de texte chaude à contraste moyen pour le nom et les titres (pas de mot en italique coloré, pas de sur-titres en capitales) ; une sans humaniste lisible pour la carte et l'interface ; chiffres tabulaires pour les prix.
- Couleur : deux fonds seulement, « bois » (ambre clair) et « lambris » (bleu nuit), séparés par la vague ; un accent « lisière » doré réservé aux liens actifs, au filet de la vague et au bouton principal ; pas de dégradé décoratif.
- Espacement : rythme vertical ample sur le bois, plus serré sur le bleu (là où l'on agit : carte, réserver) ; marges latérales généreuses, colonne de lecture ≤ 68 caractères.
- Imagerie : voile chaud commun, photos en registre « soir » ; une seule photo héros par page ; la vague sert de substitut graphique quand il n'y a pas de photo.
- Hiérarchie : le nom, puis la vague, puis l'action (réserver / appeler) ; la carte se lit comme une ardoise : plat, description, prix alignés.
