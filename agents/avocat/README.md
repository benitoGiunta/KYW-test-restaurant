# Agents avocat : produire les sites d'un cabinet d'avocats

Point d'entrée du chantier « avocats » (demande de Benito du 23/12/2026). Même chaîne que les restaurants
(`agents/production/README.md`), avec des agents dupliqués et versionnés : **développeur avocat** et **correctif
avocat**, v1, v2, v3 (`VERSIONS.md`). Règles du métier : `vN/deontologie.md` (lu par tous les agents).

## Données

| Chemin | Contenu |
| --- | --- |
| `data/avocats.json` | un cabinet par **site** (plusieurs entreprises de la base KYN peuvent partager un site) : `slug`, `nom`, `site_actuel`, `entreprises` [{bce, nom, forme}], `adresse`, `commune`, `telephone`, `email`, `lot`, `campagne`, `selection` (`test` = lancé, `retire`, `deja_produit`), `sous_titre` |
| `data/avocats/<slug>/` | dossier du cabinet : `dossier.md`, `donnees.json`, `photos/`, `site-actuel/` (captures, `textes/`) |
| `data/avocats/UTILISATION-gabarits.md` | gabarits avocats déjà utilisés par la variante portfolio |
| `sites/<slug>-<variante>/` → `dist/<slug>/<variante>/` | comme les restaurants ; URL `https://kyw-test-restaurant.vercel.app/<slug>/<variante>/` |
| `agents/production/campagnes/avocats-<n>.json` | fiche de campagne d'un lot (champ `production` = `agents/avocat/vN/production`) |
| `data/usage/avocats-<n>/` | mesures, registre des sessions, leçons proposées, `BILAN.md` |

## Chaîne d'un cabinet (version vN)

```
1. ajouter     data/avocats.json (sélection depuis le lot de la base KYN, un slug par site)
2. développer  session Opus : workflow agents/avocat/vN/workflow-avocat.js          → vN/production/2-developpement.md
               recherche cabinet (arrêt si hors métier) → 3 variantes → revue → révision → anti-slop → fin
3. corriger    session Haiku : captures par page, 1 agent identifier-rectifier-site-avocat-vN par site
               identifier → marqueur → corriger → publier (une fois, scripts/publier.sh)  → vN/production/3-correction.md
4. vérifier    URL en ligne
```

Variantes : **portfolio** (un des gabarits `gabarits/avocats-d01` à `d15`, portfolio publié
https://kyw-test-restaurant.vercel.app/portfolio/avocats/), **awwwards** (skill `awwwards` + `jury`), **legacy**
(approche du site actuel refondue avec `hallmark`).

## Avant le développement (par lot, dans KYN-project-prospecting)

- **Audit site** (`python3 -m scripts.audit_site auditer --lot L --run R`) si le dernier audit d'une entreprise du lot a
  plus de 30 jours (l'outil saute de lui-même les audits récents).
- **Collecte info v2.5** (`python3 -m scripts.collecte_info deroule --lot L --run R` affiche les commandes), cas à
  trancher publiés dans « À trancher ». Peut tourner pendant le développement (elle ne touche pas aux sites).
- Runs en base : un run collecte info (phase `recherche_info`, reprend le run 14) et un run KYW (phases `dev` et
  `debug`, reprend le run 15) par lot, objectif = version des agents.

## Session mère (orchestratrice avocats)

Conduite comme `agents/production/campagnes/README.md` (stockage, Suivi des items, registre des sessions, reprise par
tâche planifiée récurrente, publication finale du lot, BILAN.md), avec au plus 3 cabinets en cours à la fois. À la fin
de chaque lot : revue indépendante (contexte neuf) → version suivante (`VERSIONS.md`).
