# QA revue 2 : proesmans-avocat / legacy

Build : `dist/proesmans-avocat/legacy/` (exit 0, 3 pages : index, mentions-legales, 404).
Serveur de test : `dist` sur 127.0.0.1:5487, arrêté après les captures.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/proesmans-avocat/legacy/` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-legacy-revue2/home/` (report.json dedans) | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-legacy-revue2/home/planche.png` |
| Mentions légales `/proesmans-avocat/legacy/mentions-legales/` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-legacy-revue2/proesmans-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-legacy-revue2/proesmans-avocat-item/planche.png` |
| 404 du site `/proesmans-avocat/legacy/404.html` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-legacy-revue2/404-site/` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-legacy-revue2/404-site/planche.png` |

La 404 racine de `dist/` (restaurants) figure aussi dans `.shots-proesmans-avocat-legacy-revue2/404/` ; elle est ignorée.
Les planches ont été produites, mais `planche.py` a lu `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») : la disposition est celle par défaut.

Pages non capturées par le crawl : aucune. Le build liste 3 pages, toutes capturées (la 404 du site via `404.html`).

## Chiffres (report.json)

| Indicateur | Accueil | Mentions légales | 404 du site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 0 |
| Problèmes « contrast à revoir » (axe) | 2 | 0 | 0 |
| LCP desktop (ms) / CLS | 96 / 0 | 56 / 0 | 56 / 0 |
| LCP mobile (ms) / CLS | 1344 / 0 | 796 / 0 | 816 / 0 |
| FPS desktop (scroll) | 60 | n.d. (voir JSON) | n.d. |
| FPS mobile (scroll) | 61 (worst frame 17 ms) | n.d. | n.d. |
| Débordement horizontal | non | non | non |
| Cibles tactiles trop petites | 0 | 0 | 0 |
| Éléments hors écran / cachés en débordement | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non (« Aller au contenu » est le 1er arrêt, sans être le premier message d'ancrage) | idem | idem |
| Clavier : focus invisible / bloqué | 0 / non | 0 / non | 0 / non |
| Mouvement après chargement (reduced) | non | n.d. | n.d. |

Note : les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas une mesure réelle). Le rapport mobile est à 4x de ralentissement CPU.

Points relevés sans jugement :
- Accueil : axe signale 2 contrastes « à revoir » (non bloquants, pas de violation). Détail dans `home/report.json`, clé `a11y.contrastNeedsReview`.
- Accueil : hover sur « Écrire au cabinet » sans changement ; « CC BY-ND 3.0 » a un changement de couleur seul (`colorOnly`).
- Mentions légales : hover sur les liens téléphone/e-mail = changement de couleur seul.

## Audit (`audit.mjs`)

0 FAIL, 7 WARN :
- `/proesmans-avocat/legacy/` : pas de lien canonical ; pas de `twitter:card`.
- `/proesmans-avocat/legacy/mentions-legales/` : pas de lien canonical ; pas de `twitter:card` ; phrase répétée 2 fois (« Proesmans Avocats, cabinet d'avocats, Rue des Cognassiers 1, 5020 Namu… »).
- Site : pas de `robots.txt` ; pas de sitemap.

Poids de la page la plus lourde : ~633 KB (accueil), images 553 KB, polices 69 KB.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh proesmans-avocat legacy`)

Aucune ligne ALERTE, « à juger » ni « montant sur ». Sortie complète :
- 2 pages
- liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`, `https://avocats.be/trouver-une-avocate`
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : `dist/proesmans-avocat/legacy/404.html`
