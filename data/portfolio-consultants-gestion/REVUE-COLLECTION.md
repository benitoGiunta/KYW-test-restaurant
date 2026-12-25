# Revue de la collection consultants-gestion (étape 8, 25/12/2026)

**Verdict : A_REVISER.** Les 15 gabarits sont en `escalade` après 3 passes. Leurs notes strictes (passe 3) vont de 6,2 à
6,95, avec une médiane de 6,75 et une moyenne de 6,64. Le seuil strict est 7,2 : aucun gabarit n'est accepté. Le niveau
est homogène : 0,75 point d'écart, aucun gabarit à plus d'un point sous la médiane. Il est aussi uniformément trop bas :
le Design est noté entre 6 et 6,5 pour les 15. La cause est donc d'abord commune : le socle du métier, les données et
l'outil de contrôle. Les défauts propres à chaque gabarit viennent ensuite.

Le contrôle de collection a trouvé un **F0 de méta-discours dans 14 gabarits sur 15** (seul d02 est propre). Ces
mentions sont visibles à 1440, vérifiées par Playwright. Elles viennent surtout du socle du métier, qui écrit
« chiffre déclaré par le cabinet » en dur. Les 15 gabarits sont des cibles : tous ont au moins un F0 ou un F1 ouvert.
Aucune source n'a été modifiée après la dernière critique (passe 3), donc les F0 et F1 des jurys sont tous encore
ouverts. Cela fait exception à la règle « pas plus de la moitié ».

Pièces, toutes dans `data/portfolio-consultants-gestion/revue-collection/` :
- `planche-heros-bureau.png`, `planche-heros-mobile.png` et `heros.json` (`scripts/planche-heros.mjs`, port 5516) ;
- `planche-signatures.png` : frames signature de la passe 3 (d01, d02, d03, d04, d06, d07, d08, d09, d11, d12, d13,
  d14, d15 ; d05 et d10 n'ont pas de frame d'interaction) ;
- `meta-discours.json` (texte statique, 233 pages) et `bords-390-360.json` (Playwright : 699 rendus, débordements à 390
  et 360, visibilité réelle des mentions à 1440) ;
- `phrases-communes.json` : phrases de plus de 40 caractères présentes dans 3 gabarits ou plus ;
- `controle-d13-relance.json` : `controle-gabarit.mjs` relancé sur d13 à cause de son `erreur-controle`.

Les scripts sont dans le scratchpad (`consultants-gestion-revue/textes.mjs`, `bords.mjs`, `lire.py`).

## 1. Classement (notes strictes de la passe 3, lecture de l'étalon)

| Rang | Gabarit | Note | Étalon | F0/F1 (jury) | D · U · Cr · Co | Écart à la médiane |
|---|---|---|---|---|---|---|
| 1 | d04 | 6,95 | égal | 5 | 6,5 · 7,5 · – · – | +0,2 |
| 1 | d07 | 6,95 | proche | 3 | 7 · 7 · 7 · 6,5 | +0,2 |
| 3 | d01 | 6,8 | proche | 5 | 6,5 · 7 · 7 · 7 | +0,05 |
| 3 | d12 | 6,8 | en dessous | 4 | 6,5 · 7 · 7 · 7 | +0,05 |
| 5 | d02 | 6,75 | en dessous | 3 | 6,5 · 7 · 7 · 6,5 | 0 |
| 5 | d03 | 6,75 | en dessous | 3 | 6,5 · 7 · 7 · 6,5 | 0 |
| 5 | d08 | 6,75 | en dessous | 5 | 6,5 · – · 7 · 6,5 | 0 |
| 5 | d10 | 6,75 | en dessous | 8 | 6,5 · 7 · 7 · 6,5 | 0 |
| 9 | d15 | 6,7 | proche | 5 | 6,5 · 7 · 6,5 · 7 | −0,05 |
| 10 | d13 | 6,5 | proche | 5 | 6 · 7 · 6,5 · 7 | −0,25 |
| 11 | d05 | 6,45 | en dessous | 4 | 6,5 · 7 · 5,5 · 6,5 | −0,3 |
| 12 | d06 | 6,4 | en dessous | 9 | 6 · 7 · 6 · 7 | −0,35 |
| 12 | d09 | 6,4 | en dessous | 5 | 6,5 · 6 · 6,5 · 7 | −0,35 |
| 12 | d11 | 6,4 | en dessous | 4 | 6 · 7 · 6 · 7 | −0,35 |
| 15 | d14 | 6,2 | en dessous | 6 | 6 · 6,5 · 6 · 6,5 | −0,55 |

