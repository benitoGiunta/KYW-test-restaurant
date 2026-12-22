# agent-portfolio-creation

Paquet autonome et extractible qui produit une **collection de N gabarits originaux** (15 par défaut) pour un corps
de métier : sites de référence collectés et évalués en profondeur, regroupés en directions artistiques et
structurelles réellement différentes, puis construits, jugés par un critique indépendant et révisés.

Il généralise la méthode du portfolio restaurant (28-31/10/2026 : `agents/portfolio-*.md`, `data/portfolio/`,
`gabarits/`). Ce qui change par rapport à ce premier run :

| Faiblesse du run restaurant | Correction dans ce paquet |
| --- | --- |
| Niveau « correct » (auto-notes 6,4 à 7,6, aucun jury indépendant) | Barre relevée à chaque étape : références retenues ≥ 7,5 ; critique adversariale des directions ; signature construite par Opus ; **jury indépendant obligatoire** (skill `jury`, critique aveugle au code) avec seuil (8,0 par défaut) et boucle de révision ; comparaison côte à côte avec la meilleure référence ; **revue finale de la collection** puis révision |
| Évaluateurs sans vocabulaire commun (105 libellés de famille tous différents) | `taxonomie.md` : axes fermés et codes de famille ; chaque évaluation remplit les mêmes axes ; le regroupement devient un calcul vérifiable |
| Échantillon peu représentatif des vrais clients | Angle de collecte D « indépendants remarquables », plafonné par un quota (20 % par défaut) et filtré par la même grille : ils ancrent le réalisme métier (contenus, parcours), ils ne donnent une signature que s'ils atteignent le seuil |

Choix conservés volontairement : **un seul client de référence** pour toute la collection (cohérence de la démo),
et des directions qui peuvent être taillées pour certains profils du métier.

## Paramètres (`args` du workflow)

