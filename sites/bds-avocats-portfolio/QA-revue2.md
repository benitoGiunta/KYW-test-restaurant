# QA revue2 : bds-avocats / portfolio

Build : `sites/bds-avocats-portfolio` → `dist/bds-avocats/portfolio/` (16 pages, exit 0).
Serveur local : `dist` sur le port 4501 (arrêté après contrôle). Aucun fichier source modifié, aucun commit.

## Captures et planches

Le crawl (`--crawl --nav`) a produit des captures pour 3 dossiers seulement ; l'audit a parcouru 15 pages.

| Dossier de captures | Planche |
|---|---|
| `/home/user/KYW-test-restaurant/.shots-bds-avocats-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-portfolio-revue2/home/planche.png` |
| `/home/user/KYW-test-restaurant/.shots-bds-avocats-portfolio-revue2/bds-avocats-item/` (`/bds-avocats/portfolio/particuliers/`) | `/home/user/KYW-test-restaurant/.shots-bds-avocats-portfolio-revue2/bds-avocats-item/planche.png` |
| `/home/user/KYW-test-restaurant/.shots-bds-avocats-portfolio-revue2/404/` (URL inexistante, sonde de 404) | `/home/user/KYW-test-restaurant/.shots-bds-avocats-portfolio-revue2/404/planche.png` |

Synthèse du crawl : `/home/user/KYW-test-restaurant/.shots-bds-avocats-portfolio-revue2/summary.json`.
Journal de l'audit : `/home/user/KYW-test-restaurant/.logs/bds-avocats-portfolio-revue2-audit.log`.

## Chiffres par page (report.json)

| Page | Erreurs console | Requêtes en échec | LCP desktop / mobile (ms) | CLS desktop / mobile | Débordement x | Axe sérieux | Cibles < 44 px | Focus invisible / sans focus visible | Hover sans effet |
|---|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 64 / 996 | 0 / 0 | non | 0 (4 à vérifier : contraste) | 0 | 0 / 0 | 2 |
| particuliers | 0 | 0 | 56 / 980 | 0 / 0 | non | 0 | 0 | 0 / 0 | 2 |
| 404 | 0 | 0 | 24 / 204 | 0 / 0 | non | 1 (`color-contrast`, `.kyw-footer__note` et un `span` : #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) | 1 (« la page d'accueil », 128×20) | 0 / 0 | 2 |

Autres mesures :
- FPS (défilement) : desktop 60 à 61, mobile 60 ; `worstFrameMs` 17.
- Mouvement : `idleMotion` false ; `movingReduced` false sur les trois pages (mode réduit respecté).
- Texte masqué en mode réduit : home 32, particuliers 0, 404 0.
- Clavier : pas de lien d'évitement en premier arrêt (`skipLinkFirst` false) ; « Aller au contenu » est présent comme premier arrêt sur home et particuliers. Aucun piège (`stuck` false).
- Titres h1 : une seule par page.
- Chargement : home `settledMs` 2224 (desktop), 4092 (mobile, throttled).

## Audit (audit.mjs)

- Résultat : **0 FAIL, 23 WARN** (15 pages parcourues).
- WARN « tiret cadratin/demi-cadratin dans le texte visible » : 15 pages.
  Exemples : `/bds-avocats/portfolio/` (3), `/mentions/` (3), `/particuliers/`, `/entreprises/`, `/avocats/`, `/honoraires/`, `/contact/`, `/exposer-votre-situation/`, `/matieres/*` (1 chacun).
- WARN « phrase répétée » : 6 occurrences, sur `/bds-avocats/portfolio/` (« Voir la matière Droit des biens ») et `/avocats/` (5 phrases dont « Membre de la Conférence du jeune barreau », répétée 3 fois).
- WARN site : pas de `robots.txt`, pas de `sitemap` (dans l'audit ; `sitemap-index.xml` est pourtant généré par le build).

## Lignes FAIL

Aucune.