Ordre de révision conseillé : d04, d07, d01 et d12 d'abord. Ils sont les plus proches du seuil : les F0 de méta-discours
et 3 ou 4 F1 suffisent. Ensuite d02, d03, d08, d10 et d15. En dernier d05, d06, d09, d11, d13 et d14, qui sont en
dessous de leur étalon avec Créativité ou Design à 6 ou moins.

## 2. Diversité vue (planches regardées avant toute lecture)

L'outil ne signale aucune paire proche, mais l'œil en voit trois. Le principe appliqué : celui qui s'écarte de son
cahier bouge.

1. **d01 et d13 se confondent** : même titrage mono (T6) sur fond clair neutre, avec un registre d'opérations numéroté
   en tête de page. Le registre est le concept de d01 (S4, index d'abord). Le cahier de d13 prévoit un `outil`
   (inscription acquéreur, P5 bicolore), mais son héros montre le registre à droite et relègue le formulaire dans un
   bandeau sombre en bas de l'écran. **d13 bouge** : le formulaire d'inscription repreneur, avec ses onglets
   céder/reprendre, devient le premier écran dans l'aplat bicolore encre et violet. Le registre descend sous le pli. Le
   F1 du jury (« 29 Votre opération » en grand) se règle dans le formulaire, comme titre de l'outil, pas dans un
   registre qui imite celui de d01.
2. **d06 et d11 se confondent** : fond sombre (P3), H1 presque identique (« Consultants en transmission d'entreprise à
   Namur » et « Conseil en transmission d'entreprise à Namur »), trois portraits noir et blanc des associés sur le
   premier écran. Le cahier de d11 dit `typo_seule` et I7, et il ne montre aucun portrait. Le cahier de d06 dit
   `mosaique` et `portrait-maxime-claes`. **d11 bouge** : les portraits sortent du premier écran. L'équipe vient plus
   bas, à une taille lisible, ce qui répond aussi au F1 « vignettes minuscules ». Le héros devient la phrase épinglée
   en slab, en grand. Le H1 change de formulation.
3. **d10 et d15 sont proches** : fond chaud clair, serif display en haut à gauche, texte étroit, grand vide. d15 se
   distingue par son arche-portrait, mais elle est trop petite. **d15 bouge** : l'arche passe à au moins 65 % de la
   hauteur, comme le demande le F1 du jury. Le héros de d15 est alors mené par la photo, celui de d10 reste un document
   typographique annoté.

Autres constats :
- Le visage de David Franeau est sur 4 premiers écrans (d05, d06, d11, d15). Après le déplacement de d11, il en reste
  3 : c'est le plafond de la règle 8.
- Teintes d'accent : 232°, 247° et 262° pour d08, d13 et d09, soit 3 gabarits dans ±20° (limite tenue). 7° pour d03 et
  d07, mais leurs aplats diffèrent (rouge plein contre bandes multicolores).
- `heros.json` ne détecte pas les photos de d06 et d11 (portraits recadrés en webp) : c'est une limite de l'outil, pas
  du gabarit.

## 3. Défauts communs et leur cause

1. **Méta-discours sur l'origine des chiffres, F0, dans 14 gabarits (tous sauf d02).**
   - **Cause : le socle du métier.** `gabarits/_socle-consultants-gestion/src/pages/index.astro:60` et `cabinet.astro:30`
     écrivent en dur `${c.valeur} ${c.libelle}, chiffre déclaré par le cabinet.`. On retrouve cette mention dans 12
     gabarits.
   - **Cause : une règle de rôle.** La leçon 7b (`agents/lecons/portfolio-gabarit.md`, ligne 129 : « dire la portée…
     opérations publiées en 2026 ») a poussé les réviseurs à expliquer le décalage entre 23 et 28. D'où les « annoncées
     par le cabinet sur son site, comptées une à une en annexe A » (d10), « le 23 est un autre décompte » (d06), « À ne
     pas confondre » (d08), « registre public » (d13), « Source : closing.be » (d12).
   - **Cause : l'outil.** `controle-gabarit.mjs` n'a pas de règle de méta-discours, et `client/interdits.txt` ne
     contient aucune de ces formules. Les 15 `controle.json` ont donc 0 FAIL.
   - **Correctifs.** (a) Socle : supprimer « , chiffre déclaré par le cabinet » des deux pages et ne jamais afficher
     `chiffres[].source`. Libellé juste : « 23 transactions M&A en 2025 · top 20 du classement FUSACQ ». (b) Ajouter à
     `interdits.txt` : `déclaré par le cabinet`, `sur son site`, `annoncées par le cabinet`, `publiées par le cabinet`,
     `comptées une à une`, `autre décompte`, `ne pas confondre`, `registre public`, `déroulé publié`,
     `fait appel à cette section`, `Source : closing.be`, `annonces publiques du cabinet`,
     `n'est indiqué que lorsqu'il est publié`. (c) Remplacer la leçon 129 par : « un seul chiffre par écran ; le
     registre s'intitule "Opérations 2026", sans dire d'où il vient ; le 23 porte son année (2025) ». « Source : FUSACQ
     2025 » reste admis, car c'est la citation d'un classement tiers.
2. **Études de cas minces, F1 dans 6 gabarits (d03, d04, d05, d07, d12, d14) et F2 dans 3 autres (d02, d10, d13).**
   - **Constat.** « Closing a eu le plaisir / est ravi / est fier d'accompagner » ne décrit aucun travail, et
     « Contexte » est une notice d'entreprise.
   - **Cause : les données.** `references[].intervention` est repris mot pour mot du site du client. La fiche métier le
     sait (« pas de résultat chiffré ni de citation de cédant »).
   - **Garde-fou pour les réviseurs.** Le jury demande « la difficulté, les jalons, ce que Closing a fait ». Hors
     données, ce serait un F0 d'invention. Correction admise : le titre de la carte dit l'opération (qui cède à qui,
     type), puis viennent le secteur, le rôle tiré de `transactions[].role` (« conseil du cédant ») et
     `references[].resultat` comme issue. La formule « a eu le plaisir » se réduit à son fait (« Closing a accompagné
     la cession de Fidusud »). R-Medic a `resultat` à null : pas de bloc « issue » pour ce cas, et aucune page ne promet
     une issue « pour chaque dossier ».
3. **Pages d'expertise pauvres et sur le même moule.**
   - **Constat.** WARN `page-pauvre` dans 11 gabarits : d05 13, d13 8, d11 7, d03 6, d15 6, d04 5, d14 5, d02 4, d06 3,
     d01 2, d08 1. Le jury relève aussi le même moule : en F2 pour d01, d03, d04, d09, d10, d11 et d12, en F1 pour d13 et
     d15.
   - **Cause : le socle du métier.** `fiche-metier.json` (`arborescence`) impose `/expertises/[id]` à 350 mots. Or
     `donnees.json` n'a que des résumés de 39 à 248 caractères, aucun `livrables`, et un `deroule` vide pour 4 expertises
     sur 8.
   - **Correctif de fiche.** Ajouter `regroupe_dans: "/expertises (une section par expertise) quand la fiche tient en
     moins de 350 mots"`, ou deux pages de famille (transmission, finance). Ne rien inventer pour remplir.
4. **Le geste signature s'arrête à l'accueil.**
   - **Constat.** F1 créativité pour d02, d07 et d10, F2 ailleurs. Les pages intérieures redeviennent un gabarit de
     cabinet, avec au mieux un aplat de couleur en tête.
   - **Cause : la règle du rôle 06b.** Les pages intérieures sont construites sur le socle sans obligation de reprendre
     la signature.
   - **Ajout à 06b.** Chaque page intérieure reprend une forme de la signature : un onglet de dossier pour d02, une
     bande-situation en tête et une transition pour d07, l'annotation au stylo rouge pour d10. Pas seulement sa couleur.
5. **Composition à 1440 : moitié droite vide, portraits minuscules.** F1 pour d04, d08, d13 et d15, F2 pour d01, d02,
   d05, d06, d07 et d14. C'est la cause directe du plafond de Design (6 à 6,5). C'est propre à chaque gabarit, mais
   récurrent : en 06, la QA doit regarder chaque section à 1440 sur la grille entière.
6. **Études de cas en mur de texte à 390.** F1 pour d05, d06, d07 et d14, F2 pour d02, d03, d09, d11 et d13. Le
   composant de cas du socle affiche tout le texte. Correctif au socle : un résumé d'une ligne (opération, secteur,
   année), le détail replié.
7. **Outil.** `controle-gabarit.mjs` plante toujours sur l'accueil de d13 à 1440 (`window.__cg` perdu : la page remplace
   son document après le chargement, transitions M3). La relance du 25/12 donne la même erreur. Les valeurs absentes
   des données n'y sont donc pas contrôlées. L'outil doit réinstaller sa sonde après navigation.

