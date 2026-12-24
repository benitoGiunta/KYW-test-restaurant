# QA revue 2 : terra-law, variante awwwards

Build : `scripts/q.sh terra-law-awwwards-revue2-build` exit 0 (6 pages, `dist/terra-law/awwwards/`).
Serveur : port 5821, journal « serving » vérifié, arrêté en fin de run.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/terra-law/awwwards/` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue2/home/planche.png` |
| Matières `/terra-law/awwwards/matieres/` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue2/terra-law-item/` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue2/terra-law-item/planche.png` |
| 404 du site `/terra-law/awwwards/404.html` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue2/404-site/` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue2/404-site/planche.png` |

La 404 racine de `dist/` (dossier `404/`) n'est pas celle du site et n'a pas été retenue.

## Pages non capturées par le crawl

Pages du site présentes dans `dist/terra-law/awwwards/` mais absentes des captures (le crawl n'en a atteint que 3) :

- `/terra-law/awwwards/cabinet/`
- `/terra-law/awwwards/mentions/`
- `/terra-law/awwwards/rendez-vous/`

L'agent suivant doit les capturer.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 0 (serious 0) |
| Contraste à revoir (axe) | 5 | 3 | 5 |
| LCP desktop | 48 ms (span.mega) | 1320 ms (h1.titre) | 728 ms (h2#talon-titre.mega) |
| LCP mobile | 828 ms (span.chapo) | 2164 ms (p.muted) | 2288 ms (p.chapo) |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0,015 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (texte, reduced motion) | 0 / pas de mouvement | 0 / pas de mouvement | 0 / pas de mouvement |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Arrêts clavier | 12 | 12 | 12 |
| `skipLinkFirst` (rapport) | false | false | false |

Notes :

- Le premier arrêt clavier relevé est « Aller au contenu » sur les trois pages, alors que le champ `skipLinkFirst` vaut false : les deux faits sont à vérifier ensemble.
- FPS desktop à 60 (plancher, rendu logiciel headless). LCP et CLS mobile sont les chiffres qui comptent (throttling 4x).

## Audit (audit.mjs)

- Résultat : 0 FAIL, 10 WARN.
- Page la plus lourde : `/terra-law/awwwards/cabinet/`, environ 611 Ko (HTML 5, JS 61 gz, CSS 5 gz, polices 88, images 452).
- WARN « phrase répétée » :
  - `/terra-law/awwwards/` : « Me Julien Bouillard 0496 17 79 92 » (2x), « Me Gautier Beaujean 0474 78 44 07 » (2x), « Me Sophie Baudoin 0473 76 42 05 » (2x).
  - `/terra-law/awwwards/matieres/` : « Recours contre le permis d’un tiers devant le Conseil d’État » (2x), « Recours contre un refus de permis devant le Conseil d’État » (2x).
  - `/terra-law/awwwards/cabinet/` : « Master en droit, Université catholique de Louvain » (2x), « Intervient dans le cadre de l’ aide juridique . » (6x), « Il collabore avec Me Julien Bouillard et Me Gautier Beaujean. » (2x).
- WARN site : pas de `robots.txt`, pas de `sitemap` (le build écrit `sitemap-index.xml` dans `dist/`).

## Contrôle métier (`agents/avocat/v2/controle-metier.sh terra-law awwwards`)

Aucune ligne ALERTE, aucune ligne « à juger », aucune ligne « montant sur ». Sorties du contrôle :

- lien 200 `https://avocats.be/aide-juridique`
- lien 200 `https://avocats.be/deontologie`
- code de déontologie lié sur 6 page(s)
- polices tierces : 0
- 404 du site : `dist/terra-law/awwwards/404.html`
- `§9 :  litiges lors de l’exécutionExpertise  <section` (ligne sans marqueur, reproduite telle quelle)

## Journaux

Tous dans `/home/user/KYW-test-restaurant/.logs/` : `terra-law-awwwards-revue2-{build,shoot,audit,404,metier,planche-*}.log`.

## Outillage

- `scripts/planche.py` : les arguments `--colonnes` et `--largeur` sont bien appliqués (1920 px = 4 colonnes × 480 px), mais leurs valeurs sont aussi lues comme fichiers (« ignoré 4 », « ignoré 480 » dans le journal). Sans effet sur la planche.
