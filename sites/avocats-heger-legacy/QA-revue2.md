# QA revue 2 — avocats-heger · legacy

Build : `scripts/build-site.mjs sites/avocats-heger-legacy` (OK, 14 pages). Serveur local : `dist/` sur le port 4503, arrêté après usage.
Captures : `/home/user/KYW-test-restaurant/.shots-avocats-heger-legacy-revue2/`. Audit : `.logs/avocats-heger-legacy-revue2-audit.log`.

## Pages capturées (shoot `--crawl --nav`, 3 pages)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocats-heger/legacy/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-legacy-revue2/home/planche.png` |
| Matières `/avocats-heger/legacy/matieres/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-legacy-revue2/avocats-heger-item/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-legacy-revue2/avocats-heger-item/planche.png` |
| Page inexistante (404, URL `/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-avocats-heger-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-legacy-revue2/404/planche.png` |

Les planches font 1920 × 5280 px (4 colonnes, 19 images chacune).

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (serious : `color-contrast`) |
| Contraste à vérifier | 0 | 0 | 0 |
| CLS desktop / mobile | 0,001 / 0,009 | 0,001 / 0,001 | 0 / 0 |
| LCP desktop / mobile (ms) | 368 / 748 | 324 / 676 | 36 / 208 |
| Débordement horizontal | non | non | non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Focus clavier invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué | non | non | non |
| Survol sans changement visible | 3 cibles | 3 cibles | 2 cibles |

Détails :
- **Accueil** : survol sans changement sur `a « +32 (0)81 23 08 13 »` (h-03), `a « Heger Association, cabinet d’avocats… »` (h-04), `a « +32 (0)81 23 08 13 »` (h-07). Les cibles primaires « Prendre rendez-vous » (h-01) et « Appeler le cabinet » (h-02) changent de couleur de fond et de bordure.
- **Matières** : survol sans changement sur `a « Heger Association… »` (h-02), `a « Matières »` (h-03), `a « +32 (0)81 23 08 13 »` (h-05).
- **404** : contraste insuffisant sur `.kyw-footer__note` et un `span` (`#6b787d` sur `#fbfaf8`, 4,36:1, seuil 4,5:1). Cible trop petite : « la page d'accueil » (128 × 20 px). Le texte du pied de page KYW est donc concerné, le composant `packages/kyw-footer` étant partagé.
- Les mesures de FPS desktop sont faites sur rendu logiciel (plancher, non représentatif). Le FPS de défilement est de 60 sur les trois pages.

## Audit (`audit.mjs`)

- Pages crawlées : 13 (`/avocats-heger/legacy/`, matières, mentions, honoraires, etc.).
- Résultat : **0 FAIL, 44 WARN**.
- Les WARN relevés dans le journal sont de la même nature : « ttf/otf font shipped (use woff2) » sur les pages de matières et mentions (fontes `O4ZMFGj5hxF0…`), répétés par page.
- Page la plus lourde : `/avocats-heger/legacy/` (~266 Ko ; HTML 3, JS 1 gz, CSS 5 gz, polices 205, images 52).

## Pièges

- Le serveur `serve.mjs` s'est arrêté seul après le shoot (`Node.js v22.24.0` dans son journal) ; le PID restant (19774) a été tué explicitement.
- Le crawl a produit une page 404 de contrôle qui apparaît comme une capture à part entière. Elle contient le seul défaut axe et la seule cible trop petite du lot.
- La commande `curl` est refusée par le hook de sobriété hors enveloppe `q.sh` ; l'appel a été relancé via `q.sh`.

Aucun fichier source modifié, aucun commit.
