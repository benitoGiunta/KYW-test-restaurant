# QA revue1 : avocat-lothe, variante legacy (avocat-v1)

Build : `scripts/q.sh avocat-lothe-legacy-revue1-build` (exit 0, 14 pages, dist/avocat-lothe/legacy/).
Serveur de contrôle : dist/ sur http://127.0.0.1:4503/avocat-lothe/legacy/ (arrêté après les contrôles).
Journaux complets : .logs/avocat-lothe-legacy-revue1-*.log.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (/avocat-lothe/legacy/) | /home/user/KYW-test-restaurant/.shots-avocat-lothe-legacy-revue1/home/ | /home/user/KYW-test-restaurant/.shots-avocat-lothe-legacy-revue1/home/planche.png |
| Page à propos (/a-propos/, gabarit item) | /home/user/KYW-test-restaurant/.shots-avocat-lothe-legacy-revue1/avocat-lothe-item/ | /home/user/KYW-test-restaurant/.shots-avocat-lothe-legacy-revue1/avocat-lothe-item/planche.png |
| 404 | /home/user/KYW-test-restaurant/.shots-avocat-lothe-legacy-revue1/404/ | /home/user/KYW-test-restaurant/.shots-avocat-lothe-legacy-revue1/404/planche.png |

Le crawl a trouvé 13 pages ; la capture (--crawl) a produit les 3 gabarits ci-dessus (accueil, item, 404).
Les planches font 1920 x 5280 px (4 colonnes, 480 px). planche.py affiche « ignoré 4 » et « ignoré 480 » : il lit les valeurs de --colonnes et --largeur comme des fichiers, sans conséquence sur le résultat.

## Chiffres par page (report.json)

| Mesure | Accueil | À propos (item) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 (serious 0 ; 5 contrastes à vérifier) | 0 (serious 0 ; 0 à vérifier) | 1 règle color-contrast (serious) : 2 nœuds .kyw-footer__note et span, #6b787d sur #fbfaf8, 4,36:1 (min 4,5:1) |
| CLS bureau / mobile | 0,005 / 0 | 0,007 / 0,009 | 0 / 0 |
| LCP bureau / mobile (ms) | 356 (h1) / 612 (h1) | 340 (img) / 652 (img) | 32 (p) / 220 (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128 x 20 px) |
| Éléments cachés (WebGL) | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : lien d'évitement en premier | non | non | non |
| FPS défilement bureau / mobile | 61 / 60 | 60 / 60 | 60 / 61 |
| Mouvement au repos | non | non | non |

Remarques : le FPS bureau tourne en headless (logiciel) et sert de plancher. LCP et CLS mobiles sont mesurés en CPU 4x, réseau lent 4G.

## Audit (audit.mjs)

Résultat : **0 FAIL, 147 WARN** sur 13 pages.
Les WARN les plus fréquents : métadonnées absentes (canonical, og:title, og:description, og:image, twitter:card) sur les pages accueil, à propos et matières ; une phrase répétée (« Conseiller de l’Ordre des avocats du barreau de Namur », 2 fois sur /a-propos/).
Détail complet : `grep WARN .logs/avocat-lothe-legacy-revue1-audit.log | cut -c1-200`.

## Anomalies relevées

1. Page 404 : contraste insuffisant (4,36:1) sur le texte de .kyw-footer__note et d'un span du pied de page KYW.
2. Page 404 : un lien « la page d'accueil » de 128 x 20 px (cible tactile inférieure à 24 px).
