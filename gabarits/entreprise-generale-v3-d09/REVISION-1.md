# Révision p1 · d09 « Triptyque » (26/12/2026)

Entrée : verdict calculé `JURY-1.md` (A_REVISER, note stricte 6,45), `jury/p1/PREUVES.md`, `jury/p1/CRITIQUE.md`.
Contrôle final : `qa/controle-revision.json`, **0 FAIL**, 23 WARN (page-pauvre 15, cliche-metier 8). Avant : 0 FAIL, 23 WARN.

## Arbitrages
- **H1** (F1 n° 15 contre la consigne du cahier « h1 exact ») : F1 d'abord. Le h1 devient « Entreprise générale à Malonne,
  Namur et environs ». La zone vient de `donnees.json` : provinces de Namur et de Hainaut, Brabant wallon.
- **Séquence de l'accueil** (F2 n° 19, finir sur une vue achevée) contre la consigne du cahier « séquence annexe-07, 06,
  02, 03, 04 » : la consigne l'emporte, l'annexe reste. L'annexe n'a aucune vue finie au dossier. Ses annotations ne
  parlent plus de menuiseries en attente ni d'abords « traités ensuite » (F3 n° 9).
- **Élargissement du volet au survol** (F3 n° 29, noms voisins sur deux lignes) : le cahier fixe 1 → 1,7. Non modifié.
- **Déroulé identique sur les six pages service** (F2 n° 26) contre R6, qui exige un déroulé par page service : le
  déroulé reste. `donnees.json` n'a qu'une `methode`, commune à tous les services. Des étapes propres à chaque service
  ont été ajoutées à `a-demander-au-client.md`.
- **« Copier ma demande »** (F2 n° 23) : le formulaire est un composant du socle, et une version maison est interdite.
  Après envoi, le récapitulatif de la demande (`formulaire__resume`) et le téléphone sont déjà à l'écran. Non fait.
- **Projet en « besoin, contrainte, solution, résultat »** (F1 n° 18) : ces données manquent (une phrase par chantier).
  Rien n'est inventé. La fiche garde « Le projet » et « Les travaux réalisés », et les étapes disent maintenant le
  geste technique. La demande est ajoutée à `data/portfolio-entreprise-generale-v3/client/a-demander-au-client.md`.

## Corrections

