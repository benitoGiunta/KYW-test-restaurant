# QA build : derenne-associes / portfolio (avocat-v3, passe build)

Serveur : `dist/` sur 127.0.0.1:5870, arrêté après les captures. Build OK (9 pages, exit 0).

## Captures et planches

| Page | Dossier | Planche |
|---|---|---|
| Accueil | `.shots-derenne-associes-portfolio-build/home/` | `.shots-derenne-associes-portfolio-build/home/planche.png` |
| Matières (`/matieres/`) | `.shots-derenne-associes-portfolio-build/derenne-associes-item/` | `.shots-derenne-associes-portfolio-build/derenne-associes-item/planche.png` |
| 404 du site | `.shots-derenne-associes-portfolio-build/404-site/` (pas de report.json) | `.shots-derenne-associes-portfolio-build/404-site/planche.png` |

Dossier `404/` : 404 de la racine de `dist/` (restaurants), ignorée comme demandé.
Les planches ont été produites sans les options `--colonnes`/`--largeur` (ignorées par `planche.py` : sortie 1920 px de large). Aucune page d'erreur navigateur sur les planches d'accueil et Matières lues.

## Chiffres (report.json)

| Indicateur | Accueil | Matières |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 (0 serious ; 31 contrastes à revoir) | 0 (0 serious ; 52 contrastes à revoir) |
| LCP desktop | 4888 ms | 76 ms |
| CLS desktop | 0,001 | 0 |
| LCP mobile | 1288 ms | 1052 ms |
| CLS mobile | 0,001 | 0 |
| Débordement horizontal | non (desktop et mobile) | non (desktop et mobile) |
| Éléments hors cadre (offenders) | 0 | 0 |
| Notes | 4 | 4 |

Clavier : ordre de tabulation présent (« Aller au contenu », logo, Matières, Avocats, Honoraires, Publications, Rendez-vous…). Captures de focus : `k-01-focus.png` à `k-04-focus.png` (accueil).

## Audit (audit.mjs)

8 pages crawlées : `/`, `/avocats/`, `/honoraires/`, `/matieres/`, `/publications/` et autres. Page la plus lourde : `/avocats/` (~418 KB).
Résultat : **0 FAIL, 21 WARN**.
Exemples de WARN : phrases répétées (« Infractions au code de la route » 2×, « Notre équipe accompagne… » 4×, bloc Me David Lefèvre 7×).

## Contrôle métier (controle-metier.sh derenne-associes portfolio)

Aucune ligne ALERTE, « à juger » ni « montant sur ».
Lignes relevées :
- liens 200 : https://avocats.be/aide-juridique, https://avocats.be/deontologie
- code de déontologie lié sur 9 page(s)
- polices tierces : 0
- 404 du site : `dist/derenne-associes/portfolio/404.html`
- Mentions : protection des données présente
- pied KYW : surcharge de taille ≥ 17 px (font-size .75rem / 1.0625rem), à vérifier

## Pages non capturées par le crawl

Le crawl de shoot n'a capturé que l'accueil, Matières et la 404 du site. Pages à capturer par l'agent suivant :
- `/avocats/`
- `/honoraires/`
- `/publications/`
- `/rendez-vous/`
- `/contact/`
- `/mentions/`
