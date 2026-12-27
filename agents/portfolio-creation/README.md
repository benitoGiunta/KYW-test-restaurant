# agent-portfolio-creation (v5.1, 27/12/2026)

**Ce que fait l'agent, en 5 lignes**
1. Il produit, pour un corps de métier (CDM), une **collection de N gabarits de site originaux** (15 par défaut).
2. Il part d'un client de référence réel (choisi parmi des prospects), dont il vérifie mot à mot les données et les photos.
3. Il collecte et note ~140 sites du métier, en tire N directions vraiment différentes, critiquées puis assertées par script.
4. Il construit chaque gabarit sur un socle commun éprouvé dont il ne modifie pas les composants communs, le contrôle par script en mode strict (0 FAIL, toute correction prouvée) et le fait juger par un critique indépendant (verdict calculé, révisions qui ne défont ni la signature ni les décisions du propriétaire), puis en retire les tics d'IA sans changer sa direction artistique (anti-slop, v5.1).
5. Il revoit la collection entière, la clôt (bilan, indicateurs, index) et rend `pret_a_publier` ; il ne publie jamais.

Règles opposables à chaque étape : `REGLES.md` (R1 à R12 tirées des retours sur EG v2, G01 à G14 tirées des retours sur
EG v3 avec G05 refusée, H01 à H11 tirées de la revue complète des 15 sites EG v3, qui absorbent les G équivalentes ;
v5.1 : garde-fous du chantier anti-slop des restaurants, `data/retours-antislop/REPONSE-KYWG.md`).
Décisions du propriétaire sur la collection : `data/portfolio-<slug>/DECISIONS.md` (créé vide par le workflow, lu par
la construction, la révision et le jury ; une révision ne le défait jamais). Interfaces partagées avec les scripts, le socle et la galerie : `CONTRAT-V2.md` (§ « Version 3 »
et « Version 4 »). Vocabulaire : `taxonomie.md`. Un rôle par fichier dans `roles/`, orchestration dans `workflow.js`.

## Produire un nouveau portfolio

### 1. Prérequis

- **Disque** : ~30 Go libres. Une collection de 15 gabarits occupe ~300 Mo par paquet `gabarits/<slug>-<id>/`
  (`node_modules` compris, ~4,5 Go en tout), ~140 Mo de `dist/gabarits/<slug>-*` après élagage et ~0,1 à 1 Go dans
  `data/portfolio-<slug>/` (captures des sites de référence). Contrôle : `df -h /home/user`.
- **Base de prospection** : le dépôt `/home/user/kyn-project-prospecting` (lecture seule) : propositions de lot dans
  `artefacts/propositions-lot/data.json` (champ `id`, pas `lot_id`) et table `categorie` de `data/prospects.db`
  (`categorie_id`). Trouver l'id d'une catégorie :
  `python3 -c "import sqlite3;c=sqlite3.connect('file:/home/user/kyn-project-prospecting/data/prospects.db?mode=ro',uri=True);print(c.execute(\"select id,nom from categorie where nom like '%couvr%'\").fetchall())"`
  → `[(49, 'Couvreurs et toitures')]`.
- **Outils** : skills `awwwards` et `jury` dans `.claude/skills/`, Chromium Playwright préinstallé (jamais
  `playwright install`), `sharp` et PIL, règles `agents/sobriete.md` (hook : `scripts/q.sh` devant node, python sur
  `scripts/`, pnpm et curl).
- **Quota** : vérifier l'utilisation du compte et le quota de recherche web (200 requêtes par tour ; les 4 collecteurs
  en prennent 45 chacun au plus). Deux collections peuvent tourner ensemble (ports, dossiers et journaux dérivés du slug).

### 2. Paramètres essentiels

| Clé | Exemple | Rôle |
| --- | --- | --- |
| `metier` | `"couvreur"` | libellé du corps de métier (obligatoire) |
| `slug` | `"couvreurs"` | slug de la collection : chemins, ports, galerie ; une seconde collection d'un métier prend un slug distinct (`entreprise-generale-v3`) (obligatoire) |
| `prospects` | `{ depot: "/home/user/kyn-project-prospecting", ids: [52, 53] }` | propositions de lot parmi lesquelles 1a choisit le client de référence ; ou `lots` (lots à évaluer si la collecte ne tourne pas) ; ou `client: { nom, site, ville }` pour imposer le client |
| `categorie_id` | `49` | id de la table `categorie` de la base de prospection, écrit dans la fiche et lu par la galerie |
| `nb_directions` | `15` | nombre de gabarits |
| `seuil_strict` | `7.2` | note stricte du critique exigée pour ACCEPTE (0,4 D + 0,3 U + 0,2 C + 0,1 Ct) |
| `phase` | `"cadrage"` | phase de départ (reprise) : `cadrage, client, verification, imagerie, collecte, evaluation, directions, socle, construction, interieures, heros, jury, antislop, collection, cloture` |
| `jusqua` | `"directions"` | dernière phase exécutée (valider les cahiers avant de construire, puis relancer avec `phase: "socle"`) |

