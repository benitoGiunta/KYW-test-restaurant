# QA revue 1 : helius-avocats / awwwards (avocat-v3)

Build : `pnpm`-équivalent `scripts/build-site.mjs`, exit 0, sortie `dist/helius-avocats/awwwards/` (7 pages HTML).
Serveur : port 5101, arrêté après capture.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/helius-avocats/awwwards/`) | `.shots-helius-avocats-awwwards-revue1/home/` | `.shots-helius-avocats-awwwards-revue1/home/planche.png` |
| Matières (`/matieres/`) | `.shots-helius-avocats-awwwards-revue1/helius-avocats-item/` | `.shots-helius-avocats-awwwards-revue1/helius-avocats-item/planche.png` |
| 404 du site (`/404.html`) | `.shots-helius-avocats-awwwards-revue1/404-site/` | `.shots-helius-avocats-awwwards-revue1/404-site/planche.png` |
| 404 racine (restaurants, ignorée) | `.shots-helius-avocats-awwwards-revue1/404/` | `.shots-helius-avocats-awwwards-revue1/404/planche.png` |

Note : la planche a été générée sans les options `--colonnes 4 --largeur 480` (`planche.py` les lit comme des fichiers, journal « ignoré 4 / ignoré 480 ») ; la planche 1920 px de large est produite quand même.

Vérification visuelle (v3) : les planches de l'accueil et de Matières montrent le rendu normal, sans page d'erreur du navigateur. Les chiffres ci-dessous sont donc valides.

## Pages non capturées par le crawl

- `/mentions/`
- `/cabinet/`
- `/honoraires/`
- `/rendez-vous/`

(À capturer par l'agent suivant.)

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Axe (violations / sérieuses) | CLS desk / mob | LCP desk / mob (ms) | Débordement X desk / mob | Petites cibles | Clavier (stuck) | Réduction de mouvement |
|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 / 0 | 0 / 0 | 84 / 1124 | non / non | 0 | false | moving false, hidden 0 |
| Matières | 0 | 0 | 0 / 0 | 0 / 0 | 56 / 928 | non / non | 0 | false | moving false, hidden 0 |
| 404 du site | 0 | 0 | 0 / 0 | 0 / 0 | 124 / 912 | non / non | 0 | false | moving false, hidden 0 |
| 404 racine (ignorée) | 0 | 0 | 1 serious (contraste `.kyw-footer__note` et `span`, 4,36:1 sur 4,5) / 1 | 0 | 32 / 228 | non / non | 1 (`la page d'accueil` 128x20) | false | — |

Settled desktop (ms) : accueil 2450, Matières 2297, 404 site 2422. Scroll FPS desktop : 60 partout. Hover : accueil 2 cibles, changement détecté (translate, boxShadow). Matières : `hover` vide.

Contraste « needs review » (axe) : accueil 15, Matières 9, 404 site 9.

## Audit (audit.mjs)

0 FAIL, 5 WARN. Crawl : 6 pages, poids le plus lourd `/helius-avocats/awwwards/` ~382 Ko.

- WARN `/helius-avocats/awwwards/matieres/` : phrase répétée 2x « Recours contre les décisions sur les permis »
- WARN `/helius-avocats/awwwards/matieres/` : phrase répétée 2x « Droit de l’urbanisme et de l’environnement »
- WARN `/helius-avocats/awwwards/rendez-vous/` : phrase répétée 2x « Rue Henri Lemaître 86 5000 Namur »
- WARN site : pas de `robots.txt`
- WARN site : pas de `sitemap`

## Contrôle métier

Sortie de `agents/avocat/v3/controle-metier.sh helius-avocats awwwards` (aucune ligne ALERTE, aucune ligne « à juger » ni « montant sur ») :

- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- lien 200 https://avocats.be/trouver-une-avocate
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : dist/helius-avocats/awwwards/404.html
- § 9 : « (frais de justice, d’huissier ou d’expert). Provisions et rel… » (ligne tronquée par le script)
- Mentions : protection des données présente
- pied KYW : surcharge ≥ 17 px (`font-size:.75rem font-size:1.0625rem`)
