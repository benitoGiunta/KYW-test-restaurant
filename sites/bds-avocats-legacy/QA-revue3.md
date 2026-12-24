# QA revue3 — bds-avocats, variante legacy

Build : `scripts/q.sh bds-avocats-legacy-revue3-build` : exit 0, 28 pages, `dist/bds-avocats/legacy/`.
Serveur de contrôle : `127.0.0.1:4503`, arrêté après usage.

## Captures et planches

Dossier racine : `/home/user/KYW-test-restaurant/.shots-bds-avocats-legacy-revue3/`

Le shoot n'a capturé que 3 pages sur 28 construites. Le crawl de `audit.mjs` en voit 27.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bds-avocats/legacy/` | `.shots-bds-avocats-legacy-revue3/home/` | `.shots-bds-avocats-legacy-revue3/home/planche.png` (1920×5280, 19 images) |
| 404 (URL inexistante) | `.shots-bds-avocats-legacy-revue3/404/` | `.shots-bds-avocats-legacy-revue3/404/planche.png` (1920×5280, 19 images) |
| Article `/bds-avocats/legacy/nos-priorites/` | `.shots-bds-avocats-legacy-revue3/bds-avocats-item/` | `.shots-bds-avocats-legacy-revue3/bds-avocats-item/planche.png` (1920×5280, 19 images) |

Les planches ont été générées avec `python3 scripts/planche.py <sortie> <fichiers…>`. Les options `--colonnes` et `--largeur` n'ont pas été prises en compte : `planche.py` les lit comme des noms de fichiers. La largeur est donc celle par défaut.

## Chiffres par page (report.json)

| Mesure | Accueil | 404 | Article nos-priorites |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 1 (color-contrast, serious, 2 nœuds) | 0 |
| Contrast à revoir (axe) | 44 | 0 | 9 |
| LCP desktop (ms) | 100 | 44 | 44 |
| LCP mobile (ms) | 900 | 208 | 1236 |
| CLS desktop | 0,004 | 0 | 0,016 |
| CLS mobile | 0,002 | 0 | 0,01 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Cibles tactiles petites (desktop / mobile) | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) | 0 / 0 |
| Arrêts clavier | 12 | 3 | 12 |
| Focus invisible ou bloqué | aucun | aucun | aucun |
| Lien d'évitement en premier arrêt clavier | non (`skipLinkFirst: false`) | non | non |

Notes : sur l'accueil, le FPS desktop est mesuré sur GPU logiciel. Le H1 est « Avocats de Namur unis pour défendre vos intérêts ». Le titre de la 404 est « Page introuvable · KYW ».

## Audit (audit.mjs)

- Résultat : **0 FAIL, 45 WARN**. 27 pages crawlées.
- Répartition des 45 WARN (vérifiée sur le journal complet `.logs/bds-avocats-legacy-revue3-audit.log`) :
  - 27 × `missing twitter:card`.
  - 14 × meta description trop courte (40 à 46 caractères, cible 50 à 160).
  - 1 × titre de 74 caractères (cible ≤ 70) sur `/actualites/dommage-aux-biens-la-vetuste-aux-oubliettes-pas-si-vite/`.
  - 1 × saut de niveau de titre h1 → h3 sur `/contact/`.
  - 2 × au niveau du site : pas de `robots.txt`, pas de `sitemap`.
- Page la plus lourde : accueil, environ 1405 Ko (images 1326 Ko).
