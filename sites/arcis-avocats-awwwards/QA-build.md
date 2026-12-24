# QA build — arcis-avocats / awwwards (version avocat-v2, passe build)

Faits seulement. Build : `dist/arcis-avocats/awwwards/` (6 pages HTML : index, matieres, cabinet, mentions, rendez-vous, 404). Serveur de capture : `http://127.0.0.1:4936/arcis-avocats/awwwards/` (arrêté après la capture).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/arcis-avocats/awwwards/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-awwwards-build/home/planche.png` |
| `/matieres/` (crawl) | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-awwwards-build/arcis-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-awwwards-build/arcis-avocats-item/planche.png` |
| 404 du site `404.html` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-awwwards-build/404-site/` (pas de report.json) | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-awwwards-build/404-site/planche.png` |

Note : la planche a été produite par `scripts/planche.py` avec les options `--colonnes 4 --largeur 480` lues comme fichiers ignorés (« ignoré 4 », « ignoré 480 »). La planche fait 1920 px de large, colonnes par défaut.

Le dossier `.shots-arcis-avocats-awwwards-build/404/` est la 404 racine de `dist/` (restaurants), ignorée.

## Pages non capturées par le crawl

- `/cabinet/`
- `/mentions/`
- `/rendez-vous/`

Ces trois pages restent à capturer (agent suivant).

## Chiffres (report.json)

**Accueil** (`home/report.json`)
- Erreurs console : 0 ; requêtes en échec : 0
- Bureau : CLS 0,004 ; LCP 44 ms (élément `img`) ; débordement horizontal : non ; petites cibles : 0 ; éléments GL cachés : 0
- Mobile : LCP 1132 ms ; CLS 0,005 ; débordement horizontal : non
- Axe : 0 violation
- Clavier : aucun focus non visible signalé ; 1 focus invisible sur `input "INPUT"` ; pas de piège clavier ; lien « Aller au contenu » en premier arrêt
- Réduction de mouvement : 0 texte masqué, pas de mouvement

**`/matieres/`** (`arcis-avocats-item/report.json`)
- Erreurs console : 0 ; requêtes en échec : 0
- Bureau : CLS 0 ; LCP 80 ms ; débordement horizontal : non ; petites cibles : 0
- Mobile : LCP 988 ms ; CLS 0 ; débordement horizontal : non ; petites cibles : 2
- Axe : 0 violation
- Clavier : aucun focus invisible ni non visible ; pas de piège
- Réduction de mouvement : 0 texte masqué, pas de mouvement

**404 du site** : pas de report.json (capture PNG seulement, `--hovers 0`).

## Audit (`audit.mjs`, journal `.logs/arcis-avocats-awwwards-build-audit.log`)

- Résultat : **0 FAIL, 7 WARN**
- WARN :
  - `/arcis-avocats/awwwards/` : phrase répétée 2 fois « Me Preumont 0472 86 72 04 »
  - `/arcis-avocats/awwwards/` : phrase répétée 2 fois « Me Devies 0494 90 99 25 »
  - `/arcis-avocats/awwwards/` : phrase répétée 2 fois « Cabinet Rue du Lombard 21, 5000 Namur »
  - `/arcis-avocats/awwwards/matieres/` : phrase répétée 5 fois « Me Devies 0494 90 99 25 »
  - `/arcis-avocats/awwwards/cabinet/` : phrase répétée 2 fois « Avocate au barreau de Namur-Dinant, associée fondatrice. »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

Fait : `sitemap-index.xml` et `sitemap-0.xml` sont présents dans `dist/arcis-avocats/awwwards/` ; le WARN « no sitemap » de l'audit est émis malgré leur présence (cause non vérifiée).

## Contrôle métier (`agents/avocat/v2/controle-metier.sh arcis-avocats awwwards`, journal `.logs/arcis-avocats-awwwards-build-metier.log`)

Code retour 0. Aucune ligne ALERTE, aucune ligne « à juger » ni « montant sur ». Lignes recopiées :

- 5 pages contrôlées
- lien 200 `https://avocats.be/aide-juridique`
- lien 200 `https://avocats.be/deontologie`
- lien 200 `https://avocats.be/trouver-une-avocate`
- code de déontologie lié sur 6 page(s)
- polices tierces : 0
- 404 du site : `dist/arcis-avocats/awwwards/404.html`
- §9 (3 lignes, extraits de texte) : « fondatrice. Français. Titre de spécialiste en droit du travail et en droit de la » ; « H. Preumont &amp; C. Nassaut (dir.), Expertise. Vision transversale et pratique en » ; « Master en droit à finalité spécialisée « justice civile et pénale », U » (tronqué par le contrôle)
