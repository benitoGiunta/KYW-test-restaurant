# QA revue1 : derenne-associes / legacy (captures)

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, 16 pages (journal `.logs/derenne-associes-legacy-revue1-build.log`).
Serveur : port 5872, démarré puis arrêté (PID 2851). Aucune erreur de serveur ni page d'erreur navigateur dans les planches lues.

## Pages capturées (crawl --nav, 3 dossiers)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/derenne-associes/legacy/` | `.shots-derenne-associes-legacy-revue1/home/` | `.shots-derenne-associes-legacy-revue1/home/planche.png` |
| `/domaines-dactivite/` | `.shots-derenne-associes-legacy-revue1/derenne-associes-item/` | `.shots-derenne-associes-legacy-revue1/derenne-associes-item/planche.png` |
| 404 du site `/404.html` | `.shots-derenne-associes-legacy-revue1/404-site/` | `.shots-derenne-associes-legacy-revue1/404-site/planche.png` |

Le dossier `.shots-derenne-associes-legacy-revue1/404/` est la 404 racine de dist/ (restaurants), ignorée.

## Chiffres (report.json)

| Indicateur | Accueil | Domaines d'activité | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 48 (h1) | 48 (h1) | 60 (h1) |
| LCP mobile throttlé (ms) | 736 (h1) | 604 (p) | 600 (p.lead) |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments cachés (glHidden) | aucun | aucun | aucun |
| Petites cibles tactiles | aucune | aucune | aucune |
| Focus clavier bloqué | non | non | non |
| Hauteur desktop / mobile (px) | 4011 / 6128 | 2081 / 3184 | 968 / 1700 |

Note : le champ `a11y` contient `contrastNeedsReview`, sans violation enregistrée.

## Audit (audit.mjs)

- Crawl : 15 pages depuis `http://127.0.0.1:5872/derenne-associes/legacy/`.
- Résultat : **0 FAIL, 19 WARN**.
- WARN notable : `no sitemap` (le build a pourtant créé `sitemap-index.xml` ; à vérifier côté audit).
- Page la plus lourde : `/equipe/` (~238 Ko ; 206 images, 24 polices).

## Contrôle métier (controle-metier.sh)

- montant sur `informations/honoraires/index.html`
- ALERTE préférentiel (annuaire de la personne ?) : sur deux pages collaborateur, « Barreau de Namur-Dinant », matières préférentielles « Circulation routière ; Réparation… » et « Responsabilité civile ; Assurances… ».
- Autres lignes du contrôle, pour mémoire : liens 200 vers avocats.be (aide juridique, déontologie) ; code de déontologie lié sur 1 page ; polices tierces : 0 ; mentions protection des données présentes.
- Pied KYW : surcharge de taille ≥ 17 px (`font-size:.75rem font-size:1.0625rem`).
- 404 du site : `dist/derenne-associes/legacy/404.html`.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

`/blog/`, `/contact/`, `/domaines-dactivite/circulation-routiere/`, `/equipe/`, `/informations/honoraires/`, `/informations/mission-de-lavocat/`, `/informations/publications/`, `/informations/votre-assurance-defense-en-justice/`, `/mentions-legales/`.

Le crawl a capturé 3 pages sur 12 pages HTML du build (et 15 pages vues par l'audit).
