# QA build : cote-meuse / legacy (phase test, passe build)

Serveur local : `dist/` servi sur http://127.0.0.1:4503/cote-meuse/legacy/ (arrêté après les captures).
Build : exit 0, 8 pages construites (`scripts/build-site.mjs`), sortie `dist/cote-meuse/legacy/`.

## Pages captées et audit

Le crawl a trouvé 7 pages ; les dossiers de captures regroupent les pages par type.

| Page (URL) | Dossier captures | Planche |
|---|---|---|
| Accueil `/cote-meuse/legacy/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-build/home/planche.png` |
| Page carte `/cote-meuse/legacy/carte/` (gabarit item) | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-build/cote-meuse-item/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-build/cote-meuse-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-build/404/planche.png` |

Rapport d'audit complet : `/home/user/KYW-test-restaurant/.logs/cote-meuse-legacy-build-audit.log`.
Résumé audit : 0 FAIL, 52 WARN (7 pages crawlées ; WARN fréquents : `og:image` et `twitter:card` manquants).

## Chiffres par page (summary.json et report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe sérieuses | 1 : `label-content-name-mismatch` (`.brand`) | 1 : même règle (`.brand`) | 1 : `color-contrast` x2 (`.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS mobile | 0,002 | 0,031 | 0 |
| LCP mobile (ms) | 760 | 740 | 212 |
| LCP desktop | non mesuré (champ null) | non mesuré | non mesuré |
| CLS desktop | non mesuré (champ null) | non mesuré | non mesuré |
| FPS desktop / mobile | 61 / 61 | 61 / 60 | 61 / 61 |
| Débordement horizontal | non | non | non |
| Cibles tactiles < seuil | 0 | 0 | 1 |
| Texte caché réduit | 0 | 0 | 0 |
| Mouvement réduit | non | non | non |
| Lien d'évitement premier focus | non | non | non |
| Focus non visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Survol sans changement | 3 | 3 | 2 |
| Information par couleur seule | 4 | 4 | 0 |
| Animation au repos | non | non | non |
| Focus clavier bloqué | non | non | non ; focus sort de la page après le lien « Réalisé par » |

Remarques factuelles : sur l'accueil, la carte et la 404, le focus clavier parcourt les liens du bandeau et des CTA ; la carte termine sur « 081/61 57 95 ». Les mesures LCP/CLS desktop ne sont pas renseignées dans les rapports.

## Lignes FAIL de l'audit
Aucune (0 FAIL).

## Nombre de WARN de l'audit
52 WARN.

## Pièges rencontrés (outil)
- `scripts/planche.py` ignore les options `--colonnes` et `--largeur` : la parsing lit `opts` sur `sys.argv[1:-1]` et les valeurs passent comme images (« ignoré 4 », « ignoré 480 »). Les planches sont sorties avec la disposition par défaut (1920 px de large, 19 images chacune).
- Le hook de sobriété refuse `curl` hors enveloppe `scripts/q.sh`.
