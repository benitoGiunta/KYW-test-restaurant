# QA revue 1 : brasserie-le-bovesse, variante legacy

Faits seulement, extraits des `report.json` et du journal d'audit. Build : `dist/brasserie-le-bovesse/legacy/` (build sans erreur). Serveur de test : `dist` sur le port 4503 (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-le-bovesse/legacy/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue1/home/planche.png` |
| Menu `/brasserie-le-bovesse/legacy/menu/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue1/brasserie-le-bovesse-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue1/brasserie-le-bovesse-item/planche.png` |
| 404 (page absente) | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-revue1/404/planche.png` |

Contact : la page Contact (`/contact/`) n'a pas été capturée (le crawl n'a retenu que l'accueil, le menu et le 404). Elle apparaît seulement dans l'audit.

Note outil : `scripts/planche.py` lit `--colonnes` et `--largeur` comme des images ; les valeurs `4` et `480` sont signalées « ignoré » dans le journal, mais les planches sont bien produites en 4 colonnes de 480 px (1920 px de large, 19 images chacune).

## Erreurs et réseau

| Page | Erreurs console | Requêtes en échec |
|---|---|---|
| Accueil | 0 | 0 |
| Menu | 0 | 0 |
| 404 | 0 | 0 |

## Axe (WCAG)

| Page | Violations | Sérieuses | À vérifier (contraste) |
|---|---|---|---|
| Accueil | 0 | 0 | 0 |
| Menu | 0 | 0 | 0 |
| 404 | 1 | 1 | 0 |

Violation 404 : `color-contrast` (sérieuse), 2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).

## Core Web Vitals (CLS, LCP)

| Page | LCP bureau | CLS bureau | LCP mobile | CLS mobile |
|---|---|---|---|---|
| Accueil | 420 ms (img) | 0 | 828 ms (img) | 0 |
| Menu | 424 ms (p.figure-xl) | 0 | 688 ms (p.lead) | 0 |
| 404 | 24 ms (p) | 0 | 252 ms (p) | 0 |

Mobile : throttled, 4x CPU, slow 4G.

## Débordement, cibles, éléments cachés

| Page | Débordement horizontal (bureau / mobile) | Cibles tactiles trop petites (bureau / mobile) | Éléments hors écran (offenders) |
|---|---|---|---|
| Accueil | non / non | 0 / 0 | 0 / 0 |
| Menu | non / non | 0 / 0 | 0 / 0 |
| 404 | non / non | 1 / 1 | 0 / 0 |

Cible trop petite 404 : « la page d'accueil », 128 x 20 px.

## Clavier

| Page | Arrêts de tabulation | Lien d'évitement en premier | Focus invisible | Focus bloqué |
|---|---|---|---|---|
| Accueil | 12 | non | 1 : `a « Voir toute la carte »` | non |
| Menu | 12 | non | 0 | non |
| 404 | 3 | non | 0 | non |

Pas de lien d'évitement en premier position sur les trois pages.

## Survol

| Page | Survol sans changement | Survol avec changement de couleur seule | Cible masquée |
|---|---|---|---|
| Accueil | 3 : « Réserver en ligne », « Menu de Noël 55 € », « Accueil » | 2 : « 081 30 76 65 », « Brasserie Le Bovesse » | 0 |
| Menu | 0 | 5 : « Réserver » (x2), « Carte des boissons (PDF) », « Menu de Noël », « Brasserie Le Bovesse » | 0 |
| 404 | 2 : « la page d'accueil », « Réalisé par » | 0 | 0 |

## Mouvement réduit

Accueil, menu et 404 : 0 élément animé et 0 texte caché sous `prefers-reduced-motion`.

## Audit (`audit.mjs`, 3 pages crawlées)

Résultat : **0 FAIL, 19 WARN**. Poids de la page la plus lourde : environ 883 Ko (accueil), HTML 4, JS 1 (gz), CSS 5 (gz), polices 286, images 586.

Avertissements (détail) :
- Polices TTF/OTF livrées (au lieu de WOFF2) : 3 fichiers sur chacune des 3 pages, soit 9 avertissements.
- `contact/` : `og:image` absent ; phrase répétée deux fois (« 9 h 00 à 23 h 00 »).
- Site : pas de `robots.txt` ; pas de `sitemap`.
Les 19 WARN ne sont pas tous détaillés ici : la liste complète est dans le journal.

Journal complet : `/home/user/KYW-test-restaurant/.logs/brasserie-le-bovesse-legacy-revue1-audit.log`.

## Incidents de la session

- Premier passage de captures : serveur arrêté entre deux appels (`ERR_CONNECTION_REFUSED`). Relancé en détaché (`setsid nohup`), captures refaites ; seuls les résultats du second passage sont retenus.
- Les sorties sont dans `.logs/brasserie-le-bovesse-legacy-revue1-*.log`.
