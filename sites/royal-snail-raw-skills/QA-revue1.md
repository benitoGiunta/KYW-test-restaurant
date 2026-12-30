# QA revue 1 : royal-snail / raw-skills (faits)

Build : `dist/royal-snail/raw-skills/` (exit 0, 5 pages construites).
Serveur local : `dist/` sur http://127.0.0.1:4504/ (arrêté après les captures).

## Captures et planches

Dossiers de captures (un par page capturée) et planches-contact :

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil (`/royal-snail/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue1/home/planche.png` |
| carte (`/royal-snail/raw-skills/carte/`) | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue1/royal-snail-item/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue1/royal-snail-item/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue1/404/planche.png` |

Le dossier `royal-snail-item/` contient les captures de la page `carte/` (nom de dossier produit par shoot.mjs).
Les pages `la-table/` et `infos/` sont crawlées par l'audit mais n'ont pas de dossier de captures.
Les planches ont été produites sans `--colonnes 4 --largeur 480` : planche.py ne lit pas ces options et les traite comme des fichiers (défaut 1920 px de large, 19 images).

## Chiffres par page (report.json)

| Mesure | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 1 (serious 1) |
| Contraste à revoir (axe) | 12 | 3 | 0 |
| LCP bureau / mobile | 104 ms / 872 ms | 64 ms / 884 ms | 44 ms / 228 ms |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cibles petites (bureau / mobile) | 1 / 1 | 1 / 1 | 1 / 1 |
| Offenders bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus clavier invisible | 0 | 0 | 0 |
| Focus sans indicateur visible | 0 | 0 | 0 |
| Piège clavier (stuck) | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 (« la page d'accueil », « Réalisé par ») |
| Survol : changement de couleur seul | 1 (« +32 81 57 00 23 ») | 1 (« +32 81 57 00 23 ») | 0 |
| Mouvement en réduit | non | non | non |
| Texte caché en réduit | 0 | 0 | 0 |

Cible petite : sur chaque page, un lien téléphone (« +32 81 57 00 23 », 118x20 px sur l'accueil).
Violation axe sur la 404 : une seule, de gravité serious (identifiant non relevé dans cette passe).

## Audit (audit.mjs)

Résultat : 0 FAIL, 7 WARN. 4 pages crawlées (accueil, carte, la-table, infos).

Lignes WARN :
- `/royal-snail/raw-skills/` : 2 tirets em/en dans le texte visible
- `/royal-snail/raw-skills/carte/` : 2 tirets em/en dans le texte visible
- `/royal-snail/raw-skills/la-table/` : 2 tirets em/en dans le texte visible
- `/royal-snail/raw-skills/infos/` : 11 tirets em/en dans le texte visible
- `/royal-snail/raw-skills/infos/` : phrase répétée 2 fois « Instagram (nouvel onglet) Facebook (nouvel onglet) »
- site : pas de robots.txt
- site : pas de sitemap

Poids le plus lourd : `/royal-snail/raw-skills/infos/`, environ 460 Ko (images 399, polices 51).

## Lignes FAIL

Aucune.
