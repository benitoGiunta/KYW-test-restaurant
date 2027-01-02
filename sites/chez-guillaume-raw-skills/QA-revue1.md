# QA revue 1 : chez-guillaume / raw-skills (faits, sans analyse de design)

Build : `sites/chez-guillaume-raw-skills` → `dist/chez-guillaume/raw-skills/` (5 pages construites, exit 0).
Serveur de test : `dist` sur 127.0.0.1:4504 (arrêté après les captures).
Journaux : `/home/user/KYW-test-restaurant/.logs/chez-guillaume-raw-skills-revue1-{build,shoot,audit}.log`.

## Pages capturées et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/chez-guillaume/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-chez-guillaume-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-chez-guillaume-raw-skills-revue1/home/planche.png` |
| Carte `/chez-guillaume/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-chez-guillaume-raw-skills-revue1/chez-guillaume-item/` | `/home/user/KYW-test-restaurant/.shots-chez-guillaume-raw-skills-revue1/chez-guillaume-item/planche.png` |
| 404 (page manquante) | `/home/user/KYW-test-restaurant/.shots-chez-guillaume-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-chez-guillaume-raw-skills-revue1/404/planche.png` |

Pages non capturées : `maison/` et `infos/` (présentes dans l'audit, 4 pages crawlées) n'ont pas de dossier de captures : `shoot.mjs --crawl --nav` n'a capturé que l'accueil, la carte et la 404.
La page 404 n'a dans son report.json que `errors` et `url` : pas de mesures pour cette page.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe (sérieuses) | 1 : `color-contrast` sur `.est-eteint > .jour__nom` (#7c7671 sur #f1ede6, 3,83:1, seuil 4,5:1) | 0 |
| Contrastes à vérifier (axe, needs review) | 24 | 20 |
| LCP desktop | 124 ms (img) | 60 ms (img) |
| LCP mobile (throttled) | 916 ms (img) | 888 ms (img) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 |
| Débordement horizontal | non (desktop et mobile) | non (desktop et mobile) |
| Éléments hors écran (offenders) | 0 | 0 |
| Cibles tactiles < 24 px (desktop) | 2 : téléphone `081 26 25 65` (110x22), e-mail `hello@chezguillaume.be` (202x22) | 2 : mêmes liens |
| Cibles tactiles < 24 px (mobile) | plusieurs, dont « Chez Guillaume, accueil » (144x23) et téléphone (110x22) | idem |
| Texte caché (réduction mouvement) | 0 | 0 |
| Mouvement en mode réduit | non | non |
| Mouvement au repos (idleMotion) | n/d | n/d |
| Clavier : ordre de tabulation | « Aller au contenu », accueil, carte, maison, infos, billetterie, réserver, toute la carte, … (lien d'évitement en premier) | « Aller au contenu », accueil, carte, maison, infos, billetterie, e-mail, téléphone, réserver, … |
| Hover (cibles primaires) | réserver : transform + boxShadow modifiés | e-mail : aucun changement enregistré au survol |

Note : le rapport indique que les FPS desktop sont mesurés sur rendu logiciel headless (plancher, pas une mesure matérielle) et que les valeurs mobiles sont faites à 4x de ralentissement CPU, réseau 4G lent.

## Audit (audit.mjs)

Résultat : **0 FAIL, 6 WARN**. Pages crawlées : 4.

WARN :
- `/chez-guillaume/raw-skills/` : 3 tirets em/en dans le texte visible
- `/chez-guillaume/raw-skills/carte/` : 4 tirets em/en
- `/chez-guillaume/raw-skills/maison/` : 2 tirets em/en
- `/chez-guillaume/raw-skills/infos/` : 5 tirets em/en
- site : pas de `robots.txt`
- site : pas de `sitemap`

Poids : page la plus lourde ~386 Ko (accueil) ; images 345 Ko ; polices 30 Ko ; JS 1 (gz) ; CSS 5 (gz).

## Erreurs de capture (non bloquantes)

- Le premier `shoot.mjs` a échoué (ERR_CONNECTION_REFUSED) : le serveur n'était pas encore démarré (la commande de démarrage a été bloquée par un hook avant exécution). Relancé ensuite ; les captures ci-dessus viennent de la seconde passe.
