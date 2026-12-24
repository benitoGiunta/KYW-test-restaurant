# QA final : gabarits/installation-electrique-d12

Build : `scripts/build-site.mjs gabarits/installation-electrique-d12` OK (12 pages, sitemap créé). Journal : `.logs/installation-electrique-d12-final-build.log`.
Serveur : `dist` sur http://127.0.0.1:4522 (HTTP 200 sur `/gabarits/installation-electrique-d12/`), arrêté après les contrôles.

## Captures et planches

Dossiers : `.shots-installation-electrique-d12-final/<page>/` (report.json, d-*.png desktop, m-*.png mobile, h-* hover, k-* focus, r-* réduit-mouvement).

| Dossier | URL | Planche |
|---|---|---|
| `home/` | `/gabarits/installation-electrique-d12/` | `.shots-installation-electrique-d12-final/home/planche.png` |
| `gabarits-item/` | `/gabarits/installation-electrique-d12/conformite/` | `.shots-installation-electrique-d12-final/gabarits-item/planche.png` |
| `404/` | `/__shoot-missing-page-…` (sonde de page absente) | `.shots-installation-electrique-d12-final/404/planche.png` |

Note : `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré ») ; les planches ont été produites en 1920 px de large, 19 images chacune.

## Chiffres par page (report.json)

| Mesure | home | conformite | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 nœuds color-contrast (`.kyw-footer__note` #6b787d sur #fbfaf8, 4,36:1 ; 4,5:1 requis) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 164 / 912 | 88 / 1000 | 52 / 240 |
| Débordement X | non / non | non / non | non / non |
| Éléments hors cadre | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites | 0 / 0 | 0 / 0 | 1 (« la page d'accueil » 128×20) / 1 |
| Focus clavier visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Piège clavier | non | non | non |
| Survol sans changement | 0 | 1 | 2 |
| Survol changement couleur seule | 0 | 1 | 0 |
| Texte caché (réduit-mouvement) | 0 | 0 | 0 |
| Mouvement réduit | non | non | non |
| H1 | « PV négatif après un achat ? » | « Mise en conformité RGIE : que faire de votre PV » | « Page introuvable » |

## Audit (`scripts/audit.mjs`)

- FAIL : 0
- WARN : 10 (journal `.logs/installation-electrique-d12-final-audit.log`)
  - Phrase répétée 2 fois : « Délai dépassé : appelez le +32 468 23 09 94 » et « Ajoutez 18 mois à la date de l’acte pour connaître votre échéance. » (accueil)
  - « Diagnostic et mise en conformité RGIE », « à partir de 55 € HTVA » (depannage-renovation)
  - « Éclairage de la cour du château d'Annevoie », « Strip LED sur un mur de magasin », « Éclairage LED salle de bains et WC » (realisations)
  - « à partir de 55 € HTVA » (tarifs)
  - Pas de robots.txt ; pas de sitemap (site)
- 11 pages explorées ; page la plus lourde : `/realisations/`, ~2199 Ko.
