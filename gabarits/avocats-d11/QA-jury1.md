# QA jury 1 — gabarit avocats-d11

Faits seulement. Aucune source modifiée.

## Build

- Commande : `scripts/q.sh avocats-d11-jury1-build node scripts/build-site.mjs gabarits/avocats-d11` : exit 0, 18 pages construites en 5,34 s. Journal : `.logs/avocats-d11-jury1-build.log`. Aucune erreur.
- Serveur : `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4520`, PID 22280, arrêté après les contrôles. HTTP 200 sur `/gabarits/avocats-d11/`.

## Captures et planches

Le script `shoot.mjs` a produit 3 dossiers de pages (les 17 pages crawlées n'ont pas toutes été capturées) :

| Page | Dossier captures | Planche | report.json |
|---|---|---|---|
| Accueil `/gabarits/avocats-d11/` | `.shots-avocats-d11-jury1/home/` | `.shots-avocats-d11-jury1/home/planche.png` | `.shots-avocats-d11-jury1/home/report.json` |
| Matières `/gabarits/avocats-d11/matieres/` | `.shots-avocats-d11-jury1/gabarits-item/` | `.shots-avocats-d11-jury1/gabarits-item/planche.png` | `.shots-avocats-d11-jury1/gabarits-item/report.json` |
| 404 `/__shoot-missing-page-…` | `.shots-avocats-d11-jury1/404/` | `.shots-avocats-d11-jury1/404/planche.png` | `.shots-avocats-d11-jury1/404/report.json` |

Planches : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 »). Les trois planches ont été produites (1920×5280, 19 images chacune) avec les options par défaut.

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast` ×2 : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 296 | 204 | 60 |
| LCP mobile (ms, throttled) | 1140 | 1064 | 284 |
| Débordements horizontaux | non / non | non / non | non / non |
| Éléments en débordement | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Éléments WebGL cachés | 0 / 0 | 0 / 0 | 0 / 0 |
| Texte caché (mode réduit) | 0 | 0 | 0 |
| Mouvement en mode réduit | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 (h-01, h-02) |
| Mouvement au repos | oui (à partir de « top ») | non | non |
| Premier écran stabilisé (ms, desktop / mobile) | 3035 / 4477 | 2675 / 4167 | 2279 / 2813 |

Contraste axe à vérifier manuellement (« needs review ») : 24 sur l'accueil, 28 sur Matières, 0 sur la 404.

## Audit (`scripts/…/audit.mjs`, journal `.logs/avocats-d11-jury1-audit.log`)

- Résultat : **0 FAIL, 22 WARN**. 17 pages crawlées ; page la plus lourde `/gabarits/avocats-d11/avocats/` (~258 Ko).
- WARN « phrase répétée » (11) : `/` (2 entrées : citation « J'ai commis un crime… », « Qui vous défend… » ×4 ; « Mon assureur RC Incendie… » ×2 ; « Mon assurance RC Professionnelle… » ×2) ; `/matieres/` (4 : « Bail, voisinage… », « Obligations professionnelles… », « Me Grégory de Fauconval… » ×2 ; soit 4 lignes) ; `/avocats/` (3 : « Droit des assurances… » ×4, « Droit de l’indemnisation… » ×2, « Droit du bail… » ×2).
- WARN titre trop long (>70 car.) : `/message/accident-de-la-route/` (72), `/message/tribunal-correctionnel/` (73), `/message/detention-preventive/` (71).
- WARN site : pas de `robots.txt`, pas de `sitemap` (le build indique pourtant `sitemap-index.xml` créé dans `gabarits/avocats-d11/dist`).

Total annoncé : 22 WARN. Lignes WARN visibles dans la sortie de l'audit : 16 (11 répétitions, 3 titres, 2 site). Les 6 autres ne sont pas identifiées dans la sortie lue.
