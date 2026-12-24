# QA build : goisse-lamal / legacy (passe build, avocat-v2)

Build : `scripts/q.sh goisse-lamal-legacy-build-build node scripts/build-site.mjs sites/goisse-lamal-legacy` : exit 0, 21 pages (journal `.logs/goisse-lamal-legacy-build-build.log`), sortie `dist/goisse-lamal/legacy/`.
Serveur : `serve.mjs dist --port 5702`, première ligne du journal « serving », PID vivant ; arrêté après les captures.

## Captures et planches

Le crawl (`shoot.mjs --crawl --nav`) n'a capturé que 3 dossiers ; l'audit a parcouru 20 pages. Le dossier `404` est la 404 racine de `dist/` (ignorée).

| Page | Dossier de captures | Planche |
|---|---|---|
| `/goisse-lamal/legacy/` (accueil) | `.shots-goisse-lamal-legacy-build/home/` | `.shots-goisse-lamal-legacy-build/home/planche.png` |
| `/goisse-lamal/legacy/qui-sommes-nous/` | `.shots-goisse-lamal-legacy-build/goisse-lamal-item/` | `.shots-goisse-lamal-legacy-build/goisse-lamal-item/planche.png` |
| 404 du site (`404.html`) | `.shots-goisse-lamal-legacy-build/404-site/` | `.shots-goisse-lamal-legacy-build/404-site/planche.png` |

Rapport des captures : `.shots-goisse-lamal-legacy-build/summary.json`.

## Chiffres par page (extraits des report.json)

| Donnée | Accueil | Qui sommes-nous | 404 du site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 0 |
| Contraste « à revoir » (axe) | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| CLS bureau | 0 | 0 | 0 |
| LCP mobile (ms, élément) | 688 (h1) | 668 (p.lead) | 688 (h1) |
| LCP bureau (ms, élément) | 48 (h1) | 32 (h1) | 60 (h1) |
| FPS bureau (headless) | 61 | 60 | 61 |
| Débordement horizontal mobile / bureau | non / non | non / non | non / non |
| Cibles tactiles trop petites | 0 | 0 | 0 |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| Focus clavier visible absent | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Piège clavier | non | non | non |
| Hover sans changement | 1 | 3 | 0 (1 cible à changement couleur seul) |
| Hover changement couleur seul | 4 | 1 | 1 |
| Mouvement à l'arrêt (idle) | non | non | non |

Le LCP bureau est mesuré en headless (logiciel) : plancher, pas mesure matérielle. Le FPS bureau est de même un plancher.

Remarque sur la clé `skipLinkFirst` : la liste des arrêts clavier de l'accueil commence par « Aller au contenu » ; le champ `skipLinkFirst` vaut néanmoins `false` dans le report. Fait brut, à vérifier.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 66 WARN** (journal `.logs/goisse-lamal-legacy-build-audit.log`, 20 pages crawlées, poids max ~202 KB sur l'accueil).

Répartition des WARN (observés sur les lignes) :
- Site : absence de `sitemap` et de `robots.txt` (2).
- Pages `/specialites/*` et autres : « no canonical link », « missing twitter:card », « missing og:image » (échantillon observé ; récurrent sur les pages listées).
- Titre trop long : `/specialites/avocat-planification-patrimoniale-et-successorale/` (79 caractères, seuil 70).

Le décompte exact par type est dans le journal (`grep WARN .logs/goisse-lamal-legacy-build-audit.log`).

## Contrôle métier (`agents/avocat/v2/controle-metier.sh goisse-lamal legacy`)

Journal : `.logs/goisse-lamal-legacy-build-metier.log` (exit 0).
- Liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`.
- Code de déontologie lié sur 1 page.
- Polices tierces : 0.
- 404 du site : `dist/goisse-lamal/legacy/404.html`.
- Lignes ALERTE : aucune.
- Lignes « à juger » : aucune.
- Lignes « montant sur » : aucune.
- Lignes § (sans étiquette) : trois extraits de texte relevés par le script, affichés tronqués dans le journal (caractères accentués coupés en fin de ligne, cause non vérifiée) : « entretiens téléphoniques, réunions, expertises, étude du dossier, recherches, pr… », « …insi que les frais de procédure et d'expertise, dans les limites du plafond du cont… », « …ûtant : huissiers, remplacements, experts. ProvisionsDe ».

## Pages du site non capturées par le crawl (à capturer par l'agent suivant)

18 pages construites n'ont pas de capture :
- `/goisse-lamal/legacy/avocats/`
- `/goisse-lamal/legacy/avocat-politique-de-confidentialite/`
- `/goisse-lamal/legacy/avocat-politique-de-confidentialite/mentions-legales/`
- `/goisse-lamal/legacy/contact/`
- `/goisse-lamal/legacy/equipe/avocat-maitre-eleonore-goisse/`
- `/goisse-lamal/legacy/equipe/avocat-maitre-gaetan-goisse/`
- `/goisse-lamal/legacy/equipe/avocat-maitre-ronan-goisse/`
- `/goisse-lamal/legacy/equipe/avocat-maitre-vincent-lamal/`
- `/goisse-lamal/legacy/honoraires/`
- `/goisse-lamal/legacy/nos-actualites/`
- `/goisse-lamal/legacy/nos-specialites/`
- `/goisse-lamal/legacy/specialites/avocat-bail-a-ferme-namur/`
- `/goisse-lamal/legacy/specialites/avocat-droit-civil/`
- `/goisse-lamal/legacy/specialites/avocat-droit-familial/`
- `/goisse-lamal/legacy/specialites/avocat-droit-penal/`
- `/goisse-lamal/legacy/specialites/avocat-droit-reel-immobilier/`
- `/goisse-lamal/legacy/specialites/avocat-droit-rural/`
- `/goisse-lamal/legacy/specialites/avocat-planification-patrimoniale-et-successorale/`

Pièges constatés : l'agent `shoot.mjs --crawl` ne renvoie que 3 dossiers pour 20 pages auditées ; la 404 racine de `dist/` est capturée sous `404/` et n'est pas la 404 du site.
