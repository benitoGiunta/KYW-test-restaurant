# avocats-d01 « Fardes tirées » : jury, passe finale

Estimation, sans lien avec Awwwards. **Note du jury lui-même, à l'aveugle** : le workflow ne fournit pas d'outil Agent, donc
pas de critique neuf possible. Le juge n'a lu ni le code, ni DESIGN.md, ni les jurys précédents. Il a noté à partir des
captures et des mesures. Date : 23/12/2026. Serveur `serve.mjs dist --port 4501`, arrêté en fin de passe.

Preuves : `QA-final.md` et `.shots-avocats-d01-final/` (accueil, `/matieres/`, 404 de la racine du serveur), plus
des captures ciblées faites par le juge pour les 9 pages que l'agent captures n'avait pas couvertes : `matieres/famille/`, deux mémos, `exposer/`,
`honoraires/`, `contact/`, `avocats/`, `avocats/fauconval/` et `mentions/`. Elles sont prises à 1440, 390 et 360, en mouvement réduit,
et la page matière l'est aussi en mouvement normal (scratchpad `j/`, journaux `.logs/jury-d01-cap*.log`).

**L'idée, telle que le juge la lit :** un cabinet d'avocats qui ouvre son tiroir de dossiers suspendus. Chaque question
publiée est un dossier à onglet, et neuf cotes de couleur font changer de matière.

