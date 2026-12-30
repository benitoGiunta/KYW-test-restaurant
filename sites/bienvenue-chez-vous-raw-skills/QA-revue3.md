# QA revue 3 : bienvenue-chez-vous / raw-skills (captures, planches, faits)

Build : `sites/bienvenue-chez-vous-raw-skills/` -> `dist/bienvenue-chez-vous/raw-skills/` (exit 0, 5 pages construites).
Serveur de test : `dist/` sur http://127.0.0.1:4504 (arrêté après les captures).
Audit : `node .claude/skills/awwwards/scripts/audit.mjs` sur `http://127.0.0.1:4504/bienvenue-chez-vous/raw-skills/` : 4 pages explorées, 0 FAIL, 3 WARN.

Note : une première tentative de capture a échoué (ERR_CONNECTION_REFUSED) car le serveur s'était arrêté à la fin de son shell ; le serveur a été relancé détaché et la capture refaite. Seuls les résultats de la seconde capture sont retenus.

## Pages capturées

Dossier de captures et planche (`scripts/planche.py`) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-bienvenue-chez-vous-raw-skills-revue3/home/` (41 fichiers) | `/home/user/KYW-test-restaurant/.shots-bienvenue-chez-vous-raw-skills-revue3/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-bienvenue-chez-vous-raw-skills-revue3/bienvenue-chez-vous-item/` | `/home/user/KYW-test-restaurant/.shots-bienvenue-chez-vous-raw-skills-revue3/bienvenue-chez-vous-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-bienvenue-chez-vous-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-bienvenue-chez-vous-raw-skills-revue3/404/planche.png` |

Les planches ont été produites sans les options `--colonnes` et `--largeur` : `planche.py` les a traitées comme des fichiers (« ignoré 4 », « ignoré 480 »), la planche est donc faite avec les réglages par défaut (1920 x 5280, 19 images : les `d-*` et `m-*`, sans les `h-*` de survol ni les `k-*` de focus).

## Chiffres des report.json

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 |
| Axe, sévérité serious | 0 | 0 | 1 |
| Axe, contrast à vérifier | 17 | 45 | 0 |
| LCP desktop (ms) | 80 | 76 | 36 |
| LCP mobile (ms) | 936 | 992 | 212 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments en débordement (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus bloqué | non | non | non |
| Clavier : focus sans indicateur visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Mouvement avec réduction (texte masqué / animé) | 0 / non | 0 / non | 0 / non |

Détails :
- Accueil : H1 « Une table de chef, rue Pépin à Namur ».
- 404, violation axe `color-contrast` (serious, 2 nœuds) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, contraste 4,36:1 (seuil 4,5:1).
- 404, cible tactile trop petite : « la page d'accueil » 128 x 20.
- 404, survol sans changement : `h-01` « la page d'accueil » et `h-02` « Réalisé par ».
- Accueil, premier arrêt clavier : « Aller au contenu » (lien présent, mais `skipLinkFirst` vaut faux dans le rapport).

Notes du rapport : le FPS desktop est mesuré sur GPU logiciel (plancher, pas une mesure matérielle) ; le mobile tourne avec ralentissement CPU x4.

## Audit (`audit.mjs`)

- FAIL : aucun (0).
- WARN : 3.
  - `/bienvenue-chez-vous/raw-skills/infos/` : 10 tirets em/en dans le texte visible.
  - site : pas de `robots.txt`.
  - site : pas de `sitemap`.

Pas d'analyse de design. Aucun fichier source modifié, aucun commit.
