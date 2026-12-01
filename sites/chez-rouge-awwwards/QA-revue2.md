# QA revue2 : chez-rouge, awwwards (faits)

Build : `scripts/q.sh chez-rouge-awwwards-revue2-build` exit 0 (5 pages, dist/chez-rouge/awwwards/).
Serveur de test : http://127.0.0.1:4502/chez-rouge/awwwards/ (arrêté après les captures).

## Pages

| Page | Dossier de captures | Planche | report.json |
|---|---|---|---|
| Accueil | /home/user/KYW-test-restaurant/.shots-chez-rouge-awwwards-revue2/home/ | /home/user/KYW-test-restaurant/.shots-chez-rouge-awwwards-revue2/home/planche.png | oui |
| Carte (chez-rouge-item) | /home/user/KYW-test-restaurant/.shots-chez-rouge-awwwards-revue2/chez-rouge-item/ | /home/user/KYW-test-restaurant/.shots-chez-rouge-awwwards-revue2/chez-rouge-item/planche.png | oui |
| 404 | /home/user/KYW-test-restaurant/.shots-chez-rouge-awwwards-revue2/404/ | /home/user/KYW-test-restaurant/.shots-chez-rouge-awwwards-revue2/404/planche.png | NON (capture interrompue) |

Incident : le shoot de la page 404 est resté bloqué plus de 15 min après sa dernière capture (02:42) ; le processus a été arrêté. Le dossier 404 contient 25 fichiers mais pas de report.json. Les captures de Accueil et Carte sont complètes.
Planches : `scripts/planche.py` ignore les options `--colonnes` et `--largeur` (traitées comme des fichiers, « ignoré 4 », « ignoré 480 ») ; les planches sont produites en 1920 × 5280 px, 19 images chacune.

## Chiffres (report.json)

| Mesure | Accueil | Carte |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 (serious 0 ; contrastNeedsReview 20) | 0 (serious 0 ; contrastNeedsReview 20) |
| CLS desktop | 0,002 | 0,011 |
| CLS mobile | 0,007 | 0,004 |
| LCP desktop | 60 ms | 52 ms |
| LCP mobile (throttled) | 1192 ms (élément img.dessin) | 860 ms (élément p) |
| Débordement horizontal mobile | non | non |
| Cibles tactiles petites mobile | 0 | 0 |
| Éléments cachés (texte) | 0 | 0 |
| Mouvement en réduit | non (hiddenText 0) | non |
| FPS scroll mobile | 60 (pire frame 17 ms) | 60 (pire frame 17 ms) |
| Focus clavier : stops / sans focus visible / focus invisible / piégé | 12 / 0 / 0 / non | 12 / 0 / 0 / non |
| Survol (cibles) | 7 | 6 |

Note du rapport : les FPS desktop tournent en headless sur GPU logiciel (plancher, pas une mesure réelle).

## Audit (audit.mjs)

4 pages explorées. Poids de la page la plus lourde : ~221 KB (html 4, JS 61 gz, CSS 6 gz, polices 43, images 108).
Résultat : 0 FAIL, 2 WARN :
- WARN site : pas de robots.txt
- WARN site : pas de sitemap (le build génère pourtant sitemap-index.xml, à vérifier côté serveur de test)
