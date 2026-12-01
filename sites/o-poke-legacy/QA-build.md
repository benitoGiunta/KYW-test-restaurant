# QA build : o-poke / legacy (phase test, passe build)

Build : `node scripts/build-site.mjs sites/o-poke-legacy` : exit 0, 5 pages (404, colofon, contact, index, review), sitemap-index.xml créé. Sortie : `dist/o-poke/legacy/`.
Serveur local : `serve.mjs dist --port 4503`, arrêté après usage. Captures : `shoot.mjs --crawl --nav` (3 dossiers de pages). Audit : `audit.mjs` sur `/o-poke/legacy/`, 4 pages crawlées.

## Dossiers de captures et planches

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | http://127.0.0.1:4503/o-poke/legacy/ | /home/user/KYW-test-restaurant/.shots-o-poke-legacy-build/home/ | /home/user/KYW-test-restaurant/.shots-o-poke-legacy-build/home/planche.png |
| Avis (review) | http://127.0.0.1:4503/o-poke/legacy/review/ | /home/user/KYW-test-restaurant/.shots-o-poke-legacy-build/o-poke-item/ | /home/user/KYW-test-restaurant/.shots-o-poke-legacy-build/o-poke-item/planche.png |
| 404 | http://127.0.0.1:4503/__shoot-missing-page-1796164605641 | /home/user/KYW-test-restaurant/.shots-o-poke-legacy-build/404/ | /home/user/KYW-test-restaurant/.shots-o-poke-legacy-build/404/planche.png |

Résumé global : /home/user/KYW-test-restaurant/.shots-o-poke-legacy-build/summary.json

Note : `planche.py` ne lit pas `--colonnes` ni `--largeur` (parsing des options décalé) : les planches sont sorties avec les valeurs par défaut, 1920 x 5280 px, 19 images chacune.

## Chiffres par page (report.json, mesure desktop et mobile throttled)

| Mesure | Accueil | Avis | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Débordement horizontal | non | non | non |
| LCP desktop (ms) | 476 (img) | 516 (p.figure) | 32 (p) |
| LCP mobile (ms) | 884 (h1#h-hero) | 872 (p.lead) | 204 (p) |
| CLS desktop | 0 | 0.001 | 0 |
| CLS mobile | 0.001 | 0.001 | 0 |
| FPS scroll desktop / mobile | 61 / 60 | 60 / 61 | 61 / 60 |
| Cibles tactiles trop petites | desktop : « Wilfredor » 56x18 ; mobile : 0 | 0 | desktop et mobile : « la page d'accueil » 128x20 (1) |
| Violations axe (sérieuses) | 0 | 0 | 1 règle : color-contrast x2 |
| Texte caché réduit | 0 | 0 | 0 |
| Mouvement en mode réduit | non | non | non |
| Focus clavier visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Piège clavier | non | non | non (focus sort de la page) |
| Hover sans changement | 4 | 2 | 2 |
| Changement par couleur seule | 2 | 3 | 0 |
| Mouvement au repos | non | non | non |

Détail 404 : axe color-contrast sur `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1 ; seuil 4,5:1).

Parcours clavier, accueil : premier arrêt « Aller au contenu » (lien d'évitement), puis O-Poké, Carte, Avis, Contact, Mentions légales, Commander en ligne (x2), Voir la carte, etc. Le champ `skipLinkFirst` est à `false` dans les trois rapports, alors que le premier arrêt est bien ce lien : à vérifier dans la logique de l'audit.

## Audit (audit.mjs)

- 4 pages crawlées depuis `/o-poke/legacy/` (dont `/o-poke/legacy/colofon/`) ; poids le plus lourd : `/o-poke/legacy/`, ~712 KB.
- Résultat : **0 FAIL, 36 WARN**.
- WARN récurrents visibles dans le journal : polices `ttf/otf` embarquées (ex. `xn7_YHE41ni1AdIRqAuZuw1Bx9mbZk7PFO_F.ttf`, à passer en woff2) sur `/colofon/`.
- Journal complet : /home/user/KYW-test-restaurant/.logs/o-poke-legacy-build-audit.log
