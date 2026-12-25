# QA revue 2 : bouvier-avocats, awwwards (avocat-v3)

Build : `scripts/q.sh bouvier-avocats-awwwards-revue2-build` : exit 0, 7 pages, `dist/bouvier-avocats/awwwards/`.
Serveur : port 4656, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/bouvier-avocats/awwwards/`) | `.shots-bouvier-avocats-awwwards-revue2/home/` | `.shots-bouvier-avocats-awwwards-revue2/home/planche.png` |
| Matières (`/matieres/`) | `.shots-bouvier-avocats-awwwards-revue2/bouvier-avocats-item/` | `.shots-bouvier-avocats-awwwards-revue2/bouvier-avocats-item/planche.png` |
| 404 du site (`/404.html`) | `.shots-bouvier-avocats-awwwards-revue2/404-site/` (pas de report.json) | `.shots-bouvier-avocats-awwwards-revue2/404-site/planche.png` |

La 404 racine (`.shots-bouvier-avocats-awwwards-revue2/404/`, titre « Page introuvable · KYW ») appartient à `dist/` et est ignorée.

Les planches ont été produites sans `--colonnes`/`--largeur` : `planche.py` a lu ces options comme des fichiers (journal `.logs/bouvier-avocats-awwwards-revue2-planche.log`). Résultat : 1920 px de large, 4 colonnes par défaut.

Lues à l'outil Read : planches de l'accueil et de Matières. Aucune page d'erreur du navigateur.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | non mesuré (pas de report) |
| Requêtes en échec | 0 | 0 | non mesuré |
| Violations axe | 0 (sérieuses 0, contraste « à revoir » 28) | 0 (sérieuses 0, contraste « à revoir » 11) | 1 sérieuse : `color-contrast` ×2 sur `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS bureau / mobile | 0 / 0 | 0 / 0,004 | 0 / 0 |
| LCP bureau / mobile (ms) | 56 / 2188 (img) | 148 / 928 (p.chapo) | 60 / 244 (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 58 | 61 / 60 |
| Focus visible manquant | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Titre | « Avocats à Beez (Namur) \| Cabinet d'avocats Bouvier » | « Matières \| Cabinet d'avocats Bouvier » | « Page introuvable · KYW » |

Note clavier : sur l'accueil, la première tabulation atteint « Aller au contenu » ; le lien d'évitement existe mais n'est pas le premier arrêt de la séquence rapportée par `skipLinkFirst`.

## Audit (audit.mjs)

`0 FAIL, 4 WARN`. Crawl : 6 pages, poids le plus lourd `/cabinet/` (~1009 Ko).

- WARN `/matieres/` : phrase répétée 2 fois « Droit de la responsabilité civile et des contrats ».
- WARN `/matieres/` : phrase répétée 2 fois « Droit de la santé et du dommage corporel ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap` (le journal liste `sitemap-index.xml` produit par le build : à vérifier).

## Contrôle métier (controle-metier.sh)

Aucune ligne `ALERTE`, « à juger » ni « montant sur ».

Trois lignes ont été remontées par la recherche, sans étiquette visible dans le journal (fragments tronqués de la section §9, parcours de formation) :

- `§9 : 991-1992)Licence de spécialisation en droit fiscal, ULB (1992-1993)`
- `§9 : CLouvain (1988-1991)Licence de spécialisation en droit économique, UCLouvain (1`
- `§9 : CLouvain (1989-1992)Licence de spécialisation en droit économique et des assura`

Autres points du contrôle : liens `avocats.be/aide-juridique` et `avocats.be/deontologie` en 200 ; code de déontologie lié sur 1 page ; polices tierces : 0 ; mention de protection des données présente ; pied KYW : surcharge ≥ 17 px (`font-size:.75rem` / `font-size:1.0625rem`).

## Pages non capturées par le crawl

À capturer par l'agent suivant : `/cabinet/`, `/honoraires/`, `/mentions/`, `/rendez-vous/`.