| Clé | Défaut | Rôle |
| --- | --- | --- |
| `metier` | obligatoire | libellé du corps de métier (« plombier-chauffagiste », « cabinet d'architecture »…) |
| `slug` | obligatoire | slug court du métier, sert aux chemins (`plombier`) |
| `client` | ou `prospects` | `{ nom, site?, ville, dossier? }` : client de référence imposé ; si `dossier` (chemin) manque, l'étape 1 le constitue |
| `prospects` | — | `{ depot: "/home/user/kyn-project-prospecting", ids: [4, 5] }` : propositions de lot de l'artefact `propositions-lot` parmi lesquelles l'étape 1a choisit le client le plus adéquat (`roles/01a-choix-client.md`) |
| `nb_directions` | 15 | nombre de gabarits de la collection |
| `quota_independants` | 0.2 | part maximale de l'angle D dans la collecte |
| `cible_collecte` | 140 | sites bruts visés (≈ 110 à 120 après dédoublonnage) |
| `seuil_reference` | 7.5 | note totale minimale d'un site pour servir de référence de signature |
| `seuil_jury` | 8.0 | **estimation jury** (note stricte du critique + 1,1, échelle Awwwards) pour qu'un gabarit soit accepté ; jamais comparé à la note stricte |
| `passes_max` | 3 | passes jury → révision par gabarit avant escalade |
| `racine` | `/home/user/KYW-test-restaurant` | dépôt de travail |
| `phase` | `tout` | reprise : `cadrage`, `collecte`, `evaluation`, `directions`, `construction`, `jury`, `collection`, `cloture` |
| `categorie_id` | — | id de la table `categorie` de la base de prospection (Entreprises générales = 1, Avocats = 67), repris dans `dist/portfolio/cdm.json` |
| `jusqua` | `cloture` | dernière étape à exécuter (ex. `directions` pour valider les 15 cahiers avant de construire) |
| `tours_directions` | 2 | tours de critique des directions (reprise entre deux tours) |
| `reprendre` | — | avec `phase: "directions"` et `ids` (liste complète) : reprend seulement ces directions puis relance la critique (tour `tour_depart`, 3 par défaut) |
| `ids` | tous | sous-ensemble de directions à (re)construire |

Chemins dérivés (dans le dépôt de travail) :
- `data/portfolio-<slug>/` : `fiche-metier.json`, `client/`, `collecte-<A..D>.json`, `sites.json`, `lots/`,
  `captures/`, `eval-<n>.json`, `familles.json`, `directions.json`, `DIRECTIONS.md`, `CRITIQUE-DIRECTIONS.md`,
  `REVUE-COLLECTION.md`, `BILAN.md`.
- `gabarits/<slug>-<id>/` : un paquet Astro par gabarit (servi sous `dist/gabarits/<slug>-<id>/`).
- `gabarits/_socle-<slug>/` : socle technique commun, dérivé de `gabarits/_socle/`, avec le modèle de données du métier.

## Flux

```
0 Cadrage ─► 1 Client de référence ─► 2 Collecte A ║ B ║ C ║ D ─► fusion ─► 3 Évaluation (lots en pipeline :
captures ► notation) ─► familles ─► 4 Directions ─► critique ─► révision ─► 5 Socle ─► 6 Construction (pipeline
par gabarit : structure ► signature ► captures ► QA ► jury ⟲ révision) ─► 7 Revue de la collection ─► révisions
ciblées ║ ─► contrôle ─► 8 Clôture (bilan, leçons, publication)
```

`║` = agents en parallèle. Les étapes 2, 3, 6 et les révisions de l'étape 7 sont parallèles ; tout le reste est un
seul agent, parce que la tâche demande une vue d'ensemble (cadrage, directions, revue de collection).

## Rôles, modèles et niveaux d'effort

Règle : Haiku pour l'exécution mécanique, Sonnet pour la lecture et l'application d'une méthode définie, Opus pour
les décisions de direction et le travail visuel qui fait la qualité ; effort élevé seulement là où l'on juge ou crée.

| # | Rôle (prompt) | Modèle | Effort | Instances | Pourquoi ce choix |
| --- | --- | --- | --- | --- | --- |
| 0 | Cadrage métier (`roles/00-cadrage.md`) | opus | high | 1 | Comprendre un métier et ses sous-segments conditionne toute la suite |
| 1a | Choix du client parmi les prospects (`roles/01a-choix-client.md`) | haiku low (présélection, captures) puis opus high (choix) | — | 1 + 1 | Le choix conditionne les 15 gabarits : jugement sur captures, grille pondérée |
| 1 | Client de référence (`roles/01-client-reference.md`) | sonnet | medium | 1 | Recherche factuelle cadrée |
| 2 | Collecte (`roles/02-collecte.md`) | sonnet | medium | 4 ║ (A, B, C, D) | Recherche web large ; 4 au plus car le quota de recherche est partagé par la session |
| 2b | Fusion et lots | haiku | low | 1 | Dédoublonnage et découpage mécaniques |
| 3a | Captures des sites de référence | haiku | low | 1 par lot ║ | Lancer un script, résumer des faits |
| 3b | Évaluation (`roles/03-evaluation.md`) | sonnet | high | 1 par lot ║ | Regarder et noter selon une grille fermée |
| 3c | Familles | sonnet | medium | 1 | Agrégation des codes de `taxonomie.md` (calcul, pas d'intuition) |
| 4a | Directions (`roles/04-directions.md`) | opus | xhigh | 1 | La décision créative centrale de la collection |
| 4b | Critique des directions (`roles/05-critique-directions.md`) | sonnet | high | 1 | Regard extérieur et adversarial, autre modèle que l'auteur |
| 4c | Révision des directions | opus | high | 1 | Reprendre les cahiers critiqués |
| 5 | Socle du métier | sonnet | medium | 1 | Plomberie : modèle de données, pages neutres |
| 6a | Gabarit, phase structure (`roles/06-gabarit.md`) | sonnet | high | 1 par gabarit ║ | Pages, contenu, mise en page statique |
| 6b | Gabarit, phase signature | opus | high | 1 par gabarit ║ | Art direction, motion, moment mémorable : là où se joue le niveau |
| 6c | Captures | haiku | low | 1 par passe ║ | Mécanique |
| 6d | Gabarit, phase QA | sonnet | medium | 1 par gabarit ║ | Corriger ce que les mesures signalent |
| 6e | Jury indépendant (`roles/07-jury.md`) | opus | high | 1 par passe ║ | Jugement visuel aveugle au code ; le critique ne voit que preuves et captures |
| 6f | Révision (`roles/08-revision.md`) | opus high si design ou créativité visés, sinon sonnet medium | — | 1 par passe ║ | Le modèle suit la nature des corrections |
| 7a | Revue de la collection (`roles/09-revue-collection.md`) | opus | xhigh | 1 | Seul agent qui voit les N gabarits ensemble |
| 7b | Révision finale | opus | high | 1 par gabarit visé ║ | Corrections de diversité et de niveau |
| 7c | Contrôle final | sonnet | medium | 1 | Vérifie chaque correction annoncée |
| 8 | Clôture (`roles/10-cloture.md`) | sonnet | medium | 1 | Bilan, leçons, publication par le script du dépôt |

Concurrence : au plus 8 agents à la fois (limite du moteur de workflow) ; les 15 gabarits passent donc en pipeline.

## Lancer

Depuis une session ouverte sur le dépôt de travail :

```
Workflow({ scriptPath: "agents/portfolio-creation/workflow.js",
           args: { metier: "plombier-chauffagiste", slug: "plombier",
                   client: { nom: "…", site: "https://…", ville: "Namur" } } })
```

Reprise après interruption : relancer avec `resumeFromRunId` (même script, mêmes `args`), ou avec `phase` et `ids`
pour ne refaire qu'une partie. Chaque agent écrit son état sur disque (`ETAT.md`) et ne refait pas ce qui existe.

Avant le lancement : vérifier l'utilisation du compte (un run complet ≈ 15 gabarits × 3 à 6 agents lourds) et le
quota de recherche web (200 requêtes partagées par tour : les 4 collecteurs en prennent 45 chacun au plus).

## Publication et URL

Une seule publication par collection, à la clôture, par `scripts/publier.sh` (règles du 22/12/2026 dans
`roles/10-cloture.md` : diff de `dist/` limité à la collection, purge des déploiements, vérification en ligne). URL :
hub `/portfolio/`, page du métier `/portfolio/<slug>/`, gabarits `/gabarits/<slug>-<id>/`, manifeste
`/portfolio/cdm.json` lu par l'artefact « Couverture des CDM ». Après la publication, la session qui a lancé le
workflow envoie un message à la super-orchestratrice (session `session_01CZvTL71xKcEacjNkvSvueb`) pour qu'elle
régénère cet artefact.

## Extraire le paquet ailleurs

Le dossier `agents/portfolio-creation/` contient toute la méthode. Il suppose dans le dépôt cible :
- les skills `awwwards` et `jury` dans `.claude/skills/` (et `hallmark` en option) ;
- `scripts/capture-site.mjs` (captures Playwright d'un site tiers), `scripts/planche.py` (planche-contact),
  `scripts/build-site.mjs` (build d'un paquet Astro vers `dist/`), `scripts/q.sh` (sorties coupées), un socle Astro
  (`gabarits/_socle/`) et un pied de page de marque (`packages/kyw-footer`) ;
- les règles de sobriété (`agents/sobriete.md`) : si absentes, les prompts gardent leurs propres plafonds.
Adapter ensuite la constante `ROOT` (ou `args.racine`) et les obligations de marque de `roles/06-gabarit.md`.

## Suivi

Le workflow affiche ses phases ; la session qui le lance publie aussi l'artefact de suivi commun (règle
`agents/REGLE-SUIVI.md` du dépôt KYN-project-prospecting) : un item par gabarit, sous-items = étapes et passes de jury.
