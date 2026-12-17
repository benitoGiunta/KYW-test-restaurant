# QA revue 1 : zorba-jambes / awwwards (faits seuls)

Build : `scripts/q.sh zorba-jambes-awwwards-revue1-build` exit 0 (5 pages, sitemap-index.xml créé).
Serveur de test : `dist/` sur http://127.0.0.1:4502/zorba-jambes/awwwards/ (arrêté après les captures).
Commandes et journaux : `.logs/zorba-jambes-awwwards-revue1-{build,shoot,audit,planche-*}.log`.

## Pages capturées (3)

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /zorba-jambes/awwwards/ | /home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-revue1/home/ | /home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-revue1/home/planche.png |
| La carte | /zorba-jambes/awwwards/carte/ | /home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-revue1/zorba-jambes-item/ | /home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-revue1/zorba-jambes-item/planche.png |
| 404 | /__shoot-missing-page-… | /home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-revue1/404/ | /home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-revue1/404/planche.png |

Chaque planche regroupe les 19 PNG du dossier (d-* et m-*). Les options `--colonnes 4 --largeur 480` n'ont pas été reconnues par `scripts/planche.py` : elles ont été lues comme des fichiers et ignorées (« ignoré 4 », « ignoré 480 »). Les planches font 1920 × 5280 px.

## Chiffres (report.json)

| Mesure | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes gravités) | 0 | 0 | 1 (color-contrast, serious) |
| Contraste « à vérifier » (axe) | 26 | 245 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (élément) | 48 ms (h1.enseigne) | 84 ms (h1.t-mega) | 24 ms (p) |
| LCP mobile throttled (élément) | 1348 ms (img) | 888 ms (p.lede) | 208 ms (p) |
| Chargement desktop / mobile throttled | 85 ms / 2219 ms | 68 ms / 1899 ms | 11 ms / 395 ms |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran débordants | 0 | 0 | 0 |
| Cibles tactiles trop petites | 0 | 0 | 1 (« la page d'accueil », 128 × 20) |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| FPS défilement desktop (pire frame) | 60 (17 ms) | 60 (17 ms) | 61 (17 ms) |
| Mouvement réduit : texte caché / animé | 0 / non | 0 / non | 0 / non |
| Survol : sans changement / couleur seule / recouvert | 0 / 1 / 0 | 0 / 1 / 0 | 2 / 0 / 0 |
| Clavier : arrêts de focus | 12 | 12 | 2 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |

Notes : le FPS desktop est mesuré en headless sur GPU logiciel (note du rapport). Le premier arrêt de Tab est « Aller au contenu » sur les trois pages ; le champ `skipLinkFirst` du rapport vaut false sur les trois.

## Audit (audit.mjs)

- Résultat : 0 FAIL, 2 WARN.
- WARN « no robots.txt » (site).
- WARN « no sitemap » (site). Le build a pourtant écrit `sitemap-index.xml` dans `dist/` ; l'audit ne le reconnaît pas.
- Audit : 4 pages explorées ; page la plus lourde `/zorba-jambes/awwwards/`, ~1427 KB (html 5, JS 61 gz, CSS 6 gz, polices 54, images 1300).

## Limites

- Pas d'analyse de design, conformément à la consigne.
