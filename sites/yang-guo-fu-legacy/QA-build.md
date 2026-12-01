# QA build : yang-guo-fu / legacy (passe build, phase test)

Build : `scripts/build-site.mjs sites/yang-guo-fu-legacy` → `dist/yang-guo-fu/legacy/` (exit 0, 2 pages Astro + sitemap).
Serveur de contrôle : `serve.mjs dist --port 4503`, arrêté après les captures.
Journaux complets : `.logs/yang-guo-fu-legacy-build-*.log`.

## Pages et captures

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/yang-guo-fu/legacy/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-build/home/planche.png` |
| Contact (dossier `yang-guo-fu-item`) | `/yang-guo-fu/legacy/contact/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-build/yang-guo-fu-item/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-build/yang-guo-fu-item/planche.png` |
| 404 (contrôle) | `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-build/404/planche.png` |

Rapports : `<dossier>/report.json` (un par page), synthèse `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-build/summary.json`.

## Chiffres (report.json)

| Mesure | Accueil | Contact | 404 |
|---|---|---|---|
| Erreurs console | 14 (toutes 403) | 56 (toutes 403) | 0 |
| Requêtes en échec | 14, toutes `google.com/maps/vt` (403) | 56, toutes `google.com/maps/vt` (403) | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 : `color-contrast`, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| LCP desktop (ms, élément) | 512 (img) | 448 (h1) | 32 (p) |
| LCP mobile (ms, élément) | 828 (img) | 796 (h1) | 216 (p) |
| CLS desktop | 0 | 0,001 | 0 |
| CLS mobile | 0,001 | 0,003 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 1 / 0 | 1 / 0 | 1 / 1 |
| Éléments de débordement (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus bloqué / focus invisible / sans focus visible | non / 0 / 0 | non / 0 / 0 | non / 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol : cibles / changement uniquement par la couleur / sans changement / couvertes | 7 / 3 / 4 / 0 | 7 / 4 / 3 / 0 | 2 / 0 / 2 / 0 |
| Mouvement réduit : écran encore animé à 1,5 s | non | non | non |
| WebGL actif (desktop / mobile) | non / non | non / non | non / non |
| Image rafraîchie (FPS desktop / mobile, moyenne) | 60 / 61 | 61 / 60 | 60 / 61 |
| Chargement (load, ms desktop / mobile) | 809 / 1621 | 1667 / 2241 | 17 / 406 |

Remarque : les 14 et 56 « erreurs » sont des messages console 403 des tuiles Google Maps (clé d'API du plan de la carte intégrée, requêtes refusées en environnement de test). Aucune autre requête n'échoue.

## Audit (`audit.mjs` sur l'accueil)

- FAIL : 0
- WARN : 25 (dont `no canonical link`, `missing og:title`, `missing og:description`, `missing og:image`, lignes complètes dans `/home/user/KYW-test-restaurant/.logs/yang-guo-fu-legacy-build-audit.log`)

## Notes de passe

- Une première tentative de capture a échoué (`ERR_CONNECTION_REFUSED`) : le serveur n'était pas encore lancé. Elle a été relancée après démarrage du serveur ; les captures et rapports ci-dessus sont ceux de la seconde passe.
- `scripts/planche.py` affiche des lignes « ignoré 4 / 480 » : les valeurs de `--colonnes` et `--largeur` sont lues comme fichiers. Les planches sont produites correctement (1920 px de large, 4 colonnes de 480 px) ; le script n'a pas été modifié.
- Aucun fichier source modifié, rien commité.