| # | Niv. | Correction | Statut | Preuve |
|---|---|---|---|---|
| 1 | F0 | « Vérifiable sur KBO Public Search. » | fait : la mention est retirée, la phrase BCE résumée (« Accès à la profession enregistré à la BCE pour ces travaux : … ») et sortie des petits caractères | grep dans dist : 0 |
| 2, 13 | F1 | Débordement à 1024, h1 rogné | fait : diptyque en 1fr/1fr de 900 à 1199 px, h1 en `clamp(2rem, .75rem + 2.6vw, 3.25rem)` avec `overflow-wrap` | scrollWidth = 1024 sur renovation, exterieur, interieur, toiture-facade, construction-neuve, batiment-en-pierre, maison-brique ; idem à 1100 et 1440 |
| 3, 12 | F1/F0 | Séquence sur des vues qui ne sont pas des phases | fait : une séquence seulement avec ≥ 3 vues « Avant travaux » ou « Pendant le chantier ». Sinon grille, titrée « La pièce sous plusieurs angles » pour l'intérieur et la rénovation. Titre de la séquence : « Le chantier, étape par étape » | salle de bain : h2 = Le projet, Les travaux réalisés, La pièce sous plusieurs angles… ; combles : grille |
| 4 | F1 | « Baignoire » sur le meuble vasque | fait : plus de titre tiré du sujet sur la fiche salle de bain, qui passe en grille. Redite « sol en panneaux bruts » supprimée | capture `sdb.png` |
| 5 | F1 | Photos floues en grand | fait : `estFloue` lit `nettete` dans actifs.json, que le chargeur du socle ne garde pas. Avec ≥ 2 vues nettes, les floues sont écartées (neuf-05, sanitaire-06, annexe-01, annexe-08, terrasse-01). Combles (4 floues) : pas de photo dans le diptyque, grille en petit format (≤ 300 px, plafonnée à `largeur_max`) | combles : img à 300 px (avant : 839 px dans le diptyque) |
| 6 | F2 | Légendes descriptives (R11) | fait : table `ETAPES` (le geste technique, tiré des sujets et de TRAVAUX) pour l'annexe, la maison brique, le bâtiment en pierre et le garage-piscine. Légendes de galerie réduites à deux gestes (caniveau à grille, membrane drainante) | garage : Terrassement et implantation, Les fondations, La dalle, Les murs en blocs, La piscine terminée |
| 7, 24a | F3/F2 | Volet Aménager voilé | fait : niveaux relevés sur la première photo (contrast 1,14, saturate 1,1). Photo gardée : `photo_ouverture` de la matrice de diversité | capture `accueil-1440.png` |
| 24b | F2 | Héros de /services/interieur/ mal cadré | fait : sanitaire-05 (pièce entière, nette) remplace sanitaire-04 | build |
| 8, 14 | F1 | 404 | fait : titre « Page introuvable », les trois volets en photo avec leurs services liés, liste répétée supprimée, deux sorties (devis, accueil) | capture `404.png`, h1 = « Page introuvable » |
| 9 | F3 | « les abords se traitent ensuite » | fait | index.astro |
| 10, 16 | F3/F1 | Rangées presque vides, vide à 1440 | fait : une ou deux cartes prennent toute la largeur (2 colonnes en 3:2, 1 carte en 21:9). Fiches : « Des travaux proches » complété par le même domaine. Pages service : photo nette du service à côté de « Pour quels projets », jamais la couverture d'une carte montrée plus bas | extensions : 2 cartes sur la largeur, photo à droite de la liste |
| 11 | F3 | page-pauvre | non fait : données limitées, demandes ajoutées au client. Les 8 « devis gratuit » sont un fait du dossier | contrôle : 15 WARN, aucun FAIL |
| 15 | F1 | H1 sans Namur | fait (voir Arbitrages) | h1 mesuré à 1440 |
| 17 | F1 | Filtre sur tout le premier écran | fait : une rangée de puces « Tous » + 6 services (94 px de haut), tête resserrée, cartes en 3:2 sur la page | 1440×900 : bas de la première rangée à 881 px, avant comme après un filtre (avant : 1186) |
| 18 | F1 | Projet en une ligne, légendes | en partie : légendes et étapes réécrites. Récit non fait, faute de données (voir Arbitrages) | garage-et-piscine |
| 19 | F2 | Séquence finie sans menuiseries | non fait : la consigne du cahier l'emporte (voir Arbitrages). Annotations corrigées | — |
| 20 | F2 | Étapes de séquence trop hautes | fait : 62 → 46 svh par étape | base.css |
| 21 | F2 | Bande de volets morte (contact) | fait : bande retirée. Le type de travaux est toujours prérempli par `?service=` | contact.astro |
| 22 | F2 | Contact sans relief | fait : fond de section, formulaire sur panneau crème, colonne aubergine avec photo (neuf-08) | `contact.png` ; envoi encore sous le pli à 1440×900 (bas à 1207 px) |
| 23 | F2 | Copier ma demande | non fait (socle, voir Arbitrages) | — |
| 25 | F2 | « Déjà réalisé » hors domaine | fait : d'abord les chantiers dont c'est le service principal (`serviceDe`), puis ceux qui en montrent une part | build |
| 26 | F2 | Même déroulé, mention BCE | mention résumée. Déroulé gardé (R6, donnée commune) | — |
| 27 | F2 | Triptyque absent des pages service | non fait : coût, et la page garde le volet de catégorie du diptyque | — |
| 28 | F2 | 390 : Rénover après le deuxième écran | fait : photos des volets à 22 svh (min 150 px) | 390 : haut des volets à 345 / 735 / 1151 px (troisième volet dans le deuxième écran, qui finit à 1688 px) |
| 29 | F3 | Noms sur deux lignes au survol | non fait (cahier) | — |
| 30 | F3 | Nom et numéro de l'en-tête petits | non fait (F3, coût de recalage de la bande à 1280×720) | — |
| 31 | F3 | Redite des coordonnées, phrase mécanique | fait : adresse retirée de la colonne contact. Chapeau /services/ réécrit | — |
| 32 | F1 | R6 structure | traité par n° 3, 10, 16 et 17 : sections distinctes, grille ou séquence justifiée, photo près de la liste | — |
| 33 | F1 | R8 site cru | traité par n° 8, 14 et 22 (404, contact en relief, rangées pleines) | — |
| 34 | F2 | R4 interaction sans bénéfice | traité par n° 17 et 21 : filtre en une rangée, bande morte retirée | — |

Phrases copiées : la fiche annexe-brique-foncee reprenait les 5 annotations de l'accueil. Elle n'en garde que les titres
(WARN disparu).

Captures : `/tmp/claude-0/s/467410499116/scratchpad/entreprise-generale-v3-d09-r1/` (temporaire).
