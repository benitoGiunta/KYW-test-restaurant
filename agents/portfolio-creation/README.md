# agent-portfolio-creation (v3, 25/12/2026)

Paquet autonome et extractible qui produit une **collection de N gabarits originaux** (15 par défaut) pour un corps
de métier : sites de référence collectés et évalués, regroupés en directions réellement différentes, construits sur
les données **vérifiées** d'un client de référence et sur un socle commun, jugés par un critique indépendant dont le
verdict est **calculé**, puis revus en collection.

La v3 répond aux retours du propriétaire sur les 15 gabarits d'`entreprise-generale-v2` (`data/retours-eg-v2/RETOURS.md`),
ramenés à douze règles de lecture **R1 à R12**, opposables à chaque étape : `REGLES-V3.md`. Elle intègre aussi les
leçons des runs consultants-gestion et entreprise-generale-v2 (`agents/lecons/portfolio-*.md`, en-têtes « Intégré à la
v3 ») et les amendements proposés par leurs jurys (`data/retours-eg-v2/amendements-runs-v2.md`). La v2 (réponse à la
revue des 60 gabarits de la v1, `data/revue-portfolios/RAPPORT.md`) reste dans l'historique git (eea9473e7, 1619a324f) ;
toutes ses garanties sont conservées. Interfaces partagées avec les scripts de contrôle, le socle commun et la galerie :
`CONTRAT-V2.md` (§ « Version 3 » pour les ajouts).

## Ce qui change par rapport à la v2, et pourquoi