**Note stricte pondérée : 7,2** (0,4 × 7,0 Design + 0,3 × 7,3 Usabilité + 0,2 × 7,3 Créativité + 0,1 × 7,5 Contenu)
**Estimation jury : environ 8,3** (note stricte + 1,1)
**Bande, d'après l'estimation :** Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero` : un tiroir en plongée qui remplit l'écran, avec des onglets serif et neuf cotes de couleur. C'est une vraie signature, cohérente avec la palette nuit, ocre et couleurs de classeur. La même grammaire de fardes revient dans `d-02` (fiches valeurs « Cab. 01…04 »), dans les mémos (`j/d-1`, farde rose « FA 02 · Famille ») et sur la fiche avocat (`j/d-7`). Ce qui coûte des points : sous le hero, les compositions redeviennent courantes. `d-03` et `d-04` laissent de grands vides noirs (environ 200 px) entre les valeurs et « Qui répond ». La grille de l'équipe (`d-04`, `j/d-6`) fait sept cartes serrées à légendes d'environ 10 px. `mentions/` est décalée sur une colonne vide (`j/d-8`). Au survol, les CTA ne font que glisser (`h-04`, `h-05`). |
| Usabilité (30 %) | 7,3 | « Exposer ma situation » reste dans le bandeau sur toutes les pages au bureau et dans une barre fixe « Appeler / Exposer » au mobile (`m-01…06`, `j/m-*`). « Aller au contenu » est le premier arrêt clavier (`keyboard.stops[0]`). Aucun focus invisible, axe à 0 sur les pages du gabarit, lien « ← Retour au tiroir » sur les mémos. Le formulaire est qualifiant et chaque champ a son libellé (`j/d-3`). Ce qui coûte des points : les onglets du fond sont tronqués (« BV 19 Vous êtes victime d'un trou… ») et, au survol, le titre est remplacé par « SITE DU CABINET ↗ » (`h-01`), si bien que le titre complet n'est lisible nulle part au bureau. 64 des 107 dossiers renvoient vers le site du client (audit WARN 1). En mouvement réduit, la liste des matières est abîmée (correction 2). |
| Créativité (20 %) | 7,3 | La métaphore du tiroir de fardes porte le contenu le plus fort du client (ses questions publiées). Elle n'est pas décorative : elle classe, filtre et ouvre les pages. Elle ne vit pourtant que sur le hero et les pages matière. Le reste du parcours (valeurs, équipe, honoraires, contact) est un site de cabinet soigné, sans idée propre. |
| Contenu (10 %) | 7,5 | Le contenu est réel et dense : 43 extraits, 9 matières avec situations « C'est mon cas » et avocats de la matière (`j/d-0`), barème proportionnel, frais et indemnité de procédure (`j/d-4`), fiches avocats avec année d'inscription, parcours et publications (`j/d-7`). Les données d'exemple sont marquées (« Formulaire d'exemple », « Exemple » sur les étapes et les documents à apporter, `j/d-3`). Manquent la RC professionnelle dans les mentions, la durée et le coût du premier rendez-vous, ainsi que le parking et l'accès PMR sur la page contact. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 7,0 | Un h1 par page, des titres de page propres (« Contact et accès \| HEGER Association d'avocats »). Le mémo `bv-comment-mettre-fin-a-un-bail-de-courte-duree` n'a pas le suffixe de marque. Pas de robots.txt ni de sitemap au niveau du site (WARN 2 et 3, sans incidence ici : `noindex` sur toutes les pages, voulu). |
| Animations / transitions | 7,0 | Le tiroir 3D change de matière, des cadres de transition apparaissent (`d-90-a…c`, `d-91`, `d-92`), aucun mouvement au repos. Le survol est une simple translation sur 5 cibles primaires sur 7 (report `hover.targets`). |
| Accessibilité | 7,5 | axe serious à 0 (accueil, matières), lien d'évitement, focus visible à 0 défaut. La seule violation de contraste (4,36:1) est sur la 404 de la racine du serveur, pas sur celle du gabarit. Le repli en mouvement réduit est défectueux (correction 2). |
| WPO | 8,5 | LCP mobile 996 ms (accueil) et 920 ms (matières), CLS 0, 60 fps rapportés, page la plus lourde d'environ 187 Ko. |
| Responsive | 7,0 | Le tiroir devient une pile verticale au mobile et les cotes une bande qui défile (`m-01`, `m-02`). `scrollWidth - innerWidth` = 0 à 360 et 390 sur les 10 pages, et 0 élément de `main` hors écran, sauf sur `matieres/famille/` en mouvement réduit : 30 titres `dossier__titre` vont jusqu'à 460–560 px. |
| Markup / métadonnées | 7,0 | `noindex`, la mention « Maquette KYW, certaines données sont illustratives » et le pied KYW sont présents sur les 10 pages contrôlées. |

## Lecture étalon (stripe.press, `desktop-haut`) : **proche**

Planche `scratchpad/etalon-d01.png` (hero d01 à gauche, Stripe Press à droite). La composition tient la comparaison :
la collection occupe la largeur, elle est vue de biais, et c'est l'onglet qui porte le titre, comme le demande
`a_egaler`. Le gabarit reste en dessous sur deux points. D'abord la matière : les fardes sont un aplat ocre uniforme à
léger dégradé, alors que chaque dos Stripe a sa texture, sa couleur et sa lumière. Ensuite l'interface : le bandeau,
le h1 de deux lignes et la barre de cotes prennent environ 45 % de la hauteur, contre un fin bandeau mono chez Stripe.
Les onglets du fond tronqués ajoutent du bruit là où Stripe garde des titres entiers.

## Lecture métier (V2 « exposer sa situation », essentiel)

- **Trouvable en 3 s, à 1 clic de chaque page** : oui. Le bouton jaune « Exposer ma situation » est en haut à droite
  des 10 pages au bureau, et la barre fixe « Appeler / Exposer ma situation » est présente au mobile. La 404 du gabarit contient le lien.
- **Formulaire qualifiant** : particulier ou entreprise, matière, urgence, date d'audience, partie adverse (conflit
  d'intérêts), assurance protection juridique, avertissement de secret professionnel. Conforme aux preuves V2.
- **Contenus obligatoires** :
  - Matières : présentes.
  - Avocats : présents (statut, année, matières, parcours, publications ; les langues ne sont pas affichées).
  - Honoraires : présents (taux, barème, forfaits, abonnement, frais, TVA 21 %, indemnité de procédure, protection juridique, Ordre).
  - Premier rendez-vous : présent en partie (3 étapes et documents marqués « Exemple » ; la durée et le coût ne sont pas annoncés).
  - Contact : présent (plan en lien ; parking et PMR absents).
  - Mentions déontologiques : présentes (SRL, BCE, barreau, règles AVOCATS.BE, confidentialité), sauf la RC professionnelle.
- **Données d'exemple marquées là où elles s'affichent** : oui (formulaire, étapes, liste « À apporter »).

## Vérification des corrections de `REVUE-COLLECTION.md` pour d01

| Demande | État | Preuve |
|---|---|---|
| F1 · contenu : retirer les compteurs « 30 + », « 90 + », « 15 + », « 44 + » | **fait** | `home/d-02`, `d-03` : quatre fiches Excellence, Exigence, Expertise, Performance, sans aucun chiffre en vedette. `grep -rlE "30 ans\|90 ann\|44 cabinets\|650 cabinets\|27 villes\|(15\|30\|44\|90) ?\+"` sur `dist/gabarits/avocats-d01` donne 0 fichier. |
| Garder les quatre valeurs en texte | **fait** | `fiche__n` de l'accueil : Excellence, Exigence, Expertise, Performance. |
| « 15 pôles de compétence » sans « + », dans le texte | **fait** | Fiche Expertise : « 15 pôles de compétence, dont assurances et responsabilités, construction, droit médical, chasse, famille ». |
| « Membre fondateur du réseau Eurojuris » sans les nombres | **fait** | Paragraphe du cabinet : « Membre fondateur du réseau Eurojuris. », sans 44, 27 ni 650. |
| Défaut commun 1 : « plus de 30 ans / 90 années » | **fait** | Le même grep donne 0. |
| Défaut commun 2 : « Droit Pénal Finacier » | **fait** | `matieres/penal/` affiche « Pénal Financier ». « Finacier » ne reste que dans l'URL du site client, qui n'est pas affichée. |
| Défaut commun 3 : durée, coût et visio du premier rendez-vous non inventés | **fait** | Aucune valeur inventée. Le mode affiché est « au cabinet », conforme à `modes`. |

## Corrections, les plus rentables d'abord

1. **F2 · design** : accueil `d-03` et `d-04`. Il y a environ 200 px de vide noir entre les fiches valeurs et « Qui répond », et
   la grille de l'équipe fait sept cartes serrées à légendes d'environ 10 px (`d-04`, `j/d-6`). Il faut resserrer le rythme
   vertical d'environ 40 % et tirer l'équipe dans le système de fardes (cote d'onglet « Av. 01… », légende à 13 px au moins, au plus
   quatre cartes par rangée à 1440). C'est le saut le plus visible entre le hero et le reste.
2. **F2 · usabilité / technique** : mouvement réduit, `matieres/famille/` (`j/d-0`, `j/m-0`, `j/zoom-fa.png`). Sur les 13
   dossiers du fond (FA 08 à 20), `dossier__etat` (13×4 px) se superpose à la cote et forme un « F▢ » illisible. Au mobile,
   les titres sont coupés net au bord droit, sans points de suspension (30 `dossier__titre` vont jusqu'à 460–560 px à 390). En
   mouvement normal, le rendu est propre (`j/fam.png`). Le marqueur doit être placé ou masqué dans le repli à plat, et les
   titres doivent passer à la ligne.
3. **F2 · usabilité** : hero (`h-01`). Les onglets du fond sont tronqués et, au survol, leur titre est remplacé par
   « SITE DU CABINET ↗ », si bien que le titre complet n'est jamais lisible au bureau. Il faut afficher le titre entier au
   survol et au focus, avec le badge à côté et non à la place.
4. **F3 · design** : survol des CTA primaires (`h-04` « Voir le calcul des honoraires », `h-05` « Exposer ma
   situation ») et des cartes portrait (`h-03`), limité à une translation de 2 à 3 px. Il faut un remplissage ou une
   inversion franche sur les CTA.
5. **F3 · contenu** : `mentions/`, ajouter la ligne d'assurance RC professionnelle, ou « à préciser par le
   cabinet » si elle n'est pas prouvée. Premier rendez-vous : afficher « durée et coût : à préciser par le cabinet ».
   Contact : « parking, accès PMR : à préciser ». Ne jamais mettre de valeur nue.
6. **F3 · design** : `mentions/` (`j/d-8`), le texte est décalé sur une colonne vide à gauche du h1. Il faut l'aligner sur la
   grille des autres pages.
7. **F3 · technique** : titre du mémo `bv-comment-mettre-fin-a-un-bail-de-courte-duree`, ajouter le suffixe
   « | HEGER Association d'avocats », comme sur les autres mémos.

## Mesures

LCP mobile 996 ms et CLS 0 (accueil), fps 60 et 60 (plancher en rendu logiciel), axe serious 0 (gabarit),
débordement 0 sur 10 pages à 360 et 390 (sauf le repli en mouvement réduit de `matieres/famille/`, 30 titres
hors cadre), `noHoverChange` 0, `colorOnly` 0, `idleMotion` false. Audit : 0 FAIL, 3 WARN.
Non noté : le ressenti du mouvement 3D du tiroir.

## Verdict : **ACCEPTE**

Estimation jury d'environ 8,3, au-dessus du seuil de 8. Étalon `proche`. 0 F0, 0 F1. La correction F1 de la revue de collection est
faite et vérifiée. Les points 1 à 3 (F2) restent à traiter si une révision de finition a lieu.
