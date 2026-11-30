# QA revue 2 : loco-lunch / awwwards (captures, audit)

Build : `dist/loco-lunch/awwwards/` (exit 0, 5 pages). Serveur statique local 127.0.0.1:4502 (arrêté après usage).
Captures : `/home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-revue2/`

## Pages captées (3 dossiers, 4 pages crawlées)

| Page | Dossier de captures | Planche |
|---|---|---|
| `/loco-lunch/awwwards/` (accueil) | `/home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-revue2/home/planche.png` |
| `/loco-lunch/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-revue2/loco-lunch-item/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-revue2/loco-lunch-item/planche.png` |
| page 404 | `/home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-revue2/404/planche.png` |

Note : `scripts/planche.py` n'accepte pas `--colonnes` ni `--largeur` (ces options ont été lues comme fichiers « ignorés »). Les planches ont été produites sans ces options, en 1920 x 5280 px, 19 images chacune.

## Chiffres (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe « needs review » (contraste) | 3 | 2 | 0 |
| LCP desktop | 104 ms | 92 ms | 40 ms |
| CLS desktop | 0 | 0,003 | 0 |
| LCP mobile (throttled) | 9 820 ms | 936 ms | 244 ms |
| CLS mobile | 0 | 0,002 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés par WebGL | 0 | 0 | 0 |
| Cibles tactiles petites desktop / mobile | 8 / 8 | 0 / 0 | 1 / 1 |
| Focus clavier visible / invisible / bloqué | aucun défaut / aucun / non | aucun défaut / aucun / non | aucun défaut / aucun / non (focus sorti de la page après 2 arrêts) |
| Survol sans changement | 1 (h-06, lien « Loco ») | 2 | 2 |

Détail utile :
- Accueil, cibles petites : « Caesar », « Campagnard », « T’chin T’chin », « Dalocobert », « Pince-moi », « New-yorkais », « Rokt Laks », « El Magnifico » (desktop, 22 à 23 px de haut) ; en mobile, 8 cibles dont « Campagnard » (4 px) et « T’chin T’chin » (4 px).
- Accueil, LCP mobile 9 820 ms : l'élément LCP est une image ; chargement initial 2 060 ms, stabilisation 9 966 ms.
- Ordre de tabulation accueil : lien d'évitement « Aller au contenu » en premier ; « skipLinkFirst » est enregistré à false pour les trois pages.
- Carte : pas de violation axe ; 2 cas « needs review » en contraste.

## Audit (`audit.mjs`, 4 pages crawlées, page la plus lourde `/loco-lunch/awwwards/` ~423 KB)

- FAIL : `/loco-lunch/awwwards/carte/` : `<h3>` dupliqué (« T’chin T’chin ») ; déplacer les copies décoratives hors du titre.
- WARN (2) : site sans `robots.txt` ; site sans sitemap.
- Résumé audit : 1 FAIL, 2 WARN.
- Poids : HTML 4, JS 61 (gz), CSS 5 (gz), polices 74, images 279.

Journaux : `/home/user/KYW-test-restaurant/.logs/loco-lunch-awwwards-revue2-audit.log`, `/home/user/KYW-test-restaurant/.logs/loco-lunch-awwwards-revue2-shoot.log`.
