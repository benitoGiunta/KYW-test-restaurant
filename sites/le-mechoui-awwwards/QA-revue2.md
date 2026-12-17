# QA revue 2 — le-mechoui / awwwards (phase test, passe revue2)

Build : `scripts/q.sh le-mechoui-awwwards-revue2-build` exit 0 (5 pages, `dist/le-mechoui/awwwards/`).
Serveur : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4502`, arrêté ensuite (PID consigné dans `.logs/serve-awwwards.pid`).
Captures : `.shots-le-mechoui-awwwards-revue2/` (une sous-entrée par page, `report.json` dans chacune).
Audit : 4 pages explorées, poids le plus lourd ~287 KB (`/le-mechoui/awwwards/`), journal `.logs/le-mechoui-awwwards-revue2-audit.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/le-mechoui/awwwards/` | `.shots-le-mechoui-awwwards-revue2/home/` | `.shots-le-mechoui-awwwards-revue2/home/planche.png` |
| Carte `/le-mechoui/awwwards/carte/` | `.shots-le-mechoui-awwwards-revue2/le-mechoui-item/` | `.shots-le-mechoui-awwwards-revue2/le-mechoui-item/planche.png` |
| 404 | `.shots-le-mechoui-awwwards-revue2/404/` | `.shots-le-mechoui-awwwards-revue2/404/planche.png` |

Les planches font 1920 × 5280 px, 19 images chacune. `scripts/planche.py` lit `4` et `480` comme noms de fichiers (ignorés avec avertissement) : son analyse des options `--colonnes` et `--largeur` est fausse, mais le résultat est correct (4 colonnes, 480 px).

Le premier essai de capture a échoué parce que le serveur n'était pas lancé (connexion refusée). Le second essai, serveur démarré, a abouti. Résumé de capture `summary.json` : pages `home`, `le-mechoui-item` et `404` (`shootFailed` absent).

## Chiffres par page (report.json)

| Donnée | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations sérieuses | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| Axe, à vérifier (contraste) | 29 | 109 | 0 |
| LCP desktop | 384 ms (`p.lede`) | 128 ms (`div.split-line`) | 32 ms (`p`) |
| LCP mobile | 2076 ms (`p.lede`) | 1892 ms (`p.lede`) | 224 ms (`p`) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Chargement desktop / mobile | 96 ms / 1800 ms | 90 ms / 1752 ms | 18 ms / 403 ms |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128 × 20) |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 61 / 60 |
| Focus invisible ou absent | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 1 (`Entrées 8 plats…`, h-03) | 0 | 2 (liens « la page d'accueil » et « Réalisé par ») |
| Mouvement en réduit (texte masqué / animé) | 0 / non | 0 / non | 0 / non |

Clavier, accueil : 12 arrêts, du lien d'évitement « Aller au contenu » jusqu'à « Grillades », sans blocage. Clavier, carte : 12 arrêts, sans blocage. Clavier, 404 : 2 arrêts puis sortie du document (« body: focus left the page »), sans blocage.

Détail axe, 404 : `color-contrast` (impact sérieux) sur `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, ratio 4,36:1 pour 4,5:1 requis.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 3
  - `/le-mechoui/awwwards/reservation/` : phrase répétée 2 fois, « Appeler le 0494 48 83 89 Commander en ligne »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

Aucun fichier source modifié, aucun commit.
