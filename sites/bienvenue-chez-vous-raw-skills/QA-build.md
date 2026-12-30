# QA build : bienvenue-chez-vous / raw-skills (phase test, passe build)

Build : `scripts/build-site.mjs` exit 0, 5 pages construites, dist/bienvenue-chez-vous/raw-skills/.
Serveur local : port 4504, démarré puis arrêté (PID 11296).
Captures : `/home/user/KYW-test-restaurant/.shots-bienvenue-chez-vous-raw-skills-build/`.

## Pages

| Page | Dossier de captures | Planche | URL testée |
|---|---|---|---|
| Accueil | `.shots-bienvenue-chez-vous-raw-skills-build/home/` | `.shots-bienvenue-chez-vous-raw-skills-build/home/planche.png` | /bienvenue-chez-vous/raw-skills/ |
| Carte (fiche item) | `.shots-bienvenue-chez-vous-raw-skills-build/bienvenue-chez-vous-item/` | `.shots-bienvenue-chez-vous-raw-skills-build/bienvenue-chez-vous-item/planche.png` | /bienvenue-chez-vous/raw-skills/carte/ |
| 404 (page absente) | `.shots-bienvenue-chez-vous-raw-skills-build/404/` | `.shots-bienvenue-chez-vous-raw-skills-build/404/planche.png` | URL inexistante (test de la 404) |

Note : `scripts/planche.py` a ignoré les options `--colonnes 4 --largeur 480` (lues comme des fichiers). Les trois planches ont été produites en 1920 x 5280 px, 19 images chacune.

Le crawl a trouvé 4 pages (accueil, carte, infos, et une quatrième) ; `shoot.mjs` n'a capturé que 3 dossiers (accueil, carte, 404). La page `infos/` n'a pas de dossier de captures.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0 ; 19 contrast « needs review ») | 0 (serious 0 ; 47 contrast « needs review ») | 2 `color-contrast` (serious) sur `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1), 2 nœuds |
| LCP bureau | 68 ms (img) | 64 ms (img) | 216 ms (p) |
| LCP mobile | 920 ms (img) | 988 ms (img) | 216 ms (p) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Chargement bureau / mobile | 40 ms / 1176 ms | 32 ms / 1174 ms | 15 ms / 404 ms |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 0 / 1 (`la page d'accueil`, 128 x 20 px) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier (champ `skipLinkFirst`) | false | false | false |

Clavier, ordre des arrêts (accueil) : « Aller au contenu », « Bienvenue chez vous, accueil », « La carte », « La maison », « Infos », « Réserver au téléphone… ». Le champ `skipLinkFirst` vaut false alors que le lien « Aller au contenu » est le premier arrêt de la liste : à vérifier si le champ mesure autre chose.

## Audit (`audit.mjs`)

- Journal : `.logs/bienvenue-chez-vous-raw-skills-build-audit.log` (7 lignes).
- Résultat : **0 FAIL, 3 WARN**. 4 pages explorées.
- WARN 1 : `/bienvenue-chez-vous/raw-skills/infos/` : 10 tirets em/en dans le texte visible.
- WARN 2 : `site` : pas de robots.txt.
- WARN 3 : `site` : pas de sitemap.

## Lignes FAIL

- Aucune au niveau de l'audit.
- Violation axe `color-contrast` (serious) sur la page 404 : `.kyw-footer__note` à 4,36:1.

## Tests d'exécution

- Build : passé.
- Démarrage du serveur : passé (HTTP 200 sur l'accueil), après une première tentative bloquée par le hook sobriété (curl sans enveloppe).
- Captures : passées pour l'accueil, la carte et la 404 ; page `infos/` non capturée.
- Audit : passé, 0 FAIL, 3 WARN.
- Aucun fichier source modifié, aucun commit.