Le socle commun `_socle-portfolio` n'est pas en cause ici. Les phrases communes à tous les gabarits (mention RGPD,
« Souhaitez-vous étudier une aide publique (chèques-entreprises) ? », « Tous les champs sont obligatoires… ») sont le
formulaire du socle : c'est admis, mais le formulaire de proposition à 10 champs est jugé lourd (F2 pour d01).

## 4. Couverture

- Segments démontrables (`transmission`, `finance-controle`). Au cahier, `transmission` est couvert par 15 directions
  (12 en segment principal), `finance-controle` par 13 (principal pour d08, d10 et d12). Parcours essentiels : V1 est le
  parcours principal de 12 directions, V2 de 3 (d08, d10, d12). Gammes : G1 pour 12, G2 pour 3.
- **Gabarits acceptés : 0.** Aucun segment, parcours ni gamme n'a donc 2 gabarits acceptés. La couverture existe au
  plan, elle n'est pas démontrée. Pour couvrir V2 et `finance-controle`, au moins 2 gabarits parmi d08, d10 et d12
  doivent passer : d12 (6,8) est le plus proche, puis d08 et d10 (6,75).
- Segments non démontrables (stratégie et organisation, RH, coaching et formation, création et indépendants, expertise
  sectorielle) : aucun n'est annoncé, ni dans un `pitch_galerie`, ni dans une navigation, ni sur un premier écran
  (grep sur les 15 accueils ; le seul « formation » relevé est le cursus d'un associé, chez d05).

## 5. Honnêteté (charte de véracité)

- **Derniers `controle.json` (passe 3)** : 0 FAIL pour les 15. Tous sont postérieurs à la dernière construction (aucun
  fichier de `dist/gabarits/consultants-gestion-d*/` n'est plus récent), donc il n'y avait pas lieu de relancer, sauf
  d13 (erreur-controle, relancé : même résultat, 0 FAIL, 13 WARN). Le WARN `lexique-interdit` de d13 (« provisoire »,
  sur `/expertises/montage-financier/`) n'est pas visible.
- **Méta-discours visible (F0)**, par script sur le texte de `dist/` puis vérification Playwright à 1440 (toutes les
  mentions sont visibles) : 14 gabarits. Détail en section 7. d02 est propre.
- **« toutes années confondues »** (d11, sur l'accueil et `/etudes-de-cas/`) : les 28 opérations de `transactions[]`
  sont toutes de 2026. Ce qualificatif suggère un décompte sur plusieurs années : c'est un F0 de véracité.
- **Phrases communes** : 197 phrases de plus de 40 caractères figurent dans 3 gabarits ou plus. 135 sont reprises
  mot pour mot des données (résumés, interventions, résultats). Les 62 restantes sont des compositions de données
  (secteur et rôle, adresses des 7 bureaux, atouts) ou le formulaire du socle. Pas de copy rédigée recopiée entre
  gabarits. La phrase de bouclage (« Les conditions convenues sont vérifiées… », 7 gabarits) est l'entrée
  `methode-bouclage` du socle : elle est admise.
- **Débordements à 390 et 360** : 0 sur 233 pages × 2 largeurs.
- **Lecture humaine** des accueils de d02, d09 et d12 : rien d'inventé. Chez d09, le parcours de Thomas Decamps est une
  paraphrase fidèle de `references[0].resultat`. Chez d02, le secteur est répété deux fois par dossier, en petit mono
  (rejoint le F1 design du jury).

## 6. Galerie (à corriger avant la clôture)

- **`profil`** : 15 phrases uniques, ce qui donnerait 15 intertitres d'une carte chacun dans `scripts/portfolio.mjs`.
  Les ramener à 4 profils partagés dans `directions.json` :
  - « Cabinet de transmission » : d01, d02, d03, d04, d07 ;
  - « Cabinet à associés visibles » : d05, d06, d11, d15 ;
  - « Conseil financier et levée de fonds » : d08, d10, d12 ;
  - « Cabinet de marque ou de réseau » : d09, d13, d14.
- **V7** : dans la fiche métier, son `libelle_court` est « Inscription à une formation ». La formation est un segment
  non démontrable : le libellé deviendrait une promesse fausse. Le remplacer par « Inscription comme repreneur » (champ
  `cabinet.inscription_acquereur`) et ajouter V7 aux `parcours_secondaires` de d13. Aujourd'hui, sa carte dirait
  seulement « Premier entretien · Demande de proposition », alors que son pitch parle d'inscription.
- **`pitch_galerie`** : tous sont présents et lisibles (68 à 111 caractères). Celui de d11 (« cinq atouts… ») est à
  réécrire si sa révision remplace les compliments par les cinq temps, comme le demande le jury. Celui de d13 est à
  vérifier après son déplacement (formulaire en premier écran : le pitch reste juste).
- **Libellés de segments** : les `libelle_court` existent (« Cession et reprise », « Finance et pilotage »). C'est
  juste.
- **`apercu.png`** périmés : d01 (environ 21 h avant le dernier build), d02 (environ 20 h), d04 (environ 55 min). À
  régénérer après révision, comme pour tous les gabarits révisés.

## 7. Corrections par gabarit (F0 d'abord ; preuve entre parenthèses)

Les F0 de méta-discours tombent d'un coup si le correctif de socle 3.1 est propagé. Restent alors les formules propres
à chaque gabarit, listées ci-dessous.

**d01** (6,8, proche)
- F0 contenu : supprimer « Chiffre déclaré par le cabinet. » et « : le registre des opérations publiées par le
  cabinet » du chapô de l'accueil (`meta-discours.json`, accueil). Remplacer les explications sur 23 et 28 par une
  légende d'une ligne (« Opérations 2026 »). « Source : FUSACQ 2025 » reste.
- F0 design (jury) : à l'ouverture d'une ligne, garder les colonnes du registre identiques
  (`components/Registre.astro` l. 18, panneau dans une cellule `colspan`) (planche-accueil-interactions 1440 et 1024).
- F1 contenu : colonne droite de `/proposition/`, les chapeaux « Transactions » et « Conseil financier » n'ont rien
  dessous. Lister les expertises ou retirer les chapeaux.
- F1 contenu : le paragraphe d'expertise est doublé sur les fiches reporting, montage-financier,
  conseil-financier-strategique et evaluation. Ne garder qu'un bloc.
- F1 design (PREUVES) : ligne surlignée chartreuse visible au premier écran (consigne du cahier).

**d02** (6,75, en dessous)
- F1 usabilité : le tiroir dépasse le premier écran à 1024, 768, 390 et 360. Resserrer les onglets pour que le bouton
  « Demander un entretien » et « Voir les dossiers à plat » restent visibles.
- F1 design : le secteur en petit mono, cassé sur 3 ou 4 lignes, est illisible et répété deux fois par dossier
  (lecture humaine). Le mettre sur une ligne, une seule fois.
- F1 créativité : le dossier ouvert est une modale ordinaire et la chemise kraft disparaît ailleurs. Porter l'onglet
  de dossier sur les fiches d'expertise et les études de cas (défaut commun 4).

**d03** (6,75, en dessous)
- F0 contenu : « Chiffre déclaré par le cabinet. » (accueil, note 1, et `/etudes-de-cas/`), « Opérations annoncées par
  le cabinet en 2026 (site du cabinet). » (`/etudes-de-cas/`), « Opérations annoncées par le cabinet en 2026. »
  (`/expertises/acquisition/`).
- F1 design : à 390 et 360, l'anneau arrive plein, sans nom d'étape. Composer un déroulé mobile qui nomme chaque étape.
- F1 contenu : « Intervention » est vide et « Contexte » est une notice. Appliquer le garde-fou 3.2 (opération, rôle,
  résultat des données), sans jalons inventés.

**d04** (6,95, égal)
- F0 contenu : « …, chiffre déclaré par le cabinet. » (accueil).
- F1 design : la phrase épinglée se lit dans le désordre (« transmet les rênes à » sous le nom placé en haut).
  Composer cédant, verbe, repreneur dans l'ordre de lecture.
- F1 créativité : pendant les 145 vh épinglés, seul le « rôle après » apparaît. Faire arriver le repreneur et le
  panneau sombre avec l'entreprise.
- F1 design : les panneaux sont vides entre le nom et les données. Passer les noms à l'échelle d'une affiche.
- F1 contenu : études de cas selon le garde-fou 3.2. `resultat` donne la passation réelle (Omega Group, Entreprises
  Denis).

**d05** (6,45, en dessous)
- F0 contenu : « Source : … chiffre déclaré par le cabinet. Le registre des opérations, lui, en c[ompte]… » (accueil),
  « Sources : … ; le registre et les 9 cas, annonces… » et « 28 opérations annoncées par le cabinet en 2026 »
  (`/etudes-de-cas/`).
- F1 design : sur `/cabinet/` à 1440 et 1024, le premier écran est sans visage (ciel, sommets de crâne). Resserrer
  chapeau et titre.
- F1 contenu : « Le rôle du cabinet » répète le titre. Appliquer le garde-fou 3.2.
- F1 usabilité : `/expertises/cession/` affiche six cas en entier à 390. En montrer deux, replier les autres.
- Créativité à 5,5, la plus basse de la collection : la transition de page (M3) vers la fiche d'associé doit porter le
  portrait, c'est le moment signature du cahier.

**d06** (6,4, en dessous)
- F0 contenu : « …, chiffre déclaré par le cabinet » et « (le 23 est un autre décompte : le classement FUSACQ 2025) »
  (accueil). Un seul chiffre en grand, sans commentaire.
- F1 design : la mosaïque épinglée saute (la case « 28 » gonfle en aplat or vide à 25-50 %, la case entretien perd sa
  phrase à 75-100 %). Garder des tailles de case stables.
- F1 design : à 768, le damier des 8 sous-pages d'expertise a un quart vide. Recomposer la grille.
- F1 contenu : la carte R-Medic n'a pas d'issue. Ne pas l'inventer (`resultat` null) : retirer la promesse « pour
  chaque dossier ».
- F1 design : sur `/etudes-de-cas/`, paragraphes entiers en grand serif et cartes inégales. L'issue
  (`resultat`, 15 à 20 mots) en titre, le reste en corps.

**d07** (6,95, proche)
- F0 contenu : « Toutes ont été publiées par le cabinet… » (`/etudes-de-cas/`) et « Opérations publiées par le cabinet
  en 2026 ; le rôle n'est indiqué que lorsqu'il est publié. » (`/expertises/acquisition/`, `/cession/`,
  `/levee-de-fonds/`).
- F1 contenu : « a eu le plaisir / est ravi / est fier ». Appliquer le garde-fou 3.2.
- F1 design : neuf blocs de prose sans fin à 390. Résumé en tête (qui cède, qui reprend, secteur), détail replié,
  couleur de la situation sur chaque cas.
- F1 créativité : la bande cliquée devient la tête de la page suivante (transition continue).

**d08** (6,75, en dessous)
- F0 contenu : « …, chiffre déclaré par le cabinet. Le registre des… » (accueil), même mention sur `/cabinet/`, « À ne
  pas confondre avec les 23… » et « 28 opérations publiées par le cabinet sur son site : le registre »
  (`/etudes-de-cas/`).
- F0 technique (jury) : le reçu affiche « de mon entreprise.. ». Retirer la ponctuation saisie avant d'ajouter le
  point.
- F1 usabilité : à 390, la fiche « Cession » coupe la phrase du formulaire et le bouton recule de 230 px. La placer
  après le bouton.
- F1 design : sous le héros, listes filetées et portraits tassés à gauche à 1440. Donner aux huit besoins et à
  l'équipe la largeur de la grille.

**d09** (6,4, en dessous)
- F0 contenu : « …, chiffre déclaré par le cabinet. » (accueil).
- F0 technique (jury) : à 1024, « Demander un entretien » est coupé au bord droit et « Études de cas » passe sur 2 ou
  3 lignes (accueil, cabinet, études de cas, 404). Réduire ou replier la navigation à 1024.
- F1 design : sur les fiches, le mot de marge garde une seule couleur sur deux fonds (violet sur aubergine, la moitié
  de « REPORTING » disparaît).
- F1 créativité : le geste finit sur un « CLOSING » délavé. La position d'arrivée doit être en pleine couleur.

**d10** (6,75, en dessous)
- F0 contenu : « opérations au registre : les transactions annoncées par le cabinet sur son site en 2026, comptées une
  à une en annexe A. », « Comptées une à une dans le registre… » et « Chiffre déclaré par le cabinet, sur l'année… »
  (accueil). « Les transactions annoncées par le cabinet sur son site en 2026… » (`/etudes-de-cas/`). « … opérations du
  registre sont de type … : leur déroulé publié fait appel à cette section. » et « Leur déroulé publié passe par… »
  (fiches conseil-financier-strategique, evaluation, montage-financier). 13 nœuds visibles, le plus gros foyer de la
  collection.
- F1 usabilité : les huit titres de `/expertises/` sont gris, sans affordance. Les passer en encre avec la flèche
  rouge.
- F1 usabilité : le champ « 3. Société » est obligatoire alors que l'encadré interdit de nommer l'entreprise à céder.
  Le rendre facultatif.
- F1 créativité : le stylo rouge disparaît après le héros. Annoter chaque page intérieure.

**d11** (6,4, en dessous)
- F0 contenu : « Chiffre déclaré par le cabinet. » (accueil). « 28 opérations, toutes années confondues » (accueil et
  `/etudes-de-cas/`) est faux, toutes sont de 2026 : écrire « Opérations 2026 ».
- Diversité (section 2) : sortir les portraits du premier écran (cahier `typo_seule`), changer le H1, équipe plus bas
  et lisible.
- F1 créativité : l'épinglage fait défiler cinq compliments. Y mettre les cinq temps réels (`methode`, du premier
  contact au bouclage), puis réécrire le `pitch_galerie`.

**d12** (6,8, en dessous)
- F0 contenu : « Source : closing.be, classement publié par FUSACQ. » (`/cabinet/` et `/etudes-de-cas/`). Écrire
  « Classement FUSACQ 2025 ».
- F1 usabilité : à 1440, trois planches remplissent la largeur et rien ne dépasse, contrôles sous le pli. Laisser
  dépasser la quatrième, remonter les contrôles.
- F1 usabilité : `/cabinet/` à 390, équipe sur 2 colonnes à 2 ou 3 mots par ligne. Passer à une colonne.
- F1 contenu : le 23 FUSACQ est absent de l'accueil, et les levées réelles (R-Medic, Brasserie Houppe) sont en
  positions 08 à 11. Les poser sous le H1, sans mention de source.
- F1 contenu : cartes de cas avec une ligne « Mission » et une ligne « Issue » (`resultat`), sans issue pour R-Medic.

**d13** (6,5, proche)
- F0 contenu : « N° : rang de l'opération dans le registre public (28 opérations). » (accueil), « Source : annonces
  publiques du cabinet ; le numéro suit l'ordre du registre. Chiffre de la page Cabinet : classement FUSACQ 2025. »
  (`/etudes-de-cas/`), « Chiffre déclaré par le cabinet. » (`/cabinet/`).
- Diversité (section 2) : formulaire d'inscription repreneur en premier écran, dans l'aplat bicolore. Registre sous
  le pli.
- F1 usabilité : après « S'inscrire », un aplat encre vide puis une redirection non demandée vers
  `/expertises/acquisition/`. Confirmer sur place.
- F1 contenu : « Vous cédez » coché, la question dit encore « Vous souhaitez reprendre… ». La faire suivre l'onglet.
- F1 design : blocs calés à gauche, moitié droite vide à 1440 sur toutes les pages. Occuper la grille.
- F2 technique : rendre l'accueil contrôlable par `controle-gabarit.mjs` (sonde perdue à 1440).

**d14** (6,2, en dessous)
- F0 contenu : « Chiffre déclaré par le cabinet. » (accueil) et « Le registre liste les opérations que le cabinet
  publie sur son site… » (`/etudes-de-cas/`).
- F0 design (jury) : pendant l'épinglage, le H1 passe sous l'en-tête. Épingler sous la hauteur de l'en-tête, et
  seulement le bloc choix, panneau et ligne.
- F1 design : la ligne des cinq stations (signature) est sous le pli à 1440. Resserrer titre et panneau.
- F1 créativité : « Cas suivi : Yvelec » n'affiche aux temps 3 et 4 qu'une liste générique. Ne montrer que ce que
  `references[1]` dit (intervention, résultat), sinon retirer « Cas suivi ».
- F1 design : le pavé vert des fiches répète le H1. Y mettre la place de la mission sur les cinq temps.
- F1 contenu : neuf blocs identiques sans année. Une ligne d'issue par cas (année 2026, secteur, `resultat`), le reste
  replié.
- F1 usabilité : en mouvement réduit à 1440 et 1024, seul le temps 1 s'affiche. Afficher les cinq.

**d15** (6,7, proche)
- F0 contenu : « … Chiffre déclaré par le cabinet. » (`/etudes-de-cas/`).
- F0 technique (jury) : « Lire tout le parcours » s'affiche sur une biographie entière, avec l'allure d'un bouton
  brut. Ne l'afficher que si le texte est tronqué, et le dessiner.
- F1 design : arche à au moins 65 % de la hauteur, chapô et bouton rapprochés du titre (accueil 1440 et 1024). C'est
  aussi le déplacement de diversité de la section 2.
- F1 créativité : faire aboutir l'arche épinglée (pleine hauteur, ou cinq arches d'opérations qui en sortent).
- F1 design : sur les fiches, colonne de texte décalée de l'axe et intertitres collés au paragraphe précédent.
  Grille à deux colonnes et grand blanc avant chaque intertitre.

## Contrôle final (25/12/2026, après révision)

Pièces : `heros/final/planche-heros-bureau.png`, `heros/final/planche-heros-mobile.png`, `heros/final/heros.json`
(ligne 460 : `"paires_proches": []`) et `revue-collection/controle-final/d01.json` à `d15.json`
(`controle-gabarit.mjs` relancé sur les builds révisés).

### Vérifié

- **d01 / d13 : résolu.** Sur les deux planches, d13 ouvre sur le formulaire d'inscription repreneur dans l'aplat
  bicolore encre et violet, d01 sur le registre clair pleine largeur. Réserve : sur la planche bureau, d13 garde trois
  lignes du registre en bas à gauche du premier écran (la revue le voulait sous le pli). Le titrage mono reste commun.
- **d06 / d11 : résolu.** d11 n'a plus de portrait au premier écran, son H1 est « À Namur, une transmission en cinq
  temps, du premier contact au closing » ; d06 garde la mosaïque. Seul le fond sombre reste commun.
- **d10 / d15 : résolu.** Sur la planche bureau, l'arche-portrait de d15 occupe la plus grande partie de la hauteur
  sous l'en-tête (estimation à l'œil, environ les deux tiers) ; d10 reste un document typographique annoté.
