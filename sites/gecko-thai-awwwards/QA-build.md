# QA build — gecko-thai · awwwards

Phase : test · Passe : build · Rôle : captures. Faits seulement, pas d'analyse de design.

Build : `scripts/q.sh gecko-thai-awwwards-build-build node scripts/build-site.mjs sites/gecko-thai-awwwards` : exit 0, 5 pages, sortie dans `dist/gecko-thai/awwwards/`.
Serveur de contrôle : `dist/` sur http://127.0.0.1:4502 (PID 22601, arrêté ensuite).
Journaux : `.logs/gecko-thai-awwwards-build-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| `/gecko-thai/awwwards/` (accueil) | `/home/user/KYW-test-restaurant/.shots-gecko-thai-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-awwwards-build/home/planche.png` |
| `/gecko-thai/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-awwwards-build/gecko-thai-item/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-awwwards-build/gecko-thai-item/planche.png` |
| 404 (`__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-gecko-thai-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-awwwards-build/404/planche.png` |

Non capturées par `shoot.mjs` (présentes dans l'audit seulement) : `/gecko-thai/awwwards/a-propos/`, `/gecko-thai/awwwards/reservation/`.
Résumé de la capture : `/home/user/KYW-test-restaurant/.shots-gecko-thai-awwwards-build/summary.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave) | 0 (0 grave) | 1 : `color-contrast`, impact serious, 2 nœuds |
| Contraste à vérifier (axe) | 24 | 6 | 0 |
| LCP desktop | 120 ms (img) | 64 ms (h1.display) | 44 ms (p) |
| CLS desktop | 0 | 0,008 | 0 |
| LCP mobile | 1160 ms (img) | 992 ms (p.lead) | 224 ms (p) |
| CLS mobile | 0,057 | 0,003 | 0 |
| FPS scroll desktop (floor headless) | 60 | 60 | 61 |
| FPS scroll mobile | 60 | 60 | 61 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 8 / 8 | 8 / 8 | 1 / 1 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : premiers arrêts | « Aller au contenu », « GECKO » | idem | « la page d'accueil », « Réalisé par » |
| Hover (clés contrôlées) | colorOnly, covered, cursorFollower, noHoverChange, targets | idem | idem |
| Réduction de mouvement : texte caché | 1 | 1 | 0 |

Captures d'écran : accueil 2 paires hover (h-01, h-02) et 2 captures focus clavier ; carte 7 paires hover (h-01 à h-07) et 2 captures focus clavier ; 404 2 paires hover et 2 captures focus clavier.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 16 WARN**. Pages auditées : 4. Page la plus lourde : `/gecko-thai/awwwards/`, ~294 Ko (HTML 4, JS 61 gz, CSS 6 gz, polices 64, images 159).

WARN :
- `/gecko-thai/awwwards/` : phrase répétée 10× « 11 h 30 à 14 h 30 et 17 h 30 à 21 h 30 » ; 2× « 17 h 00 à 21 h 30 » ; 10× « 11 h 00 à 14 h 00 et 17 h 00 à 21 h 30 » (3 WARN)
- `/gecko-thai/awwwards/carte/` : saut de titre h2 → h4 ; 3× « Grez-Doiceau veggie 10,00 € … » ; 3× « Grez-Doiceau 15,50 € Namur … » ; 5× « 11 h 30 à 14 h 30 … » ; 5× « 11 h 00 à 14 h 00 … » (5 WARN)
- `/gecko-thai/awwwards/a-propos/` : 5× « 11 h 30 à 14 h 30 … » ; 5× « 11 h 00 à 14 h 00 … » (2 WARN)
- `/gecko-thai/awwwards/reservation/` : saut de titre h1 → h3 ; 10× « 11 h 30 à 14 h 30 … » ; 2× « 17 h 00 à 21 h 30 » ; 10× « 11 h 00 à 14 h 00 … » (4 WARN)
- `site` : pas de robots.txt ; pas de sitemap (2 WARN)

Remarques de l'outil : les FPS desktop sont mesurés sur rendu logiciel headless (plancher, pas une mesure matérielle) ; les chiffres mobiles tiennent compte d'un ralentissement CPU 4× et 4G lente.
