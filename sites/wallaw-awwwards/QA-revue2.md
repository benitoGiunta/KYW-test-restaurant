# QA revue 2 : wallaw / awwwards (avocat-v2)

Build : `scripts/build-site.mjs sites/wallaw-awwwards` → `dist/wallaw/awwwards/` (7 pages HTML, sitemap généré, exit 0).
Serveur de test : `dist` sur 127.0.0.1:5796 (PID arrêté après captures).
Captures : `.shots-wallaw-awwwards-revue2/`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/wallaw/awwwards/` | `.shots-wallaw-awwwards-revue2/home/` | `.shots-wallaw-awwwards-revue2/home/planche.png` |
| Matières `/wallaw/awwwards/matieres/` | `.shots-wallaw-awwwards-revue2/wallaw-item/` | `.shots-wallaw-awwwards-revue2/wallaw-item/planche.png` |
| 404 du site `/wallaw/awwwards/404.html` | `.shots-wallaw-awwwards-revue2/404-site/` | `.shots-wallaw-awwwards-revue2/404-site/planche.png` |

Dossier `.shots-wallaw-awwwards-revue2/404/` : 404 de la racine de `dist/` (restaurants), ignorée.

Pages du site non capturées (ni par le crawl ni par `--nav`) : `/wallaw/awwwards/cabinet/`, `/wallaw/awwwards/honoraires/`, `/wallaw/awwwards/mentions/`, `/wallaw/awwwards/rendez-vous/`. L'agent suivant doit les capturer.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 du site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 0 |
| CLS desktop / mobile | 0 / 0,007 | 0 / 0 | 0 / 0,002 |
| LCP desktop (ms) | 96 (img) | 84 (p.precisions) | 48 (span) |
| LCP mobile (ms) | 988 (img) | 920 (p.precisions) | 932 (p) |
| Débordement horizontal | non | non | non |
| Cibles tactiles < seuil | 0 | 0 | 0 |
| Texte caché (reduced motion) | 0 | 0 | 0 |
| Mouvement en reduced motion | non | non | non |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Focus invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Piège clavier | non | non | non |
| Arrêts clavier | 12 | 12 | 12 |
| Premier arrêt clavier | « Aller au contenu » | « Aller au contenu » | « Aller au contenu » |
| Flag `skipLinkFirst` (report) | false | false | (non renseigné) |
| Hover : changement couleur seul | 2 (« Prendre rendez-vous », « WAL LAW ») | 4 (« Me Karl Steinier », « WAL LAW », « 081/21.32.21 », « Réalisé par ») | 0 |
| Hover : éléments couverts | 0 | 0 | 0 |
| Hover : sans changement | 0 | 1 (« Matières ») | 0 |
| Fichiers chargés | 39 | 39 | 22 |

Notes de l'outil : FPS desktop mesurés en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; mobile à 4x de ralentissement CPU, slow 4G.

Page 404 racine (ignorée) : contraste (color-contrast x2), 1 cible tactile petite.

## Audit (audit.mjs, `/wallaw/awwwards/`)

- 6 pages crawlées ; page la plus lourde `/wallaw/awwwards/` ~248 Ko.
- FAIL : 0
- WARN : 6
  - `/wallaw/awwwards/cabinet/` : « Intervient dans le cadre de l’aide juridique. » répétée 3 fois
  - `/wallaw/awwwards/cabinet/` : « Droit de la famille et des personnes » répétée 3 fois
  - `/wallaw/awwwards/cabinet/` : « Surendettement et règlement collectif de dettes » répétée 2 fois
  - `/wallaw/awwwards/cabinet/` : « Inscrite au barreau de Namur depuis le 1er octobre 2022. » répétée 2 fois
  - site : pas de robots.txt
  - site : pas de sitemap (le sitemap-index.xml est pourtant généré au build : à vérifier)

## Contrôle métier (`agents/avocat/v2/controle-metier.sh wallaw awwwards`)

- == wallaw/awwwards : 6 pages
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : dist/wallaw/awwwards/404.html
- §9 : ation Diplôme d’études spécialisées en droit international et européen
- ALERTE : aucune
- « à juger » : la ligne §9 ci-dessus (sortie brute, sans libellé explicite)
- « montant sur » : aucune

## Remarques d'exécution

- `planche.py` : les options `--colonnes` et `--largeur` ne sont pas lues (le script ne les reconnaît pas en l'état) et apparaissent comme fichiers ignorés dans le journal ; les planches ont été produites avec la mise en page par défaut (1920 px de large).
- Le crawl a renvoyé 6 pages ; seules 2 pages + la 404 du site ont été capturées par `--crawl --nav`.
