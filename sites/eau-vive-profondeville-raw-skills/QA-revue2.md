# QA revue 2 : eau-vive-profondeville / raw-skills

Build : `scripts/q.sh eau-vive-profondeville-raw-skills-revue2-build` exit 0, 5 pages (dist/eau-vive-profondeville/raw-skills/).
Serveur de test : port 4504 (arrêté après captures).

## Captures et planches

| Dossier de captures | Planche | Page correspondante |
|---|---|---|
| /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-raw-skills-revue2/home/ | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-raw-skills-revue2/home/planche.png | accueil `/eau-vive-profondeville/raw-skills/` |
| /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-raw-skills-revue2/eau-vive-profondeville-item/ | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-raw-skills-revue2/eau-vive-profondeville-item/planche.png | carte `/eau-vive-profondeville/raw-skills/carte/` |
| /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-raw-skills-revue2/404/ | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-raw-skills-revue2/404/planche.png | page inexistante (sonde 404) |

Note : le shoot a couvert 3 URL (accueil, carte, sonde 404). L'audit a crawlé 4 pages (accueil, carte, maison, infos) ; maison et infos n'ont pas de dossier de captures.

## Chiffres par page (report.json / summary.json)

| Page | Erreurs console | Requêtes en échec | Axe (sérieux / violations) | CLS mobile / desktop | LCP mobile / desktop (ms) | Débordement X mobile / desktop | Éléments cachés | Clavier |
|---|---|---|---|---|---|---|---|---|
| accueil | 0 | 0 | 0 / 0 | 0 / 0 | 2092 / 148 | non / non | 0 focus invisible, 0 sans focus visible, 0 hover sans changement | pas de skip link en premier, pas bloqué |
| carte | 0 | 0 | 0 / 0 | 0 / 0 | 836 / 84 | non / non | 0 / 0 / 0 | pas de skip link en premier, pas bloqué |
| 404 (sonde) | 0 | 0 | 1 / color-contrast x2 | 0 / 0 | 212 / 36 | non / non | 0 / 0 / 2 hover sans changement | pas de skip link en premier, pas bloqué |

Mouvement : FPS de défilement 60 à 61 (pire trame 17 ms) sur les trois pages ; idleMotion false partout.

## Audit (audit.mjs)

Résultat : 0 FAIL, 6 WARN.
- WARN accueil : 2 tirets em/en dans le texte visible
- WARN carte : 2 tirets em/en
- WARN maison : 2 tirets em/en
- WARN infos : 11 tirets em/en
- WARN site : pas de robots.txt
- WARN site : pas de sitemap

Poids de la page la plus lourde : accueil, environ 969 Ko (html 5, JS 1 gz, CSS 5 gz, polices 40, images 918).

## Lignes FAIL

Aucune.