Tous les paramètres : section « Paramètres (`args` du workflow) » plus bas.

### 3. Lancer (commande à copier)

Nouveau CDM, exemple des couvreurs (remplacer les `ids` par les propositions de lot du CDM) :

```
Workflow({ scriptPath: "agents/portfolio-creation/workflow.js",
           args: { metier: "couvreur", slug: "couvreurs",
                   prospects: { depot: "/home/user/kyn-project-prospecting", ids: [52, 53] },
                   categorie_id: 49, nb_directions: 15, seuil_strict: 7.2 } })
```

En deux temps (recommandé pour un nouveau CDM) : ajouter `jusqua: "directions"`, lire `DIRECTIONS.md` et
`CRITIQUE-DIRECTIONS.md`, puis relancer les mêmes `args` avec `phase: "socle"` (sans `jusqua`). Reprise après
interruption : `resumeFromRunId` (même script, mêmes `args`), ou `phase` et `ids`. Nouvelle collection d'un métier déjà
traité, sur ses données vérifiées : `source_donnees: "<slug existant>", phase: "directions"` (ou `"verification"`).

Ce que le workflow fait de lui-même depuis la v5 : il crée `data/portfolio-<slug>/DECISIONS.md` vide s'il manque (à
remplir par la session mère avec les décisions de Benito avant une relance), transmet `REGLES.md` et `DECISIONS.md` à
chaque rôle, exige 0 FAIL du contrôle **strict** à chaque QA, révision et finition, et lance `propager-socle.mjs` en
lecture en fin de construction, en fin de révisions de collection et à la clôture (rapports
`data/portfolio-<slug>/propagation-<étape>.json`).

Depuis la v5.1, une **phase Anti-slop** suit le jury, gabarit par gabarit, avant la revue de collection
(`roles/06c-anti-slop.md`, sonnet medium) : tics d'IA visuels et rédactionnels retirés sans changer la DA, faits
vérifiés contre `client/donnees.json`, mesure Impeccable avant / après en défauts distincts
(`DO_NOT_TRACK=1 scripts/q.sh imp-<id> node scripts/impeccable-distincts.mjs dist/gabarits/<slug>-<id> --json …`),
`gabarits/<slug>-<id>/ANTISLOP.md`, puis contrôle strict à 0 FAIL ; aucun commit. Repasser une collection déjà jugée :
mêmes `args` avec `phase: "antislop"` (puis revue de collection et clôture). Les révisions qui suivent (revue de
collection, clôture) appliquent le garde-fou : distincts non en hausse, rien de ce qu'`ANTISLOP.md` déclare retiré.

### 4. Durée et coût indicatifs (runs réels)

| Run | Départ | Agents | Durée | Jetons de sortie | Lus en cache |
| --- | --- | --- | --- | --- | --- |
| consultants-gestion (v2, 24-25/12) | cadrage (complet) | ~616 | ~33 h | ~46 M | ~5,5 G |
| entreprise-generale-v2 (v2, 24-25/12) | vérification | ~626 | ~26 h | — | — |
| entreprise-generale-v3 (v3, 25-26/12) | directions (données reprises) | ~432 | ~10,5 h | ~50 M | ~5,8 G |

Compter **une journée et demie** et ~600 agents pour un CDM neuf complet, ~11 h et ~430 agents en repartant des
directions. Le jury et les révisions font l'essentiel du coût (3 appels par passe, jusqu'à 3 passes par gabarit, puis
rejury après la revue de collection). Mesures tirées des journaux de workflow (`subagents/workflows/wf_*`).

### 5. Après le workflow (session mère)

0. **Décisions du propriétaire** : recopier chaque vote, refus ou demande explicite de Benito sur la collection dans
   `data/portfolio-<slug>/DECISIONS.md` (une puce datée par décision, gabarit visé) avant toute correction ou relance.
