# QA build : gilson-avocat / awwwards (avocat-v2, passe build)

Build : `scripts/q.sh gilson-avocat-awwwards-build-build node scripts/build-site.mjs sites/gilson-avocat-awwwards` : exit 0, 6 pages (dist/gilson-avocat/awwwards/).
Serveur : port 6171, journal « serving » ok, arrêté après captures.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/gilson-avocat/awwwards/` | /home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-build/home/ | /home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-build/home/planche.png |
| Matières `/matieres/` | /home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-build/gilson-avocat-item/ | /home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-build/gilson-avocat-item/planche.png |
| 404 du site `/404.html` | /home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-build/404-site/ | /home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-build/404-site/planche.png |
| 404 racine (URL inconnue, hors site, ignorée) | /home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-build/404/ | /home/user/KYW-test-restaurant/.shots-gilson-avocat-awwwards-build/404/planche.png |

Note : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré ») ; les planches ont été produites avec les dimensions par défaut (1920 px de large).

## Chiffres (report.json)

| Page | Console (erreurs) | Requêtes en échec | Axe violations / serious | Axe contrast à revoir | CLS bureau / mobile | LCP bureau / mobile (élément) | Débordement X bureau / mobile | Éléments hors cible (bureau / mobile) |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 / 0 | 52 | 0 / 0 | 116 ms (p.affiche__numero) / 852 ms (p) | non / non | 0 / 0 |
| Matières | 0 | 0 | 0 / 0 | 17 | 0 / 0 | 32 ms (p.lead) / 808 ms (p.lead) | non / non | 0 / 0 |
| 404 racine | 0 | 0 | 1 / 1 (color-contrast) | 0 | 0 / 0 | 104 ms (p) / 212 ms (p) | non / non | 1 / 1 (« la page d'accueil » 128x20) |
| 404 du site | 0 | 0 | 0 / 0 | 9 | 0 / 0 | 36 ms (h1.display) / 900 ms (h1.display) | non / non | 0 / 0 |

Chargement (loadMs) bureau / mobile : accueil 89 / 1850 ; matières 61 / 1591 ; 404 site 55 / 1667.

Clavier (accueil) : pas de focus invisible, pas de focus sans indicateur visible, pas de blocage ; lien d'évitement « Aller au contenu » en premier.
Clavier (matières) : idem, pas de focus invisible ni bloqué.
Clavier (404 site) : idem.
Clavier (404 racine) : sortie du focus hors page (« body: focus left the page »), pas de focus invisible.

Axe, détail des violations : 404 racine, color-contrast (serious), 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis. Aucune violation axe sur accueil, matières, 404 site.

## Audit (audit.mjs)

Lignes FAIL : aucune. Résultat : `0 FAIL, 5 WARN`.

WARN (5) :
- `/gilson-avocat/awwwards/matieres/` : phrase répétée 2x « Droit des contrats et droit commercial »
- `/gilson-avocat/awwwards/cabinet/` : phrase répétée 2x « Avocat associé au barreau de Namur-Dinant »
- `/gilson-avocat/awwwards/cabinet/` : phrase répétée 3x « Droit du travail Droit de la sécurité sociale »
- site : pas de robots.txt
- site : pas de sitemap

Poids de la page la plus lourde : `/gilson-avocat/awwwards/cabinet/`, ~391 Ko ; HTML 5, JS 61 (gz), CSS 5 (gz), polices 40, images 280.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/gilson-avocat/awwwards/cabinet/`
- `/gilson-avocat/awwwards/mentions/`
- `/gilson-avocat/awwwards/rendez-vous/`

## Contrôle métier

Commande : `Q_TAIL=60 scripts/q.sh gilson-avocat-awwwards-build-metier bash agents/avocat/v2/controle-metier.sh gilson-avocat awwwards` : exit 0. Journal : /home/user/KYW-test-restaurant/.logs/gilson-avocat-awwwards-build-metier.log

Lignes du contrôle (aucune ligne ALERTE, « à juger » ou « montant sur » au sens strict) :
- == gilson-avocat/awwwards : 5 pages
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : dist/gilson-avocat/awwwards/404.html
- §9 : « nous en prendrons connaissance dans les meilleurs délais… » (extrait tronqué par le script)
- §9 : « sanctions ONEM)Pension, revenu garanti aux personnes âgées… » (extrait tronqué)
- §9 : « t (U.C.L.)Diplôme d’études spécialisées en droit social (ULg)</dd » (extrait tronqué)

Remarque : le contrôle annonce « 5 pages » alors que dist en contient 6 (404.html compris) ; les extraits §9 contiennent des fragments de balisage HTML.
