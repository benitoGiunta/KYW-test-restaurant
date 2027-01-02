# QA build : le-darville / raw-skills

Build : `scripts/build-site.mjs sites/le-darville-raw-skills` exit 0 (5 pages, 973 ms). Sortie : `dist/le-darville/raw-skills/`.
Serveur local : port 4504, arrêté après captures (PID 16926).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (/le-darville/raw-skills/) | /home/user/KYW-test-restaurant/.shots-le-darville-raw-skills-build/home/ | /home/user/KYW-test-restaurant/.shots-le-darville-raw-skills-build/home/planche.png |
| Carte (/le-darville/raw-skills/carte/) | /home/user/KYW-test-restaurant/.shots-le-darville-raw-skills-build/le-darville-item/ | /home/user/KYW-test-restaurant/.shots-le-darville-raw-skills-build/le-darville-item/planche.png |
| 404 (page manquante) | /home/user/KYW-test-restaurant/.shots-le-darville-raw-skills-build/404/ | /home/user/KYW-test-restaurant/.shots-le-darville-raw-skills-build/404/planche.png |

Journal shoot : `.logs/le-darville-raw-skills-build-shoot.log`. Audit : `.logs/le-darville-raw-skills-build-audit.log`.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (color-contrast, 2 noeuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe contrastNeedsReview | 29 | 18 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms, élément) | 76 (img.photo) | 100 (img.photo) | 40 (p) |
| LCP mobile (ms, élément) | 1272 (img.photo) | 848 (h2#titre-vedette) | 224 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (glHidden) desktop | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Mouvement réduit : texte caché / animé | 0 / non | 0 / non | 0 / non |

Le 404 n'a pas de lien d'évitement (« Aller au contenu ») : le premier arrêt clavier est « la page d'accueil ».
Le 404 : « (body: focus left the page) » au troisième arrêt clavier.

## Audit (audit.mjs)

- 4 pages explorées depuis http://127.0.0.1:4504/le-darville/raw-skills/ ; page la plus lourde : /le-darville/raw-skills/ (~893 KB, 5 HTML, 1 JS gz, 5 CSS gz, 52 polices, 831 images).
- FAIL : 0
- WARN : 3
  - /le-darville/raw-skills/ : phrase répétée 2 fois : « Jeudi soir, vendredi et samedi midi et soir, dimanche midi. »
  - site : pas de robots.txt
  - site : pas de sitemap (le sitemap est pourtant généré dans dist par le build : à vérifier côté chemin servi)

## Notes de traitement

- Le script `planche.py` a reçu `--colonnes 4 --largeur 480` comme fichiers d'entrée (ignorés, « No such file »). Les planches ont été produites (1920 x 5280 px, 19 images chacune) avec la mise en page par défaut. Les options sont à vérifier dans le script.
- Les captures ne comportent pas de mesure CLS ou LCP sur la page 404 au-delà des valeurs ci-dessus.
