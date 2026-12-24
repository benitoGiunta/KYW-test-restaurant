# QA revue 1 : avocats-svs-legacy (variante legacy, avocat-v1)

Build : `scripts/build-site.mjs sites/avocats-svs-legacy` OK (exit 0, sortie `dist/avocats-svs/legacy/`).
Serveur de contrôle : `dist/` sur http://127.0.0.1:4503/ (arrêté après contrôle).
Mesures desktop : FPS headless (plancher, pas une mesure matérielle). Mobile : throttling 4x CPU, slow 4G.

## Pages

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /avocats-svs/legacy/ | `/home/user/KYW-test-restaurant/.shots-avocats-svs-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-legacy-revue1/home/planche.png` |
| Mentions légales | /avocats-svs/legacy/mentions/ | `/home/user/KYW-test-restaurant/.shots-avocats-svs-legacy-revue1/avocats-svs-item/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-legacy-revue1/avocats-svs-item/planche.png` |
| 404 | URL inexistante (`__shoot-missing-page-*`) | `/home/user/KYW-test-restaurant/.shots-avocats-svs-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-legacy-revue1/404/planche.png` |

## Chiffres (report.json)

| Mesure | Accueil | Mentions | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| LCP desktop | 48 ms (h1) | 52 ms (h1) | 44 ms (p) |
| LCP mobile | 688 ms (h1) | 664 ms (p) | 236 ms (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop / mobile | 61 / 60 | 61 / 60 | 61 / 61 |
| Débordement horizontal | non (desktop et mobile) | non | non |
| Éléments débordants | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil », 128x20, desktop et mobile) |
| Hauteur page desktop / mobile | 4251 / 5841 px | 1797 / 2019 px | 900 / 844 px |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Focus sans indicateur visible | aucun | aucun | aucun |
| Focus invisible | aucun | aucun | aucun |
| Focus bloqué | non | non | non |
| Lien d'évitement en premier | false (le premier arrêt est « Aller au contenu ») | false | false |
| Mouvement réduit (texte masqué / animé) | 0 / non | 0 / non | 0 / non |

Survols : Accueil, 6 cibles testées ; Mentions, cibles testées dont « SVS Avocats, accueil » (react `moves`, opacité modifiée). 404 : 2 cibles, `noHoverChange` renseigné (aucun changement au survol).

Transitions : captures `d-90-transition-*` et `d-91-after-nav` / `d-92-back` présentes dans le dossier Accueil (pas de chiffre extrait).

## Audit (audit.mjs)

- Pages crawlées : 2 (Accueil et Mentions ; le 404 n'est pas crawlé par l'audit).
- Résultat : 0 FAIL, 2 WARN.
- WARN : `site` : pas de robots.txt ; `site` : pas de sitemap.
- Page la plus lourde : `/avocats-svs/legacy/`, ~58 Ko ; HTML 3, JS 1 (gz), CSS 4 (gz), polices 34, images 16.

## Lignes FAIL

Aucune.

## Résumé des points de fait

- Un seul défaut axe : contraste de `.kyw-footer__note` et d un `span` (#6b787d sur #fbfaf8, 4,36:1 au lieu de 4,5:1), sur la page 404 uniquement. Axe ne remonte aucune violation sur Accueil ni Mentions.
- Un ciblage tactile petit sur la 404 (« la page d'accueil », 128x20).
- Aucun débordement horizontal, aucun CLS, aucune erreur console ni requête en échec.
- Le dossier Mentions est nommé `avocats-svs-item` par le script de capture (crawl `--nav`).

## Pièges de l'outillage (constatés)

- Premier lancement de `shoot.mjs` et `audit.mjs` : `ERR_CONNECTION_REFUSED`, le serveur de prévisualisation s'était arrêté. Relancé en détaché (`setsid`), puis contrôle HTTP 200 avant capture.
- `scripts/planche.py` lit `--colonnes` et `--largeur` par appariement positionnel : les valeurs `4` et `480` sont signalées comme « ignorées » (fichiers introuvables) mais la planche est produite en 1920 px de large.
