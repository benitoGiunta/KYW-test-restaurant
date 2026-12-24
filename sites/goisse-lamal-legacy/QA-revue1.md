# QA revue1 — goisse-lamal / legacy

Passe : revue1 · Version : avocat-v2 · Rôle : captures · Serveur local : `dist/` servi sur 127.0.0.1:5702 (arrêté après capture). Build : `dist/goisse-lamal/legacy/`, 21 pages construites.

Faits seulement. Aucune analyse de design.

## Pages capturées

Le crawl (`--crawl --nav`) a capturé 2 pages du site et la page 404 de la racine de `dist/`. Cette dernière n'est pas celle du site et est ignorée ci-dessous ; la 404 du site est capturée à part.

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/goisse-lamal/legacy/` | `/home/user/KYW-test-restaurant/.shots-goisse-lamal-legacy-revue1/home/` | `.../home/planche.png` |
| Qui sommes-nous | `/goisse-lamal/legacy/qui-sommes-nous/` | `/home/user/KYW-test-restaurant/.shots-goisse-lamal-legacy-revue1/goisse-lamal-item/` | `.../goisse-lamal-item/planche.png` |
| 404 du site | `/goisse-lamal/legacy/404.html` | `/home/user/KYW-test-restaurant/.shots-goisse-lamal-legacy-revue1/404-site/` | `.../404-site/planche.png` |
| (404 racine, ignorée) | `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-goisse-lamal-legacy-revue1/404/` | `.../404/planche.png` |

Note : la planche de chaque dossier a été produite avec les options par défaut (3 colonnes, 640 px). Les options `--colonnes 4 --largeur 480` ont été ignorées : `scripts/planche.py` lit ses options par paires d'arguments positionnels et ne les reconnaît pas après l'expansion du glob (journaux `.logs/goisse-lamal-legacy-revue1-planche-*.log`).

## Mesures par page (desktop / mobile)

| Mesure | Accueil | Qui sommes-nous | 404 du site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | — / — (`mobileCls` 0) |
| LCP desktop (ms, élément) | 100 (h1) | 56 (h1) | 44 (h1) |
| LCP mobile (ms, élément) | 684 (h1) | 684 (p.lead) | 680 (h1) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (GL) desktop | 0 | 0 | 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS défilement desktop / mobile | 61 / 61 | 60 / 61 | 60 / 61 |
| Hauteur page desktop / mobile (px) | 4013 / 6656 | 2072 / 2686 | 1074 / 1452 |
| Mouvement réduit (texte caché / animé) | 0 / non | 0 / non | 0 / non |
| Animation au repos | non | non | non |
| Survol sans changement | 1 cible | 3 cibles | 0 cible |
| Survol couleur seule | 4 | 1 | 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |

Détails utiles :
- Accueil, axe : 0 violation. Survol : cibles « Appeler le 081 22 85 05 » et « Écrire au cabinet » changent de couleur ; « Bail à ferme … » change d'opacité ; « La matière en détail » change de pixels ; une cible sans changement.
- Qui sommes-nous, survol : « Voir les matières » change de pixels ; « Goisse-Lamal & Associés, accueil » sans changement ; « Le cabinet » et deux autres sans changement.
- 404 du site, axe : 0 violation, 0 cible petite, survol « Revenir à l'accueil » change de couleur seule.
- 404 racine (ignorée) : axe serious 1 (`color-contrast` ×2 sur `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) ; 1 cible petite desktop et mobile.

Le rapport signale que les FPS desktop tournent en headless sur GPU logiciel (plancher, non mesure matérielle) ; les chiffres mobiles (4× ralentissement CPU, 4G lente) sont ceux qui comptent.

## Lignes FAIL et WARN de l'audit

`.logs/goisse-lamal-legacy-revue1-audit.log` : **0 FAIL, 6 WARN**. 20 pages explorées ; poids de la page la plus lourde ≈ 203 Ko.

WARN :
1. `/goisse-lamal/legacy/nos-specialites/` : phrase répétée 2× « Me Gaëtan Goisse, Me Eléonore Goisse »
2. `/goisse-lamal/legacy/nos-specialites/` : phrase répétée 2× « Me Gaëtan Goisse, Me Vincent Lamal »
3. `/goisse-lamal/legacy/specialites/avocat-planification-patrimoniale-et-successorale/` : titre de 71 caractères (≤ 70 recommandé)
4. `/goisse-lamal/legacy/specialites/avocat-droit-civil/` : méta-description de 44 caractères (50 à 160 visés)
5. site : pas de `robots.txt`
6. site : pas de sitemap

Le sitemap est pourtant généré par le build (`dist/goisse-lamal/legacy/sitemap-index.xml` et `sitemap-0.xml` existent) : le contrôle de l'audit ne les trouve pas à la racine testée ; à vérifier.

## Contrôle métier

Commande : `bash agents/avocat/v2/controle-metier.sh goisse-lamal legacy` (journal `.logs/goisse-lamal-legacy-revue1-metier.log`). Aucune ligne ALERTE, « à juger » ni « montant sur ». Lignes émises :

- lien 200 `https://avocats.be/aide-juridique`
- lien 200 `https://avocats.be/deontologie`
- code de déontologie lié sur 1 page
- polices tierces : 0
- 404 du site : `dist/goisse-lamal/legacy/404.html`
- extraits §9 (sans marque d'alerte) : frais d'entretiens téléphoniques, réunions, expertises, étude du dossier, recherches ; frais de procédure et d'expertise dans les limites du plafond ; huissiers, remplacements, experts (« Provisions »)

## Pages du site non capturées par le crawl

Build : 20 pages `index.html` + `404.html`. Capturées : `/`, `/qui-sommes-nous/`, `404.html`. Restent à capturer (18) :

- `/avocat-politique-de-confidentialite/`
- `/avocat-politique-de-confidentialite/mentions-legales/`
- `/avocats/`
- `/contact/`
- `/equipe/avocat-maitre-eleonore-goisse/`
- `/equipe/avocat-maitre-gaetan-goisse/`
- `/equipe/avocat-maitre-ronan-goisse/`
- `/equipe/avocat-maitre-vincent-lamal/`
- `/honoraires/`
- `/nos-actualites/`
- `/nos-specialites/`
- `/specialites/avocat-bail-a-ferme-namur/`
- `/specialites/avocat-droit-civil/`
- `/specialites/avocat-droit-familial/`
- `/specialites/avocat-droit-penal/`
- `/specialites/avocat-droit-reel-immobilier/`
- `/specialites/avocat-droit-rural/`
- `/specialites/avocat-planification-patrimoniale-et-successorale/`

Les 18 pages sont à capturer par l'agent suivant.
