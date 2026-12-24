# QA revue 1 — goisse-lamal / awwwards (avocat-v2, captures)

Build : `dist/goisse-lamal/awwwards/` (exit 0, 7 pages). Serveur local port 5701 (arrêté après capture).
Dossiers de captures : `/home/user/KYW-test-restaurant/.shots-goisse-lamal-awwwards-revue1/`

## Pages capturées

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/goisse-lamal/awwwards/` | `.shots-goisse-lamal-awwwards-revue1/home/` | `.shots-goisse-lamal-awwwards-revue1/home/planche.png` |
| Matières | `/goisse-lamal/awwwards/matieres/` | `.shots-goisse-lamal-awwwards-revue1/goisse-lamal-item/` | `.shots-goisse-lamal-awwwards-revue1/goisse-lamal-item/planche.png` |
| 404 du site | `/goisse-lamal/awwwards/404.html` | `.shots-goisse-lamal-awwwards-revue1/404-site/` | `.shots-goisse-lamal-awwwards-revue1/404-site/planche.png` |

La 404 racine (`.shots-goisse-lamal-awwwards-revue1/404/`) appartient à `dist/` (restaurants) et est ignorée.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Axe (violations) | CLS bureau / mobile | LCP bureau / mobile | Débordement X bureau / mobile | Éléments hors cible (bureau / mobile) |
|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 0 / 0 | 60 ms (h1.display) / 952 ms (p.chapo) | non / non | 0 / 0 |
| Matières | 0 | 0 | 0 | 0 / 0 | 76 ms (h1.display) / 944 ms (p.chapo) | non / non | 0 / 0 |
| 404 du site | 0 | 0 | 0 | 0 / 0 | 44 ms (h1.display) / 1004 ms (p.chapo) | non / non | 0 / 0 |

Clavier : sur les trois pages, aucun focus invisible, aucun focus sans indicateur visible, aucun piège de focus (`stuck: false`). Le premier arrêt de tabulation est « Aller au contenu » ; le drapeau `skipLinkFirst` vaut `false` dans les trois rapports (à lire avec la liste des arrêts). La 404 du site a un arrêt « Réalisé par » en fin de liste.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2
  - `no robots.txt`
  - `no sitemap` (le build a pourtant produit `sitemap-index.xml` dans `sites/goisse-lamal-awwwards/dist`, à vérifier : l'audit ne le trouve pas à la racine du site servi)
- Page la plus lourde : `/goisse-lamal/awwwards/cabinet/` (~298 KB ; html 5, JS 61 gz, CSS 5 gz, polices 73, images 154)

## Contrôle métier (`agents/avocat/v2/controle-metier.sh goisse-lamal awwwards`)

- Sortie : 9 lignes, aucune ligne ALERTE, « à juger » ou « montant sur ».
- Contenu relevé (sans marque d'alerte) : 6 pages ; liens `https://avocats.be/aide-juridique` et `https://avocats.be/deontologie` en 200 ; code de déontologie lié sur 1 page ; polices tierces : 0 ; 404 du site : `dist/goisse-lamal/awwwards/404.html`.
- Trois lignes `§9` (extraits d'honoraires, dont une coupée à `pr�` et une à `<section class="`) : non signalées par le contrôle, à regarder par le contrôle manuel si besoin.

## Pages du site non capturées par le crawl (à capturer par l'agent suivant)

- `/goisse-lamal/awwwards/cabinet/`
- `/goisse-lamal/awwwards/honoraires/`
- `/goisse-lamal/awwwards/mentions/`
- `/goisse-lamal/awwwards/rendez-vous/`

## Remarques d'outillage

- `scripts/planche.py` ignore `--colonnes` et `--largeur` (la fonction lit `opts` par `zip` décalé) : les arguments `4` et `480` sont pris pour des fichiers (« ignoré »). Planches générées avec les valeurs par défaut (1920 px de large).
