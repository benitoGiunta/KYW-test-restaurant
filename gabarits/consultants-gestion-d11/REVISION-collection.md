# REVISION · consultants-gestion-d11 · revue de collection (25/12/2026)

Source : `data/portfolio-consultants-gestion/REVUE-COLLECTION.md`, section 7 « d11 » et section 2 (diversité, d06/d11).
Pour les défauts communs : 3.1, le méta-discours sur les chiffres, est traité ici pour d11. Pour 3.3 (pages pauvres) et
3.6 (cas à 390), il n'y a pas de correction de gabarit demandée : ce sont des correctifs de fiche et de socle.
Preuves : port 5500, scripts dans `<scratchpad>/consultants-gestion-d11/` (mesure.mjs, cab.mjs), journaux
`.logs/consultants-gestion-d11-*.log`.

| # | Niveau | Correction | Statut |
|---|--------|------------|--------|
| 1 | F0 contenu | « Chiffre déclaré par le cabinet. » ; « toutes années confondues » → « Opérations 2026 » | fait |
| 2 | F1 design (diversité) | Portraits hors du premier écran, nouveau H1, équipe plus bas et lisible | fait |
| 3 | F1 créativité | Épinglage : les cinq temps réels de la méthode au lieu des cinq compliments ; pitch_galerie | fait |

## 1. F0 contenu : fait
- Accueil : la petite note « Chiffre déclaré par le cabinet. » sous le « 23 » est supprimée, ainsi que sa règle CSS
  `.chiffre__note`. Le libellé du chiffre reste celui des données (« … classement FUSACQ 2025 … »).
- Accueil : le lien « Notre registre : 28 opérations, toutes années confondues » devient « Opérations 2026 : voir les 28 ».
- /etudes-de-cas/ : le h2 « Registre : 28 opérations » devient « Opérations 2026 ». Le chapô « Les 28 opérations du registre,
  toutes années confondues : … » devient « 28 opérations : 12 cessions, … ».
- Preuve : un grep sur `dist/gabarits/consultants-gestion-d11/**/*.html` donne 0 occurrence de « toutes années »,
  « déclaré par le cabinet », « sur son site », « registre public », « autre décompte » et « ne pas confondre ».
  « Opérations 2026 » est présent sur l'accueil et sur /etudes-de-cas/. Toutes les dates de `transactions[]` sont en 2026
  (contrôlé dans donnees.json).

## 2. F1 design, diversité avec d06 : fait
- Premier écran : le bloc `.manifeste__associes` (trois portraits N&B à droite du h1 dès 1280 px) est retiré. Il n'y a
  plus aucun portrait au premier écran, comme le veut le cahier (`typo_seule`, I7).
- H1 : « Conseil en transmission d'entreprise à Namur » devient « Du premier contact au closing, une transmission en cinq
  temps ». La formulation n'est plus celle de d06. Il garde le mot du métier (WARN h1-metier-ville absent du contrôle) et
  c'est toujours le plus grand texte (82 px à 1440, 34 px à 390). Namur passe dans la question fixe.
- À partir de 1280 px, le chapeau et le bouton prennent les colonnes 9 à 12, à droite du h1 : la place des portraits ne
  reste pas vide. La phrase épinglée se pose en bas de la fenêtre.
- Équipe : les trois associés sont dans la section « L'équipe » (avant-dernière section), en grille auto-fit, au-dessus
  de la liste des autres membres. Portraits mesurés : 260 px de large à 1440, 251 à 1280, 198 à 1024, 227 à 768, et 170 à
  390 (deux colonnes). Avant, les vignettes faisaient environ 136 px. Nom et rôle sont en 16-17 px. Les portraits de
  « Un moment clé » sont aussi retirés : ils faisaient doublon, et à 1024 c'étaient ceux qui étaient visibles.
- Preuve (mesure.mjs) : 0 image de `main` dans le premier écran à 1440×900, 1366×768, 1280×720, 1024×768, 768×1024 et
  390×844, en mouvement normal comme réduit. scrollWidth est égal à la largeur partout. Captures : apercu.png (1440) et
  `equipe-1440.png` / `equipe-390.png` (scratchpad).

## 3. F1 créativité, contenu de l'épinglage : fait
- La mécanique de la signature est gardée telle quelle (`motion/atouts.ts` n'est pas modifié) : phrase fixe, complément
  qui bascule à 20, 40, 60 et 80 %, compteur, index en cinq volets. Le contenu change. La phrase fixe devient « Où en est
  votre projet à Namur ? ». Les compléments deviennent les cinq temps de `methode` : Premier contact, Réflexion,
  Préparation, Mise en œuvre, Bouclage (le « closing »). Chaque temps a son titre en grand slab vert et sa glose
  dessous : la description du dossier pour le premier contact, les gloses de `reperes.ts` (tirées d'`exemples.json`,
  sans durée ni livrable) pour les autres. À partir de 1280 px en volets, le titre (7/12) et la glose (5/12) sont côte à
  côte, pour que la moitié droite ne reste pas vide.
- Rien n'est inventé : les titres viennent du dossier, les gloses étaient déjà publiées sur /cabinet/.
- Pour ne pas doubler la méthode sur /cabinet/ (sinon 5 phrases copiées de l'accueil, WARN phrases-copiees-accueil), la
  section « Cinq temps » de /cabinet/ devient « Cinq atouts ». C'est le `atouts_intro` du cabinet suivi des cinq atouts,
  sous le même composant en crans (1/5 → 5/5, inactifs en encre, actif en vert), et l'ancre du sommaire devient « Nos
  atouts ». Les fiches d'expertise renvoient à `/#methode` (« Les cinq temps en détail »). C'est l'id posé sur la section
  épinglée de l'accueil.
- Preuves : à 1440, 1366, 1280 et 1024, l'épinglage est actif (section = hauteur de fenêtre). Aux positions 10/30/50/70/95 %
  de la course, on lit Premier contact 1/5, Réflexion 2/5, Préparation 3/5, Mise en œuvre 4/5, Bouclage 5/5. La zone fait
  188 px à 1440 et 166 px à 1280×720, et tous les temps y tiennent. À 768 et 390, c'est la liste. En mouvement réduit, la
  liste est statique. 0 pageerror. Sur /cabinet/ (cab.mjs), les crans vont de 1 à 5, avec l'actif en vert (123,196,127).
  L'ancre `/#methode` arrive sur « Premier contact ».
- Galerie : dans `directions.json` (d11), `nom` passe de « Cinq atouts » à « Cinq temps ». `pitch_galerie` devient « Du
  premier contact au bouclage, les cinq temps de la méthode basculent sous une même question. » (16 mots, 18 au plus pour
  l'outil). `pitch` et `concept` (idée, signature, screenshot) sont mis à jour, sans aucun changement de code de la
  matrice. `matrice-diversite.py consultants-gestion` donne 0 FAIL et 0 WARN (un premier jet à 20 mots faisait un FAIL,
  corrigé).

## Fin
- Rebuild avec `scripts/build-site.mjs gabarits/consultants-gestion-d11`. `controle-gabarit` donne **0 FAIL**, 7 WARN
  page-pauvre (déjà là avant : fiches courtes, correctif de fiche 3.3 de la revue), dans `qa/controle-revision.json`. Un
  passage intermédiaire avait 1 FAIL typo-espace-ponctuation (« ; » des atouts sur /cabinet/), corrigé par une espace
  insécable.
- apercu.png est recopié (1440×900, haut de l'accueil). DESIGN.md et ETAT.md sont à jour.