| Retour sur EG v2 (`RETOURS.md`) | Changement v3 |
| --- | --- |
| Les services ne ressortent pas : le concept (un cas, une matière, l'annexe, l'avant-après) prend la place de l'entrée par service (d01-d06, d09, d10, d15) | **R1** : bloc `v3.services` de chaque cahier (écran 1 ou 2, catégories couvrant tous les segments démontrables, façon dont le concept retombe sur la liste), FAIL de matrice sinon ; `Services.astro` au socle commun ; critique des directions `A_REPRENDRE` si le concept remplace l'entrée par service ; contrôles `accueil-liens-services` et `nav-sans-services` ; grille du critique `services_visibles` → **F1 calculé** |
| Trop de texte, hiérarchie plate : numéros de carte, compteurs, libellés, redites (d01, d03, d06, d09, d11, d15) | **R2** chiffrée (premier écran ≤ 3 images, ≤ 2 niveaux de titre, 1 h1, 1 + 1 CTA, rien sous 14 px) dans 04, 06, 06b ; contrôles `premier-ecran-images`, `premier-ecran-titres`, `premier-ecran-petit-texte`, `h1-multiple`, `numeros-decoratifs`, `compteur-decoratif` |
| Credo énoncé et répété (d05, d09, d10) | **R3** : `v3.signature` (une place majeure + échos), procédé ≤ 2 fois par page (assertion de matrice), critique et jury |
| Interactions sans bénéfice ou mal placées (d01, d08, d09, d12, d14) | **R4** : `v3.interactions` (information révélée, déclencheur et visuel ensemble à 1440×900 et 1366×768), avance automatique 4-6 s des sélecteurs ; grille `interaction_utile` ; planche 1366×768 au jury |
| Récits de chantier en grille 2×2, déroulé sans appel (d09, d15) | **R5** : `Sequence.astro` (cadre collant ≥ 900 px, images superposées, annotation par étape) et `Deroule.astro` (appel sur l'étape de premier échange) au socle commun |
| Pages intérieures sans structure (d03, d09, d15) | **R6** : pages `services/[id]` et `realisations/[slug]` du socle commun dans l'ordre des sections ; règle 3 de 06b ; grille `pages_structurees` → **F1 calculé** |
| Galeries et registres illisibles (d03, d11, d15) | **R7** : `RangeeRealisations.astro` (scroll-snap, Précédent / Suivant, cartes entières) et registre `realisations/` (colonnes, filtre par service) |
| Finition amateur, sites « crus » (d06, d10, d12, d15) | **R8** : relief et sections distinctes exigés dès le cahier et en fin de phase 2 ; « site cru » = F1 design ; grille `finition_pro` → **F1 calculé** |
| Téléphone sur 4 lignes (d01) | **R9** : `a[href^="tel:"]` insécable au socle commun ; contrôle `tel-coupe` en **FAIL** |
| Tout sur l'annexe et le garage, tout sur un cas (d02, d04) | **R10** : `v3.segments_montres` ≥ 2, segment principal ≤ N/3 de la collection (matrice) ; revue de collection « aucun segment dominant » |
| « Pignon bâché », croquis, libellés descriptifs (d09, d10) | **R11** dans 06 et 06b, jury |
| Lecture difficile : on s'y perd (d03, d11) | **R12** : test de lecture en 5 s du critique (`lecture_5s`) ; chaque réponse qui demande un effort devient un **F1 usabilité calculé** par le workflow |
| Méta-discours sur l'origine des chiffres (14 gabarits consultants sur 15), formules de communiqué, compteurs faux, défauts du socle corrigés 15 fois | contrôles `meta-discours` et `formule-communique` ; charte de véracité élargie (06) ; socle commun corrigé une fois (404, pied en bas, menu mobile, formulaire replié et sans réception simulée, horaires sans jour inventé, chargeur) ; élagage `scripts/elaguer-dist.sh` au build, à la révision et à la clôture |

Référence positive transmise aux directions et aux critiques : d07 « Maison en coupe » (le concept distribue les
services). Contre-exemples nommés : d03, d11, d12.

## Ce qui avait changé par rapport à la v1 (v2, conservé)

| Constat de la revue (v1) | Changement v2 |
| --- | --- |
| G01, G02 : les trous du dossier étaient comblés par des faits inventés marqués « exemple » ; notes de travail affichées (« à confirmer », 57 badges par page) | **Charte de véracité** (`roles/06-gabarit.md`, rappelée dans 04, 07, 09) : un champ `null` fait disparaître le bloc ; liste de ce qui ne s'invente jamais ; lexique interdit hors pied KYW. Règle « une donnée, un drapeau » et `donnees_exemple_necessaires` supprimés ; `donnees_consommees` vérifié par script ; seul texte de démonstration : `exemples.json`, sans fait |
| G04 : données recopiées brutes (coquilles, phrases tronquées, phrase interdite dans 5 gabarits, forfaits incohérents) | **Étape 1b** `roles/01b-verification-donnees.md` (opus high) : relecture mot à mot contre le site, `donnees.json` normalisé, `VERIFICATION.md`, `interdits.txt`, `exemples.json`, `a-demander-au-client.md` |
| G03 : directions et segments que le client ne peut pas montrer | `segments[].demontrable` calculé en 1b ; segment principal démontrable seulement ; critique `A_REMPLACER` automatique si un champ consommé est null ou l'offre absente |
| G08, G23 : photos hors sujet, floues, agrandies, chantiers en cours « terminés » ; initiales à la place des portraits | **Étape 1c** `roles/01c-imagerie.md` : `actifs.json` (sujet vu, chantier, phase, netteté mesurée par sharp, cadre, largeur max, visage) et recadrages ; direction « patron/équipe » seulement avec un portrait réel |
| G07 : défauts mesurables jamais mesurés (captures limitées à 3 pages, haiku qui déclare « ok ») | `scripts/capture-gabarit.mjs` + `scripts/controle-gabarit.mjs` (chantier A) : **0 FAIL exigé** en fin de QA, de révision, avant verdict et à la clôture ; plus aucun haiku ne juge une capture |
| G06 : 107 jurys sur 114 auto-notés, offset + 1,1, étalon « proche » 98 fois, ACCEPTE qui ferme les F2, pas de boucle après la revue | **Jury en trois appels** : `preuves` (sonnet medium, aucune note), `critique` (agent neuf, autre modèle que le constructeur, planches et mesures seulement), étalon noté à l'aveugle ; **verdict calculé** par le workflow ; passe de finition F2 ; rejury après la revue de collection, clôture bloquée tant qu'un F0/F1 reste |
| G09 : collection qui se lit comme un seul site décliné | Matrice de diversité vue (chantier d'ouverture, fond perçu, accent, type de héros, sujet du premier écran, blocs pauvres) **assertée par script** (`outils/matrice-diversite.py`) ; barrière « planche des heros » avant tout jury |
| G10 : pages intérieures pauvres ou copiées de l'accueil | `pages_interieures` dans chaque cahier ; **phase 2b** `roles/06b-pages-interieures.md` (opus high) ; arborescence minimale dans la fiche |
| G11-G14, G17, G21, G22 : en-tête mobile, typographie, images, formulaires, moteur, SEO refaits (mal) gabarit par gabarit | **Socle commun** `gabarits/_socle-portfolio/` (chantier B) copié par l'étape socle (`roles/05b-socle.md`) ; un gabarit change l'apparence, pas les garanties ; formulaire piloté par `parcours[].formulaire` |
| G15, G16, G18 : signatures fragiles, premier écran sans métier ni ville, retours au générique | Règle de premier écran commune, signature lisible sur image fixe et épinglage ≤ 150 vh (04, 06), liste anti-générique (06) |
| G19 : galerie aux libellés faux, pitchs de cahier | `libelle_court` (segments, parcours), `pitch_galerie` (≤ 18 mots), `profil` ; aperçus recapturés à la clôture ; galerie lue par `scripts/portfolio.mjs` (chantier D) |
| G20 : leçons jamais relues, défauts de socle corrigés 15 fois, rôle 06 en catalogue de micro-règles, ports partagés, publication refusée au sous-agent | Chaque appel lit `agents/lecons/portfolio-<rôle>.md` (dédoublonnés) ; agent **défauts communs** après 3 jurys ; 06 réécrit par phase ; ports dérivés du slug ; `data/portfolio-indicateurs.json` ; la clôture rend `pret_a_publier` et ne publie jamais |
| PR-015, PR-019, PR-025, PR-029 | 3 tours de critique des directions ; plus d'options passées à planche.py ; segments recalculés après 1b ; familles sans lien par S seul, composantes > 25 % scindées par script |

Choix conservés : un client de référence par collection (sa matière limite la collection : le choix 01a pèse la
matière réelle) ; des directions taillées pour des profils du métier.

## Paramètres (`args` du workflow)

| Clé | Défaut | Rôle |
| --- | --- | --- |
| `metier` | obligatoire | libellé du corps de métier |
| `slug` | obligatoire | slug de la collection, sert aux chemins ; une seconde collection du même métier prend un slug distinct (`entreprise-generale-v2`) |
| `client` | ou `prospects` / `source_donnees` | `{ nom, site?, ville, dossier? }` : client de référence imposé |
| `prospects` | — | `{ depot: "/home/user/kyn-project-prospecting", ids: [34, 35, 36] }` : ids de propositions de lot (champ `id` de artefacts/propositions-lot/data.json, pas `lot_id` : L16–L18 = 34–36) parmi lesquelles 1a choisit le client |
| `source_donnees` | — | slug d'une collection existante dont on reprend fiche, client brut, collecte, évaluations et familles (copiés sans écraser, captures en lien symbolique) ; à combiner avec `phase: "verification"` |
| `nb_directions` | 15 | nombre de gabarits |
| `quota_independants` | 0.2 | part maximale de l'angle D dans la collecte |
| `cible_collecte` | 140 | sites bruts visés |
| `seuil_reference` | 7.5 | note minimale d'un site pour servir de signature |
| `seuil_strict` | 7.2 | **note stricte du critique** (0,4 D + 0,3 U + 0,2 C + 0,1 Ct, sans offset) exigée pour ACCEPTE ; remplace `seuil_jury` (ignoré s'il est passé) |
| `f2_max` | 2 | F2 de nature design ou usabilité tolérés à l'acceptation |
| `passes_max` | 3 | passes jury → révision par gabarit avant escalade |
| `tours_directions` | 3 | tours de critique des directions |
| `modele_critique` | `sonnet` | modèle du critique (différent du constructeur de la signature, opus) |
| `phase` | `cadrage` | reprise : `cadrage, client, verification, imagerie, collecte, evaluation, directions, socle, construction, interieures, heros, jury, collection, cloture` ; avec `source_donnees`, les sorties de vérification et d'imagerie de la source sont copiées seulement si ces phases ne tournent pas (départ à `directions` : tout est repris) |
| `jusqua` | `cloture` | dernière phase exécutée (ex. `directions` pour valider les cahiers avant de construire) |
| `ids` | tous | sous-ensemble de directions à (re)construire ou à juger ; sinon lu dans `directions.json` |
| `reprendre` | — | avec `phase: "directions"` : reprend seulement ces directions puis relance la critique (tour `tour_depart`, 2 par défaut) |
| `categorie_id` | — | id de la table `categorie` de la base de prospection, écrit dans la fiche à la clôture |
| `port_base` | dérivé du slug | premier port de la collection (40 ports : 2 par gabarit, 36-39 pour la collection) |
| `publier` | — | accepté pour compatibilité, sans effet : la session mère publie |
| `racine`, `lots` | — | dépôt de travail ; lots à évaluer si la collecte n'a pas tourné |

Reprise : une phase de départ réutilise ce que le dossier contient. Un agent d'inventaire (haiku low) liste les sorties
présentes ; `client`, `collecte` et `evaluation` sont sautées si leurs sorties existent et qu'elles ne sont pas la phase
de départ. `phase: "verification"` (ou `"directions"`) repart donc de la fiche, du client, de la collecte, des
évaluations et des familles présentes. Les ids des directions sont relus dans `directions.json` si `ids` manque.

## Flux

```
[Préparation : source_donnees, inventaire] ─► 0 Cadrage ─► 1 Client (1a choix ║ 1 dossier) ─► 1b Vérification ─►
1c Imagerie ─► 2 Collecte A ║ B ║ C ║ D ─► fusion ─► 3 Évaluation (lots en pipeline) ─► familles ─► 4 Directions ⟲
critique (3 tours, matrice par script) ─► 5 Socle ─► 6 Construction ─► 6b Intérieures ─► QA 0 FAIL (pipeline par
gabarit) ─► 6c Planche des heros ─► corrections ─► 7 Jury : 3 premiers ─► défauts communs ─► tous en pipeline
(preuves ─► critique ║ étalon ─► verdict calculé ─► révision ⟲ │ finition F2) ─► 8 Revue de collection ─►
révisions ─► rejury tant que F0/F1 ou note en baisse ─► contrôle ─► 9 Clôture (controle-gabarit sur tout, aperçus,
index, BILAN, indicateurs) ─► pret_a_publier
```

Barrières voulues : fusion de la collecte, planche des heros (elle compare tous les heros), les 3 premiers jurys
(l'agent défauts communs en a besoin), revue de collection. Tout le reste est en pipeline.

## Rôles, modèles et efforts

Règle : Haiku seulement pour l'exécution mécanique sans jugement (copie, inventaire, fusion, captures du choix
client) ; Sonnet pour appliquer une méthode définie et pour juger sur preuves ; Opus pour les décisions qui font la
qualité (cadrage, vérification des données, imagerie, directions, signature, pages intérieures, diversité, revue).

| # | Rôle | Modèle · effort | Instances | Pourquoi |
| --- | --- | --- | --- | --- |
| — | Préparation, inventaire | haiku · low | 1 + 1 | Copie et liste de fichiers |
| 0 | Cadrage (`00-cadrage.md`) | opus · high | 1 | Segments, parcours, formulaires, arborescence : tout en dépend |
| 1a | Choix du client (`01a-choix-client.md`) | haiku · low puis opus · high | 1 + 1 | Captures mécaniques ; choix pondéré sur la matière réelle |
| 1 | Dossier du client (`01-client-reference.md`) | sonnet · medium | 1 | Collecte factuelle cadrée |
| 1b | Vérification des données (`01b-verification-donnees.md`) | opus · high | 1 | Une relecture qui vaut pour N gabarits ; jugement fin (accords, cohérence des forfaits, voix) |
| 1c | Imagerie (`01c-imagerie.md`) | opus · high + sharp | 1 | Mesures par script, regard à la vue sur sujet, phase et cadre |
| 2 | Collecte (`02-collecte.md`) | sonnet · medium | 4 ║ | Recherche large ; quota de recherche partagé |
| 2b | Fusion | haiku · low | 1 | Dédoublonnage mécanique |
| 3a | Captures des références | sonnet · low | 1 par lot ║ | Vues vides ou voilées détectées par script, confirmées à la vue (haiku les déclarait « ok ») |
| 3b | Évaluation (`03-evaluation.md`) | sonnet · high | 1 par lot ║ | Regarder et noter selon une grille fermée |
| 3c | Familles | sonnet · medium | 1 | Calcul par script, contrôle sur vignettes |
| 4a | Directions (`04-directions.md`) | opus · xhigh | 1 | Décision créative centrale |
| 4b | Critique des directions (`05-critique-directions.md`) | sonnet · high | 1 par tour | Regard adversarial d'un autre modèle |
| 4c | Reprise des directions | opus · high | 1 par tour | Reprendre les cahiers visés |
| 5 | Socle du métier (`05b-socle.md`) | sonnet · high | 1 | Remplir un socle commun éprouvé : méthode définie, mais ses erreurs touchent N gabarits |
| 6a | Structure et voix (`06-gabarit.md` phase 1) | sonnet · high | 1 par gabarit ║ | Pages, contenu, réécriture dans la voix |
| 6b | Signature (phase 2) | opus · high | 1 par gabarit ║ | Là où se joue le niveau |
| 6c | Pages intérieures (`06b-pages-interieures.md`) | opus · high | 1 par gabarit ║ | Variantes de signature et contenu propre : première cause du plafond Design en v1 |
| 6d | QA (phase 3) | sonnet · medium | 1 à 2 par gabarit ║ | Ramener controle-gabarit à 0 FAIL |
| 6e | Planche des heros (`09b-planche-heros.md`) | opus · high | 1 à 2 | Jugement visuel comparatif |
| 6f | Correction de diversité (`08-revision.md`) | opus · high | 1 par gabarit désigné ║ | Changer un premier écran sans casser le système |
| 7a | Jury · preuves (`07-jury.md`) | sonnet · medium | 1 par passe ║ | Exécuter scripts et confronter aux données ; aucune note |
| 7b | Jury · critique (prompt dans `workflow.js`) | sonnet · high (`modele_critique`) | 1 par passe ║ | Agent neuf, autre modèle que le constructeur, preuves seules ; test de lecture en 5 s et grille v3, d'où le workflow tire des F1 (R1, R6, R8, R12) |
| 7c | Jury · étalon aveugle (prompt dans `workflow.js`) | sonnet · medium | 1 par passe ║ | Deux sites anonymes, Design et Créativité seulement |
| 7d | Défauts communs (`07b-defauts-communs.md`) | sonnet · high | 1 | Corriger le socle une fois, propager par script |
| 7e | Révision (`08-revision.md`) | opus · high si design ou créativité F0-F2, sinon sonnet · medium | 1 par passe ║ | Le modèle suit la nature des corrections |
| 7f | Finition F2 | sonnet · medium | 1 par gabarit accepté ║ | Les F2 ne restent plus ouverts après ACCEPTE |
| 8a | Revue de collection (`09-revue-collection.md`) | opus · xhigh | 1 | Seul agent qui voit les N gabarits ensemble |
| 8b | Révision finale et rejury | opus high ou sonnet medium, puis jury 7a-7c | 1 par cible ║ | Jusqu'à 0 F0/F1, note non en baisse (2 tours de plus au plus) |
| 8c | Contrôle final | sonnet · medium | 1 | Vérifie chaque paire et correction annoncée |
| 9a | Contrôle de collection | sonnet · low | 1 à 2 | Lancer controle-gabarit sur tout et lire les JSON |
| 9b | Clôture (`10-cloture.md`) | sonnet · medium | 1 | Bilan, indicateurs, index, commit ; jamais de publication |

Concurrence : 8 agents à la fois au plus (moteur de workflow).

## Données produites

- `data/portfolio-<slug>/` : `fiche-metier.json` (+ `demontrable`, `formulaire`, `libelle_court`, `arborescence`,
  `schema_org`, `categorie_id`), `client/` (`donnees-brut.json`, `donnees.json` normalisé, `VERIFICATION.md`,
  `interdits.txt`, `exemples.json`, `a-demander-au-client.md`, `actifs.json`, `IMAGERIE.md`, `photos/recadrages/`),
  collecte, lots, captures, évaluations, familles, `directions.json` (contrat v2 des cahiers), `DIRECTIONS.md`,
  `matrice-diversite.json`, `CRITIQUE-DIRECTIONS.md`, `heros/`, `DEFAUTS-COMMUNS.md`, `REVUE-COLLECTION.md`, `BILAN.md`.
- `gabarits/_socle-<slug>/` : socle du métier dérivé de `gabarits/_socle-portfolio/`.
- `gabarits/<slug>-<id>/` : le gabarit, `DESIGN.md`, `ETAT.md`, `FICHE.md`, `RAPPORT.md`, `apercu.png`, `qa/`
  (captures et `controle-*.json`), `jury/<passe>/` (`PREUVES.md`, `controle.json`, `planches/`, `CRITIQUE.md`,
  `aveugle/`), `JURY-<p>.md` (verdict calculé), `REVISION-*.md`, `FINITION.md`.
- `data/portfolio-indicateurs.json` : une entrée par collection (note stricte, F0/F1/F2 ouverts, FAIL, poids, passes,
  coût en agents et jetons de sortie) pour comparer les versions de l'agent.

## Lancer

```
Workflow({ scriptPath: "agents/portfolio-creation/workflow.js",
           args: { metier: "consultance de gestion", slug: "consultants-gestion",
                   prospects: { depot: "/home/user/kyn-project-prospecting", ids: [34, 35, 36] }, categorie_id: 21 } })
```

Seconde collection d'un métier déjà traité, en repartant des données vérifiées à neuf :

```
args: { metier: "entreprise générale", slug: "entreprise-generale-v2", source_donnees: "entreprise-generale",
        phase: "verification", categorie_id: 1 }
```

**Collection v3 d'entreprise générale**, sur les données vérifiées de la v2 (fiche, client normalisé, vérification,
exemples, interdits, actifs et recadrages, collecte, lots, évaluations, familles ; captures en lien symbolique), en
repartant des directions :

```
Workflow({ scriptPath: "agents/portfolio-creation/workflow.js",
           args: { metier: "entreprise générale", slug: "entreprise-generale-v3",
                   source_donnees: "entreprise-generale-v2", phase: "directions", categorie_id: 1 } })
```

La préparation copie `data/portfolio-entreprise-generale-v2/` vers `data/portfolio-entreprise-generale-v3/` sans rien
écraser (jamais `directions.json`, `matrice-diversite.json`, critiques, `heros/`, défauts communs, revue ni bilan),
fixe le slug de la fiche, puis l'inventaire vérifie `client/VERIFICATION.md`, `client/actifs.json` et `familles.json`
(le run s'arrête s'ils manquent). Client, vérification, imagerie, collecte et évaluation ne tournent pas. Pour valider
les cahiers avant de construire : ajouter `jusqua: "directions"`, puis relancer avec `phase: "socle"`.

Deux collections peuvent tourner en même temps : ports, dossiers et journaux dépendent du slug. Reprise après
interruption : `resumeFromRunId` (même script, mêmes `args`), ou `phase` et `ids`. Chaque agent écrit son état sur
disque (`ETAT.md`) et ne refait pas ce qui existe. Avant le lancement : vérifier l'utilisation du compte et le quota de
recherche web (200 requêtes par tour ; les 4 collecteurs en prennent 45 chacun au plus).

## Publication

Le workflow ne publie pas. La clôture commite sur la branche de travail et rend `pret_a_publier` ; la session mère
vérifie le diff (`dist/gabarits/<slug>-*/`, `dist/portfolio/`, `dist/index.html` seulement) puis lance
`scripts/publier.sh "Collection <slug>"` (une publication par collection), et prévient la super-orchestratrice pour
l'artefact « Couverture des CDM ». URL : hub `/portfolio/`, page du métier `/portfolio/<slug>/`, gabarits
`/gabarits/<slug>-<id>/`, manifeste `/portfolio/cdm.json`.

## Dépendances (extraire le paquet ailleurs)

- Skills `awwwards` et `jury` dans `.claude/skills/` (`hallmark` en option).
- Scripts : `capture-site.mjs`, `planche.py`, `build-site.mjs`, `q.sh`, et ceux du contrat v2 : `serve-gabarit.sh`,
  `capture-gabarit.mjs`, `controle-gabarit.mjs`, `planche-heros.mjs`, `scan-brouillon.py --gabarit`, `portfolio.mjs`.
- Socle commun `gabarits/_socle-portfolio/` et pied de marque `packages/kyw-footer`.
- `agents/portfolio-creation/outils/matrice-diversite.py` (Python 3, sans dépendance ; contrat v3 si `directions.json`
  porte `"version": "v3"`) ; `scripts/elaguer-dist.sh` ; `sharp` (Node) et PIL (Python).
- Règles de sobriété `agents/sobriete.md` (sinon les prompts gardent leurs plafonds).

## Suivi

Le workflow affiche ses phases ; la session qui le lance publie l'artefact de suivi commun (règle
`agents/REGLE-SUIVI.md` du dépôt KYN-project-prospecting) : un item par gabarit, sous-items = étapes, passes de jury et
verdict calculé.
