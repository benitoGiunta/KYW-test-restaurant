# QA revue 1 — la-chine-namur / raw-skills

Build : `scripts/q.sh la-chine-namur-raw-skills-revue1-build` — exit 0, 5 pages, `dist/la-chine-namur/raw-skills/`.
Serveur local : port 4504, arrêté après les captures.
Audit : `.logs/la-chine-namur-raw-skills-revue1-audit.log` — 0 FAIL, 9 WARN.

## Pages capturées

Le shoot a capturé 3 pages (dossiers de captures et planches). L'audit a crawlé 4 pages (`/`, `/carte/`, `/maison/`, `/infos/`) ; `maison/` et `infos/` n'ont pas de dossier de captures.

| Page | Dossier de captures | Planche |
|---|---|---|
| `/la-chine-namur/raw-skills/` (home) | `.shots-la-chine-namur-raw-skills-revue1/home/` | `.shots-la-chine-namur-raw-skills-revue1/home/planche.png` |
| `/la-chine-namur/raw-skills/carte/` | `.shots-la-chine-namur-raw-skills-revue1/la-chine-namur-item/` | `.shots-la-chine-namur-raw-skills-revue1/la-chine-namur-item/planche.png` |
| 404 (URL inexistante) | `.shots-la-chine-namur-raw-skills-revue1/404/` | `.shots-la-chine-namur-raw-skills-revue1/404/planche.png` |

Note : `planche.py` a reçu `--colonnes 4 --largeur 480` comme fichiers ; les flags ont été ignorés et les planches sont sorties en 1920 × 5280 px, 19 images chacune.

## Chiffres par page

| Mesure | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 2 (`color-contrast`, serious, 2 nœuds) |
| Axe : contrastNeedsReview | 35 | 39 | 0 |
| LCP desktop (ms) | 92 | 68 | 32 |
| LCP mobile (ms) | 988 | 1056 | 216 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (GL) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus clavier sans indicateur visible | aucun | aucun | aucun |
| Focus invisible | aucun | aucun | aucun |
| Lien d'évitement en premier | non | non | non |
| Hover sans changement | aucun | h-01 « 1 Potages » | h-01, h-02 |
| Hover changement par couleur seule | h-07 « La carte » | h-05 « La carte », h-06 « Appeler » | aucun |
| Mouvement idle (réduit) | non renseigné | non renseigné | non renseigné |

Parcours clavier, premiers arrêts (home) : « Aller au contenu », « La Chine, accueil », « La carte », « La maison », « Horaires et accès », « Appeler », « Réserver une table ».

## Lignes FAIL de l'audit

Aucune (0 FAIL).

## WARN de l'audit (9)

1. `/` : 2 tirets em/en dans le texte visible.
2. `/` : phrase répétée 2 fois « 74 Canard laqué à l'orange 18,00 € ».
3. `/` : phrase répétée 2 fois « 75 Canard laqué spécial de Pékin 19,00 € ».
4. `/carte/` : 2 tirets em/en dans le texte visible.
5. `/carte/` : phrase répétée 2 fois « 105 Nid croquant garni (5 variétés maison) 17,50 € ».
6. `/maison/` : 2 tirets em/en dans le texte visible.
7. `/infos/` : 16 tirets em/en dans le texte visible.
8. site : pas de robots.txt.
9. site : pas de sitemap (le build a pourtant créé `sitemap-index.xml` dans `sites/la-chine-namur-raw-skills/dist`, à vérifier côté chemin servi).

## Fichiers modifiés

Aucun fichier source modifié. Aucun commit.