1. **Défauts communs** : lire `DEFAUTS-COMMUNS.md`, `REVUE-COLLECTION.md`, le `BILAN.md` et la section « Tics communs »
   des `ANTISLOP.md` (v5.1 : tics venus des données du client ou du socle, que la passe par gabarit ne touche pas) ; un défaut présent sur
   deux gabarits ou plus se corrige une fois au socle du métier (ou au socle commun), puis se **propage par script**
   (jamais 15 corrections à la main) :
   `scripts/q.sh <slug>-propager node scripts/propager-socle.mjs <slug>` (lecture : copies identiques, anciennes,
   divergentes, `habillage local`), puis la même commande avec `--appliquer` (les copies divergentes de plus de 40
   lignes sont retenues : marquer `// habillage local : <raison>` si l'écart est voulu, sinon `--forcer`).
   Rebuild de chaque gabarit touché : `scripts/q.sh <slug>-<id>-build node scripts/build-site.mjs gabarits/<slug>-<id>`.
2. **Contrôle strict** de chaque gabarit touché (règles validées bloquantes, H01) :
   `scripts/serve-gabarit.sh <port>` puis `scripts/q.sh ctl-<slug>-<id> node scripts/controle-gabarit.mjs <slug>-<id>
   --port <port> --data data/portfolio-<slug>/ --json gabarits/<slug>-<id>/qa/controle-final.json` à **0 FAIL** (jamais
   `--souple`, réservé au recontrôle des collections d'avant la v5), une preuve (mesure ou capture du build) par
   correction, et une planche avant / après du premier écran pour vérifier que ni la signature ni une décision de
   `DECISIONS.md` n'ont été perdues (H03). Relancer `propager-socle.mjs <slug>` en lecture : 0 copie divergente non
   marquée.
3. **Élaguer** : `bash scripts/elaguer-dist.sh` (retire les originaux de photos copiés par Astro, ~8 Mo par gabarit).
4. **Galerie** : ajouter la collection dans `scripts/portfolio.mjs`, table `CATEGORIES` :
   `'couvreurs': { categorie_id: 49, categorie: 'Couvreurs et toitures' },`.
5. **Index** : `scripts/q.sh index pnpm index` (régénère `dist/index.html` et `dist/portfolio/`), commit sur la branche
   de travail (message à l'impératif), push.
6. **Publication restreinte** (`agents/lecons/publication.md`) : `git diff --name-only origin/publication HEAD -- dist`.
   S'il sort du périmètre (`dist/gabarits/<slug>-*/`, `dist/portfolio/`, `dist/index.html`), publier depuis un arbre
   séparé : `git worktree add -b pub-<slug> /tmp/pub-<slug> origin/publication`, y remplacer seulement ces dossiers
   (`git rm -r` puis `git checkout <branche> -- <dossier>`), commiter, puis lancer
   `scripts/publier.sh "Collection <slug>"` depuis cet arbre. Une publication par collection ; ne pas fusionner ensuite
   `origin/publication` dans la branche de travail. `scripts/publier.sh` demande l'accord de Benito (le classifieur
   du mode automatique le refuse à un sous-agent).
7. **Vérifier en ligne** une fois Vercel construit :
   `scripts/q.sh verif curl -s -o /dev/null -w "%{http_code}\n" https://<domaine>/portfolio/<slug>/` (200), même chose
   pour `/gabarits/<slug>-d01/`, une page service, `/portfolio/cdm.json` (le slug y figure) et une adresse inconnue
   sous `/gabarits/<slug>-d01/` (404 du gabarit attendue, comme sur le serveur local ; une 404 générique se signale,
   sans toucher à `vercel.json`).
8. **Purger** : `scripts/q.sh purge bash scripts/purger-deploiements.sh` quand la nouvelle version répond (il ne doit
   rester qu'un déploiement READY), puis `git worktree remove /tmp/pub-<slug>`. Prévenir la super-orchestratrice pour
   l'artefact « Couverture des CDM ».

## Chantier anti-slop (restaurants) → changement v5.1

Source : `data/retours-antislop/REPONSE-KYWG.md` (session « KYWG - nouvelles skills », 92 restaurants, 276 sites :
défauts distincts Impeccable 2 332 → 1 359, 3 621 textes réécrits, 137 faits corrigés), `agents/anti-slop.md`,
`agents/anti-slop/skills/`, `agents/lecons/anti-slop.md`, commits 04957d062 (agent) et ae2c44361 (garde-fou).

| Acquis du chantier anti-slop | Changement v5.1 |
| --- | --- |
| Rôle « retirer les tics d'IA sans changer la DA », DA protégée déclarée | Nouveau rôle `roles/06c-anti-slop.md` (sonnet medium) : DA protégée lue dans le cahier (`directions.json`), `DESIGN.md` et `DECISIONS.md` ; composants communs et données du client jamais modifiés (tics communs signalés) ; rapport `ANTISLOP.md` de 30 lignes au plus avec la ligne « Retirés (ne jamais remettre) » |
| Tics de texte, réécriture Avoid AI Writing (FR) qui fait remonter des erreurs de faits | 06c : formules creuses, triades, « pas X mais Y », chutes à deux-points, questions rhétoriques, CTA vagues, incises au tiret cadratin ; chaque fait vérifié dans `donnees.json` / `exemples.json` |
| Tics d'UI et boucles infinies | 06c : surtitres en capitales espacées, 01/02, flèches, dégradés de texte, lueurs, ombres dures, rebonds, boucles, badges, rangées de 3 cartes ou chiffres identiques (sauf signature déclarée) |
| Faux contenu | 06c : avis inventés, statistiques sans source, formulaire qui n'envoie rien (l'envoi par brouillon d'e-mail du socle reste permis) |
| Vocabulaire creux propre au secteur (« à adapter ») | Cadrage (00) : `vocabulaire_creux` dans `fiche-metier.json` ; vérification (1b) : versé dans `client/interdits.txt` (`phrase-interdite`, FAIL) |
| Mesure Impeccable en défauts distincts, faux positifs connus | `scripts/impeccable-distincts.mjs` : paires (antipattern, snippet), comptes nets des faux positifs connus et déclarés (`qa/impeccable-faux-positifs.json`), code 3 si npx ou le réseau échoue |
| Passe manuelle par grep, même à 0 Impeccable | `controle-gabarit.mjs` (WARN) : `fleche-texte`, `titre-point-final`, `titre-deux-points`, `boucle-infinie`, `easing-rebond`, `curseur-decoratif` (`scripts/CONTROLES.md`) |
| Phase Anti-slop après la dernière revue | `workflow.js` : phase « Anti-slop » par gabarit après le jury et avant la revue de collection (schéma avant / après {total, slop, distincts}, textes réécrits, FAIL du contrôle), puis contrôle strict à 0 FAIL, sans commit |
| Garde-fou dans l'agent de correction | 08 (révision, finition, révision finale) et 07b : Impeccable avant / après, distincts non en hausse (sinon correction ou faux positif déclaré, une remesure), rien de ce qu'`ANTISLOP.md` déclare retiré n'est remis |
| Pièges (insécables, titre rogné à 390, liens qui écrasent `.btn`, SplitText, « à confirmer », parallèle) | `REGLES.md` § Garde-fous de méthode ; rôle 06c |
| **Écarté** : « crème + serif + terracotta » de frontend-design, `cream-palette` sur palette protégée, Delivery Gate R-01 à R-40, règles propres aux restaurants (horaires, cartes, menus datés, réservation par un tiers) | Uniformisent les gabarits ou gonflent les rapports ; `cream-palette` écartée d'office par `impeccable-distincts.mjs` |

## Revue complète EG v3 → changement v5

Source : `data/retours-eg-v3-b/generales.json` (11 règles générales tirées de 173 problèmes relevés sur les 15 sites,
détail dans `data/retours-eg-v3-b/d*/modifs.json`). Constat : la plupart des défauts étaient déjà interdits en v4.

| Règle de la revue (problèmes) | Changement v5 |
| --- | --- |
| **H01** Le contrôle ne faisait qu'avertir, aucune preuve après correction ; 7 faux « 404 générique » dus au serveur local (7) | `controle-gabarit.mjs` en **mode strict** par défaut : `deroule-generique`, `section-creuse`, `entete-mobile-deux-lignes`, `echelle-titres` (chaque type de page), `image-agrandie`, `photo-repetee`, `phrase-double`, `section-mobile-longue` passent en FAIL ; nouveaux `filtres-multiligne` et `appel-sans-action` (FAIL) ; `--souple` pour les collections anciennes (`scripts/CONTROLES.md`). Preuve mesurée ou capture exigée pour toute correction (06, 08, 10). `serve.mjs` sert la 404 du dossier du site pour une adresse inconnue ; `404-sans-nom` teste une vraie adresse inexistante |
| **H02** Chaque gabarit recopiait les composants communs : un défaut de socle répété 15 fois (28) | Liste des composants communs (05b, README du socle) : habillés par jetons, classes ou slots, jamais modifiés sans `// habillage local` ; nouvel outil `scripts/propager-socle.mjs` (comparaison par empreinte, `--appliquer`) dans 07b, 10, le workflow (lecture en fin de construction, de révision et à la clôture) et l'après-workflow |
| **H03** Des corrections ont détruit la signature ou une demande explicite du propriétaire (11) | `DECISIONS.md` par collection, créé par le workflow, lu par tous les rôles de construction, de révision et de jury ; planche avant / après du premier écran contre le cahier et les décisions avant d'accepter une révision (07, 08, 07b) ; correction destructrice refusée et reprise (F1) ; absorbe G01 |
| **H04** Redites, jargon administratif, promesses sans source (25) | `REGLES.md` H04 (absorbe G08) ; 01b : forme courte constante `nom_court`, engagements interchangeables retirés ; socle : `Service.court` ; 06b ; `phrase-double` en FAIL |
| **H05** Photos agrandies, floues, répétées, en chantier (35) | H05 (absorbe G06) ; 01c : `grand_format` réservé aux ouvrages terminés et nets, galeries dans l'ordre des travaux ; `image-agrandie` (> 1,15) et `photo-repetee` en FAIL |
| **H06** Grille, colonnes déséquilibrées, vides, héros coupé (12) | H06 (absorbe G09) : alignement à 8 px, colonnes à un tiers près, vide ≤ 120 px, héros entier à 1440×900 et 1366×768 ; mesures en fin de phase 1 (06), critère du jury (07) et de la critique des directions (05) |
| **H07** Interactions fermées au repos, sans contenu neuf (4) | H07 (absorbe G02) : état ouvert au chargement, information absente au repos prouvée par deux captures, effet joué scène entière (04, 06, 07) |
| **H08** Listes, cartes, filtres et séquences qui cassent à 1, 2 ou N (33) | H08 (absorbe G11, G12) ; socle commun : filtres sur une ligne (« Tous » + noms courts + « Autres », 6 options), page Services en sommaire en deux écrans, rangées sans commandes inertes ; `filtres-multiligne` en FAIL |
| **H09** Mobile déduit du bureau (6) | H09 (absorbe G10) ; socle : galerie de fiche défilante au-delà de 3 vues ; `entete-mobile-deux-lignes` et `section-mobile-longue` en FAIL |
| **H10** Échelle plate sur les pages intérieures (9) | H10 (absorbe G03) : rapport ≥ 1,5 sur l'accueil **et chaque type de page** (04 : échelle par type de page) ; `echelle-titres` en FAIL |
| **H11** Appels qui ne mènent pas à une action (3) | H11 : composant commun `AppelFinal` (titre, phrase, bouton, téléphone) en dernier bloc de chaque page du socle ; `appel-sans-action` en FAIL ; formulaire dans un écran ; G05 toujours refusée (formulaire sur l'accueil permis) |

## Retours sur EG v3 → changements v4

| Retour (EG v3, `data/retours-eg-v3/DECISIONS.md`) | Changement v4 |
| --- | --- |
| La signature disparaît ou se cache derrière un clic après révision (d08, d12, d15) | **G01** : `v3.signature.premier_ecran {bureau, mobile}` exigé (matrice `v4_G01`) ; jury : planche « cahier, construit » ; 08 : une révision ne retire jamais la signature |
| Interactions sans effet visible, commandes qui ressemblent à des titres (d10, d12) | **G02** : preuve avant / après de chaque interaction au jury (07), F1 sinon |
| Hiérarchie plate, nom de l'entreprise effacé (d08, d11, d12) | **G03** : `v3.echelle` (h1 ≥ 1,5 × h2 à 1440 et 390, matrice `v4_G03`), logotype ; `tokens.css` ; contrôles `echelle-titres`, `paragraphe-sous-16px` ; nuance : pas de taille imposée aux noms de service, listes à 14–15 px permises |
| Sections creuses, déroulé « Échange · Devis · Chantier » identique partout (d08-09, d10, d11, d15) | **G04** + commentaire 1 : socle `assez()`, `Deroule` sans variante réduite ni méthode générale sur une fiche, `services[].etapes` (01b), en-tête de réalisation avec le service en grand, appel de fin complet ; contrôles `section-creuse`, `deroule-generique` |
| Formulaire sur l'accueil (d08, d10, d11) | **G05 refusée** : le formulaire sur l'accueil reste permis |
| Photos floues, agrandies, répétées (d08, d10, d12) | **G06** : chargeur garde `nettete` et `hauteur_source`, `Photo` plafonne une vue floue à 480 px (`data-lmax`, `borne`), `exclure` dans la rangée ; contrôles `image-agrandie`, `photo-repetee` ; nuance : pas de remplacement forcé d'une photo de héros qui porte le concept |
| Ornements génériques (aplat décalé, ombres, doubles filets) (d08, d11) | **G07** : interdit dans 04, 05, 06 ; contrôle `motif-repete` ; nuance : accent non imposé depuis les photos |
| Faits répétés, registre administratif en bloc (d08, d11, d12, d15) | **G08** : 01b, `sansRedite()`, 06b ; contrôle `phrase-double` |
| Premier écran différent du cahier, déséquilibré (d08, d10, d12, d15) | **G09** : comparaison au cahier en fin de phase 1 (06) et au jury (07), planche des héros |
| En-tête mobile sur deux lignes, galeries et sections trop longues (d10, d11) | **G10** : `EnTete` à deux commandes sous 600 px ; contrôles `entete-mobile-deux-lignes`, `section-mobile-longue` |
| Pages listes illisibles (d10, d11, d15) | **G11** : page Services en sommaire, grilles au nombre d'éléments, rangée avec le nom du service |
| Séquences maigres (d10, d11, d12, d15) | **G12** : `Sequence` exige 3 étapes illustrées de 15 mots, sinon rangée légendée ; cadre au ratio des photos ; étape active à la position |
| Horaires en grille, flèches soulignées, 404 générique (d11, d12, d15) | **G13** : `Horaires` sur une ligne, `.fleche`, 404 nommée ; contrôle `404-sans-nom` |
| Héros de d10 « moche, très moche » (commentaire 2) | **G14** : critère `beaute_premier_ecran` de la grille du critique → **F1 design calculé** ; regard G14 en fin de phase 2 (06) ; la révision recompose la structure |
| Leçons et 64 amendements des jurys EG v3 | intégrés et dédoublonnés : « Garde-fous de méthode » de `REGLES.md`, arbitrages et preuves de 08, classement de 07, socle commun (finition des fiches, chargeur) |

## Historique des versions

| Version | Date | Ce qui change | Collections produites |
| --- | --- | --- | --- |
| v1 | 22/12/2026 | Premier pipeline : collecte, évaluation, directions, construction, jury auto-noté | entreprise-generale, avocats, installation-electrique (revus avec 15 restaurants dans `data/revue-portfolios/RAPPORT.md`, 60 gabarits) |
| v2 | 23/12/2026 (eea9473e7, 1619a324f) | Charte de véracité, vérification des données (1b), imagerie (1c), socle commun, contrôle par script (0 FAIL), jury en trois appels à verdict calculé, pages intérieures, planche des héros | consultants-gestion, entreprise-generale-v2 |
| v3 | 25/12/2026 (443959920) | Règles R1 à R12 (retours sur EG v2) : services d'abord, hiérarchie, credo suggéré, interactions utiles, séquences, pages structurées, finition ; test de lecture en 5 s → F1 calculés | entreprise-generale-v3 |
| v4 | 27/12/2026 (b73c7ed28) | Règles G01 à G14 (retours sur EG v3, G05 refusée) : signature au premier écran, échelle, sections maigres, déroulé propre au service, photos, pages listes, finitions, beauté du premier écran au jury ; socle commun et contrôles étendus ; mode d'emploi réutilisable | corrections de 5 gabarits EG v3 (d08, d10, d11, d12, d15) selon les décisions de Benito |
| v5 | 27/12/2026 | Règles H01 à H11 (revue complète des 15 sites EG v3, 173 problèmes) fusionnées avec les G : contrôles des règles validées bloquants (`--souple` pour l'ancien), preuve exigée, serveur local fidèle (404 par dossier), composants communs non recopiés et `propager-socle.mjs`, `DECISIONS.md` et correction gardienne, `AppelFinal`, filtres sur une ligne, échelle sur chaque type de page | corrections des 15 gabarits EG v3 ; prochaines collections |
| v5.1 | 27/12/2026 | Acquis du chantier anti-slop des restaurants (`data/retours-antislop/REPONSE-KYWG.md`) : rôle 06c et phase Anti-slop par gabarit (DA protégée, réécriture Avoid AI Writing FR, faits vérifiés, `ANTISLOP.md`), `vocabulaire_creux` du cadrage versé dans `interdits.txt`, `scripts/impeccable-distincts.mjs` (défauts distincts, faux positifs), passe par grep dans `controle-gabarit.mjs` (6 WARN), garde-fou Impeccable des révisions (08, 07b, finition), pièges dans `REGLES.md` | prochaines collections |

Les tableaux détaillés des changements v2 (réponse à la revue des 60 gabarits v1) et v3 (réponse aux retours sur EG v2)
sont dans l'historique git de ce fichier (commits eea9473e7 et 443959920) ; toutes leurs garanties restent en vigueur.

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
| `phase` | `cadrage` | reprise : `cadrage, client, verification, imagerie, collecte, evaluation, directions, socle, construction, interieures, heros, jury, antislop, collection, cloture` ; avec `source_donnees`, les sorties de vérification et d'imagerie de la source sont copiées seulement si ces phases ne tournent pas (départ à `directions` : tout est repris) |
| `jusqua` | `cloture` | dernière phase exécutée (ex. `directions` pour valider les cahiers avant de construire) |
| `ids` | tous | sous-ensemble de directions à (re)construire ou à juger ; sinon lu dans `directions.json` |
| `reprendre` | — | avec `phase: "directions"` : reprend seulement ces directions puis relance la critique (tour `tour_depart`, 2 par défaut) |
| `categorie_id` | — | id de la table `categorie` de la base de prospection, écrit dans la fiche à la clôture |
| `port_base` | dérivé du slug | premier port de la collection (40 ports : 2 par gabarit, 36-39 pour la collection) |
| `publier` | — | accepté pour compatibilité, sans effet : la session mère publie |
| `racine` | — | dépôt de travail (défaut `/home/user/KYW-test-restaurant`) |
| `lots` | — | lots à évaluer si la collecte n'a pas tourné |

Reprise : une phase de départ réutilise ce que le dossier contient. Un agent d'inventaire (haiku low) liste les sorties
présentes ; `client`, `collecte` et `evaluation` sont sautées si leurs sorties existent et qu'elles ne sont pas la phase
de départ. `phase: "verification"` (ou `"directions"`) repart donc de la fiche, du client, de la collecte, des
évaluations et des familles présentes. Les ids des directions sont relus dans `directions.json` si `ids` manque.

## Flux

```
[Préparation : DECISIONS.md, source_donnees, inventaire] ─► 0 Cadrage ─► 1 Client (1a choix ║ 1 dossier) ─► 1b Vérification ─►
1c Imagerie ─► 2 Collecte A ║ B ║ C ║ D ─► fusion ─► 3 Évaluation (lots en pipeline) ─► familles ─► 4 Directions ⟲
critique (3 tours, matrice par script) ─► 5 Socle ─► 6 Construction ─► 6b Intérieures ─► QA 0 FAIL (pipeline par
gabarit, contrôle strict) ─► propager-socle (lecture) ─► 6c Planche des heros ─► corrections ─► 7 Jury : 3 premiers ─► défauts communs ─► tous en pipeline
(preuves ─► critique ║ étalon ─► verdict calculé ─► révision ⟲ │ finition F2) ─► 7g Anti-slop (pipeline par gabarit,
Impeccable avant / après, contrôle strict) ─► 8 Revue de collection ─►
révisions ─► rejury tant que F0/F1 ou note en baisse ─► contrôle ─► propager-socle (lecture) ─► 9 Clôture
(controle-gabarit strict et propager-socle sur tout, aperçus, index, BILAN, indicateurs) ─► pret_a_publier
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
| 6d | QA (phase 3) | sonnet · medium | 1 à 2 par gabarit ║ | Ramener controle-gabarit à 0 FAIL en mode strict, chaque correction prouvée |
| 6e | Planche des heros (`09b-planche-heros.md`) | opus · high | 1 à 2 | Jugement visuel comparatif |
| 6f | Correction de diversité (`08-revision.md`) | opus · high | 1 par gabarit désigné ║ | Changer un premier écran sans casser le système |
| 7a | Jury · preuves (`07-jury.md`) | sonnet · medium | 1 par passe ║ | Exécuter scripts et confronter aux données ; aucune note |
| 7b | Jury · critique (prompt dans `workflow.js`) | sonnet · high (`modele_critique`) | 1 par passe ║ | Agent neuf, autre modèle que le constructeur, preuves seules ; test de lecture en 5 s et grille (dont beauté et structure du premier écran), d'où le workflow tire des F1 (R1, R6, R8, R12, G14) |
| 7c | Jury · étalon aveugle (prompt dans `workflow.js`) | sonnet · medium | 1 par passe ║ | Deux sites anonymes, Design et Créativité seulement |
| 7d | Défauts communs (`07b-defauts-communs.md`) | sonnet · high | 1 | Corriger le socle une fois, propager par `propager-socle.mjs`, planche avant / après par gabarit |
| — | Décisions, propagation (lecture) | haiku · low | 1 + 3 | Créer `DECISIONS.md` vide ; lancer `propager-socle.mjs` en lecture en fin de construction, de révision et à la clôture |
| 7e | Révision (`08-revision.md`) | opus · high si design ou créativité F0-F2, sinon sonnet · medium | 1 par passe ║ | Le modèle suit la nature des corrections |
| 7f | Finition F2 | sonnet · medium | 1 par gabarit accepté ║ | Les F2 ne restent plus ouverts après ACCEPTE |
| 7g | Anti-slop (`06c-anti-slop.md`, v5.1) | sonnet · medium | 1 par gabarit ║ (+ QA si FAIL) | Méthode définie (skills figées, DA protégée) ; mesure Impeccable en défauts distincts ; le jugement « tic ou identité » penche vers garder |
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
  `matrice-diversite.json`, `CRITIQUE-DIRECTIONS.md`, `heros/`, `DEFAUTS-COMMUNS.md`, `REVUE-COLLECTION.md`, `BILAN.md`,
  `DECISIONS.md` (v5 : décisions du propriétaire), `propagation-<étape>.json` (v5 : rapports de `propager-socle.mjs`).
- `gabarits/_socle-<slug>/` : socle du métier dérivé de `gabarits/_socle-portfolio/`.
- `gabarits/<slug>-<id>/` : le gabarit, `DESIGN.md`, `ETAT.md`, `FICHE.md`, `RAPPORT.md`, `apercu.png`, `qa/`
  (captures et `controle-*.json`), `jury/<passe>/` (`PREUVES.md`, `controle.json`, `planches/`, `CRITIQUE.md`,
  `aveugle/`), `JURY-<p>.md` (verdict calculé), `REVISION-*.md`, `FINITION.md`, `ANTISLOP.md` (v5.1) avec
  `qa/impeccable-avant.json`, `qa/impeccable-apres.json`, `qa/impeccable-faux-positifs.json`, `qa/controle-antislop.json`.
- `data/portfolio-indicateurs.json` : une entrée par collection (note stricte, F0/F1/F2 ouverts, FAIL, poids, passes,
  coût en agents et jetons de sortie) pour comparer les versions de l'agent.

## Dépendances (extraire le paquet ailleurs)

- Skills `awwwards` et `jury` dans `.claude/skills/` (`hallmark` en option).
- Scripts : `capture-site.mjs`, `planche.py`, `build-site.mjs`, `q.sh`, et ceux du contrat v2 : `serve-gabarit.sh`,
  `capture-gabarit.mjs`, `controle-gabarit.mjs` (mode strict, `--souple`), `planche-heros.mjs`, `scan-brouillon.py --gabarit`,
  `portfolio.mjs`, `propager-socle.mjs` (v5), `impeccable-distincts.mjs` (v5.1 : `npx` et le registre npm pour
  `impeccable@4.13.20`) ; serveur local `.claude/skills/jury/scripts/serve.mjs` (copie dans
  `awwwards`), qui sert la 404 du dossier pour une adresse inconnue.
- Socle commun `gabarits/_socle-portfolio/` et pied de marque `packages/kyw-footer`.
- Skills anti-slop figées `agents/anti-slop/skills/` (v5.1 : avoid-ai-writing-fr, antislop, antislop-ui,
  antislop-copywriting, antislop-human avec `contrast-check.py`).
- `agents/portfolio-creation/outils/matrice-diversite.py` (Python 3, sans dépendance ; contrats v3 et v4 selon le
  `"version"` de `directions.json`) ; `scripts/elaguer-dist.sh` ; `sharp` (Node) et PIL (Python).
- Règles de sobriété `agents/sobriete.md` (sinon les prompts gardent leurs plafonds).

## Suivi

Le workflow affiche ses phases ; la session qui le lance publie l'artefact de suivi commun (règle
`agents/REGLE-SUIVI.md` du dépôt KYN-project-prospecting) : un item par gabarit, sous-items = étapes, passes de jury et
verdict calculé.
