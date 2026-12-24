# QA revue 1 : davreux-avocats / awwwards (avocat-v2)

Faits seulement. Serveur local `dist/` sur 127.0.0.1:4521 (arrêté). Build : exit 0, 6 pages (`dist/davreux-avocats/awwwards/`).

## Pages et captures

| Page du site | Dossier de captures | Planche |
|---|---|---|
| `/davreux-avocats/awwwards/` (accueil, index.html) | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-awwwards-revue1/home/planche.png` |
| `/davreux-avocats/awwwards/matieres/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-awwwards-revue1/davreux-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-awwwards-revue1/davreux-avocats-item/planche.png` |
| `/davreux-avocats/awwwards/404.html` (404 du site) | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-awwwards-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-awwwards-revue1/404-site/planche.png` |

La capture `404/` est celle de la racine de `dist/` (URL inexistante, pas une page du site) : ignorée. Sa planche existe : `/home/user/KYW-test-restaurant/.shots-davreux-avocats-awwwards-revue1/404/planche.png`.

Pages du site non capturées par le crawl (à capturer par l'agent suivant) :
- `/davreux-avocats/awwwards/cabinet/`
- `/davreux-avocats/awwwards/mentions/`
- `/davreux-avocats/awwwards/rendez-vous/`

Note : `planche.py` a reçu `--colonnes 4 --largeur 480` comme fichiers (« ignoré 4 », « ignoré 480 ») ; les planches ont été produites malgré tout (largeur 1920 px).

## Chiffres par page (report.json)

| Mesure | home | matieres | 404.html (site) | 404 racine |
|---|---|---|---|---|
| Erreurs console | 0 | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 0 | 1 (color-contrast, serious) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 | n.d. |
| LCP desktop (ms) | 68 (`p.hero__phrase`) | 40 (`h2#personnes-t.titre`) | 48 (`h1.display`) | 28 |
| LCP mobile (ms) | 864 (`p.hero__phrase`) | 892 (`p.chapo`) | 908 (`p.chapo`) | 220 |
| Load desktop / mobile (ms) | 59 / 1668 | 53 / 1649 | 63 / 1694 | 14 / 396 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 | 1 / 1 |
| WebGL activé | non | non | non | non |
| Clavier : focus invisible / sans focus visible / bloqué | aucun / aucun / non | aucun / aucun / non | aucun / aucun / non | aucun / aucun / non ; focus sort de la page |
| Clavier : premier arrêt | lien « Aller au contenu » | lien « Aller au contenu » | lien « Aller au contenu » | lien « la page d'accueil » |

Clavier, ordre des arrêts (accueil) : « Aller au contenu », logo, Matières, Cabinet, Rendez-vous, Appeler, Prendre rendez-vous, téléphone, trois cartes de matières, « Personnes ». Le lien d'évitement est le premier arrêt sur les trois pages du site.

Notes du rapport (identiques sur les quatre) : le FPS desktop tourne en rendu logiciel (plancher, non mesure) ; mobile en ralentissement CPU x4, 4G lente.

## Audit (`audit.mjs`)

Ligne de synthèse : **0 FAIL, 4 WARN**.
- WARN `/davreux-avocats/awwwards/cabinet/` : phrase répétée 3x « Avocat au barreau de Namur, Partner »
- WARN `/davreux-avocats/awwwards/cabinet/` : phrase répétée 2x « Licencié en droit de l’Université Catholique de Louvain »
- WARN site : pas de `robots.txt`
- WARN site : pas de sitemap

## Contrôle métier (`controle-metier.sh davreux-avocats awwwards`)

Sortie complète (6 lignes, aucune ligne ALERTE, « à juger » ou « montant sur » au sens strict) :
- `== davreux-avocats/awwwards : 5 pages`
- `lien 200 https://avocats.be/deontologie`
- `code de déontologie lié sur 1 page(s)`
- `polices tierces : 0`
- `404 du site : dist/davreux-avocats/awwwards/404.html`
- `§9 : Droit du bail de tous types…Expertise immobilière <de` (ligne tronquée par le script)

Journal : `/home/user/KYW-test-restaurant/.logs/davreux-avocats-awwwards-revue1-metier.log`.