- Visage de David Franeau : 3 premiers écrans (d05, d06, d15), au plafond de la règle 8.
- **Contrôle technique : 0 FAIL sur les 15** (FAIL/WARN : d01 0/10, d02 0/7, d03 0/9, d04 0/0, d05 0/13, d06 0/4, d07 0/12, d08 0/9, d09 0/0, d10 0/3, d11 0/9, d12 0/5, d13 0/9, d14 0/5, d15 0/8). `controle-final/d13.json`, ligne 4 :
  `"fail": []` ; la sonde de d13 ne se perd plus à 1440.

### Restant

- **Méta-discours encore présent** (texte de `dist/`, hors scripts et styles ; l'outil ne le voit pas) :
  - d05 `/etudes-de-cas/` : « Le registre des opérations annoncées par le cabinet en 2026 (28) » ;
  - d07 `/expertises/transmission-familiale/` : « … les histoires publiées par le cabinet » ;
  - d10 accueil (visible sur les deux planches) : « Le registre des opérations publiées par le cabinet » ;
  - d12 `/etudes-de-cas/` : « Opérations publiées par le cabinet sur son site, sans date d'opération : le chiffre
    FUSACQ (23…) » ;
  - d14 accueil : « Sur ce site : 28 opérations publiées par le cabinet en 2026 ».
  Formule voisine, hors liste de la revue : « au registre du cabinet » (d07, d09, d13, d15).
- **Défaut commun 1 (b)** : `client/interdits.txt` ne contient ni « déclaré par le cabinet » ni « publiées par le
  cabinet ». Le « 0 FAIL » ne prouve donc rien sur le méta-discours.
- **Galerie (section 6)** : `directions.json` porte toujours 15 `profil` différents ; `fiche-metier.json` ligne 240
  dit encore « Inscription à une formation » ; les `parcours_secondaires` de d13 sont `['V2']`, sans V7.
- Aucun jury n'a renoté les gabarits après cette révision : les notes de la section 1 sont celles de la passe 3, sous
  le seuil strict de 7,2.
