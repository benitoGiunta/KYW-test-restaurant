# QA build : helius-avocats / awwwards (avocat-v3, passe build)

Serveur local : `dist/` sur 127.0.0.1:5101 (arrêté après les captures). Build : `dist/helius-avocats/awwwards/`, 7 pages HTML.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/helius-avocats/awwwards/` | `.shots-helius-avocats-awwwards-build/home/` | `.shots-helius-avocats-awwwards-build/home/planche.png` |
| Matières `/matieres/` | `.shots-helius-avocats-awwwards-build/helius-avocats-item/` | `.shots-helius-avocats-awwwards-build/helius-avocats-item/planche.png` |
| 404 du site `/404.html` | `.shots-helius-avocats-awwwards-build/404-site/` | `.shots-helius-avocats-awwwards-build/404-site/planche.png` |

Hors périmètre : `.shots-helius-avocats-awwwards-build/404/` est la 404 de la racine `dist/` (restaurants), ignorée.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/cabinet/`
- `/honoraires/`
- `/mentions/`
- `/rendez-vous/`

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 0 |
| axe contrast à revoir | 15 | 9 | 9 |
| LCP desktop (ms) | 96 | 128 | 84 |
| LCP mobile throttlé (ms) | 1116 | 960 | 1020 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement X desktop / mobile | non / non | non / non | non / non |
| Texte caché (réduit) | 0 | 0 | 0 |
| Cibles tactiles trop petites | 0 | 0 | 0 |
| Focus clavier sans style visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Survol sans changement | 0 | 0 | 0 |
| FPS scroll desktop | 60 | 60 | 60 |
| FPS scroll mobile | 59 | 59 | 59 |

Le résumé `summary.json` signale pour la 404 racine (`/__shoot-missing-page`) 2 contrastes en échec et 2 survols sans effet : page hors site, non prise en compte.

## Audit (`audit.mjs`)

- 0 FAIL, 5 WARN
- WARN : phrase répétée 2 fois sur `/matieres/` (« Recours contre les décisions sur les permis », « Droit de l’urbanisme et de l’environnement ») ; sur `/rendez-vous/` (« Rue Henri Lemaître 86 5000 Namur »).
- WARN site : pas de `robots.txt`, pas de `sitemap` (le sitemap-index est pourtant généré par le build dans `dist/` : à vérifier côté audit).
- 6 pages crawlées ; page la plus lourde : `/helius-avocats/awwwards/` ~382 KB.

## Contrôle métier (`agents/avocat/v3/controle-metier.sh helius-avocats awwwards`)

Aucune ligne ALERTE, « à juger » ni « montant sur ».

```
== helius-avocats/awwwards : 6 pages
lien 200 https://avocats.be/aide-juridique
lien 200 https://avocats.be/deontologie
lien 200 https://avocats.be/trouver-une-avocate
code de déontologie lié sur 1 page(s)
polices tierces : 0
404 du site : dist/helius-avocats/awwwards/404.html
§9 :  (frais de justice, d’huissier ou d’expert). Provisions et rel
Mentions : protection des données présente
pied KYW : surcharge ≥ 17 px (font-size:.75rem font-size:1.0625rem )
```

## Notes de passe

- Étape 4 : `planche.py` lu sans ses options : `--colonnes 4` et `--largeur 480` sont pris pour des fichiers (« ignoré », journal `.logs/helius-avocats-awwwards-build-planche.log`). Les planches sont sorties quand même, 1920 px de large, 4 colonnes en pratique (19 et 14 vignettes).
- Planches lues : accueil et matières, aucune page d'erreur navigateur, serveur resté vivant pendant les captures.
- Aucun fichier source modifié, aucun commit.
