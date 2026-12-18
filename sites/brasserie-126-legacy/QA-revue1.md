# QA revue 1 — brasserie-126 (legacy)

Faits mesurés sur `dist/brasserie-126/legacy/` servi en local (`http://127.0.0.1:4503/brasserie-126/legacy/`, serveur arrêté après les captures). Build : `scripts/q.sh brasserie-126-legacy-revue1-build`, exit 0.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/brasserie-126/legacy/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-126-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-legacy-revue1/home/planche.png` |
| 404 (`__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-brasserie-126-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-legacy-revue1/404/planche.png` |

Note : les planches ont été générées sans les options `--colonnes 4 --largeur 480` (`scripts/planche.py` lit ses options de façon naïve et les a prises pour des fichiers) ; le rendu reste exploitable (1920 px de large).

Une seule page est crawlée par `audit.mjs` (l'accueil). Le lien `/privacy/` présent dans le build n'a pas été capturé ni audité.

## Accueil (`home`)

| Mesure | Bureau | Mobile (throttlé) |
|---|---|---|
| LCP | 404 ms (img) | 720 ms (img) |
| CLS | 0 | 0 |
| Débordement horizontal | non | non |
| Éléments débordants | 0 | 0 |
| Cibles tactiles trop petites | 0 | 0 |
| Éléments GL cachés | 0 | 0 |

- Erreurs console : 0 ; requêtes en échec : 0.
- Axe : 0 violation (`a11y` vide).
- Texte masqué en mouvement réduit : 0 ; animation active en mouvement réduit : non.
- Clavier : 12 arrêts de tabulation ; lien d'évitement en premier : non ; focus visible manquant : 0 ; focus invisible : 0 ; piège de focus : non.
- Survol : captures `h-*` présentes (nombre de cibles non relevé).

## Page 404 (`404`)

| Mesure | Bureau | Mobile (throttlé) |
|---|---|---|
| LCP | 28 ms (p) | 204 ms (p) |
| CLS | 0 | 0 |
| Débordement horizontal | non | non |
| Éléments débordants | 0 | 0 |
| Cibles tactiles trop petites | 1 (« la page d'accueil » 128×20) | 1 (idem) |
| Éléments GL cachés | 0 | 0 |

- Erreurs console : 0 ; requêtes en échec : 0.
- Axe : 1 violation `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).
- Texte masqué en mouvement réduit : 0 ; animation active : non.
- Clavier : 3 arrêts (« la page d'accueil », « Réalisé par », sortie du document) ; lien d'évitement : non ; focus visible manquant : 0 ; focus invisible : 0 ; piège : non.

## Audit (`audit.mjs`, accueil)

Résultat : **0 FAIL, 9 WARN**. Poids de la page la plus lourde : ~306 Ko ; fonts 231 ; images 65.

Les 9 WARN :
1. `no canonical link`
2. `missing og:image`
3. `missing twitter:card`
4. Phrase répétée 5 fois : « 12 h 00 à 14 h 30 et 18 h 00 à 20 h 30 »
5. `no robots.txt` (site)
6. `no sitemap` (site ; `sitemap-index.xml` est pourtant généré dans `dist/` au build, voir journal `brasserie-126-legacy-revue1-build`)
7. Police TTF `o-0mIpQmx24alC5A4PNB6Ryti20_6n1iPErcz6L1SoM-jCpoiyCjA99d.ttf` (utiliser woff2)
8. Police TTF `o-0mIpQmx24alC5A4PNB6Ryti20_6n1iPHjcz6L1SoM-jCpoiyD9A99d.ttf` (utiliser woff2)
9. Police TTF `o-0mIpQmx24alC5A4PNB6Ryti20_6n1iPHjcz6L1SoM-jCpoiyDPA99d.ttf` (utiliser woff2)

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/brasserie-126-legacy-revue1-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/brasserie-126-legacy-revue1-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/brasserie-126-legacy-revue1-audit.log`

Incident de procédure (corrigé) : la première tentative de captures a échoué (`ERR_CONNECTION_REFUSED`, 2 FAIL d'audit) car le serveur, lancé en arrière-plan dans un sous-shell, s'était arrêté ; relancé avec `setsid nohup`, il répond HTTP 200 et les captures et l'audit ci-dessus sont issus de cette deuxième exécution.
