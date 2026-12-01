# QA revue 2 — la-toque-noire-legacy

Faits uniquement (captures, rapports `report.json`, audit). Build : `dist/la-toque-noire/legacy/`, servi en local sur le port 4503 (serveur arrêté après les captures). Aucune modification de source, aucun commit.

## Build

- `scripts/build-site.mjs sites/la-toque-noire-legacy` : exit 0, 4 pages construites (404, avis, contact, index), `sitemap-index.xml` créé.

## Pages capturées

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | http://127.0.0.1:4503/la-toque-noire/legacy/ | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-legacy-revue2/home/planche.png` |
| Avis | http://127.0.0.1:4503/la-toque-noire/legacy/avis/ | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-legacy-revue2/la-toque-noire-item/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-legacy-revue2/la-toque-noire-item/planche.png` |
| 404 | http://127.0.0.1:4503/__shoot-missing-page-1796160747338 | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-legacy-revue2/404/planche.png` |

Remarque sur les planches : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches ont été produites avec les réglages par défaut (1920 px de large, 19 images, 5280 px de haut).

## Chiffres par page (desktop / mobile)

| Mesure | Accueil | Avis | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Axe serious | 0 | 0 | 1 |
| Contraste à vérifier (needs review) | 4 | 0 | 0 |
| LCP desktop / mobile (ms) | 428 / 700 | 248 / 780 | 40 / 212 |
| CLS desktop / mobile | 0,007 / 0 | 0,014 / 0,033 | 0 / 0 |
| Élément LCP mobile | `h1#h-hero` | `p.avis-texte` | `p` |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments mobiles offenders | 0 | 0 | 0 |
| Petites cibles desktop / mobile | 1 / 1 (« Vins », 24x44) | 0 / 0 | 1 / 1 |
| FPS scroll mobile | 61 | 60 | 61 |
| Pile clavier (arrêts de focus) | 12 | 12 | 3 |
| Focus sans contour visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Premier arrêt = lien d'évitement | non (champ `skipLinkFirst` = false ; premier arrêt : « Aller au contenu ») | non | non |
| Mouvement en réduit (`reduced.moving`) | non | non | non |
| Texte caché en réduit (`reduced.hiddenText`) | 0 | 0 | 0 |

Notes des rapports : le FPS desktop tourne en headless sur GPU logiciel (plancher, non mesure matérielle) ; le mobile tourne à 4x de ralentissement CPU, en 4G lente.

## Audit (`scripts/audit.mjs`)

- Résumé : **0 FAIL, 21 WARN**. Journal : `/home/user/KYW-test-restaurant/.logs/la-toque-noire-legacy-revue2-audit.log`.
- Pages auditées : 3 (`/la-toque-noire/legacy/`, `/avis/`, `/contact/`). Poids de la page la plus lourde : ~852 Ko.
- Exemples de WARN : phrase répétée (« Chaussée de Nivelles 338 5020 Namur (Temploux) », 2 fois sur l'accueil et le contact) ; horaires répétés 5 fois sur l'accueil.
