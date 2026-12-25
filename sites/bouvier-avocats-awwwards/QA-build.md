# QA build : bouvier-avocats · awwwards (avocat-v3, passe build)

Serveur local : `dist/` servi sur http://127.0.0.1:4656 (arrêté après la passe). URL testée : `/bouvier-avocats/awwwards/`.
Build : exit 0, 7 pages construites (`dist/bouvier-avocats/awwwards/`).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/`) | `.shots-bouvier-avocats-awwwards-build/home/` | `.shots-bouvier-avocats-awwwards-build/home/planche.png` |
| Matières (`/matieres/`) | `.shots-bouvier-avocats-awwwards-build/bouvier-avocats-item/` | `.shots-bouvier-avocats-awwwards-build/bouvier-avocats-item/planche.png` |
| 404 du site (`/404.html`) | `.shots-bouvier-avocats-awwwards-build/404-site/` | `.shots-bouvier-avocats-awwwards-build/404-site/planche.png` |

La 404 racine (`.shots-bouvier-avocats-awwwards-build/404/`) concerne `dist/` (restaurants) et est ignorée.
Contrôle visuel des planches : aucune page d'erreur navigateur, aucune page blanche.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes gravités) | 0 | 0 | 0 |
| Violations axe graves | 0 | 0 | 0 |
| Contrastes à vérifier (axe, needs review) | 28 | 11 | 12 |
| CLS mobile / desktop | 0 / 0 | 0,004 / 0 | 0,005 / 0 |
| LCP mobile / desktop (ms) | 2128 / 60 | 836 / 188 | 884 / 188 |
| Débordement horizontal | non | non | non |
| Éléments cachés (GL) | 0 | 0 | — |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Mouvement réduit | aucun mouvement | aucun mouvement | — |
| Cibles tactiles petites (mobile) | « Lire l'histoire du cabin » 176x19 | aucune | aucune |
| FPS scroll mobile | 60 (pire trame 17 ms) | 60 | 60 |

Note du rapport : FPS desktop mesuré sur GPU logiciel headless, à considérer comme un plancher.

## Audit (`audit.mjs`)

6 pages crawlées. Résultat : **0 FAIL, 4 WARN**.
- WARN `/matieres/` : phrase répétée 2x « Droit de la responsabilité civile et des contrats »
- WARN `/matieres/` : phrase répétée 2x « Droit de la santé et du dommage corporel »
- WARN site : pas de `robots.txt`
- WARN site : pas de `sitemap`
- Page la plus lourde : `/cabinet/` (~1009 Ko ; images 850 Ko)

## Contrôle métier (`agents/avocat/v3/controle-metier.sh`)

Aucune ligne « ALERTE », « à juger » ni « montant sur ». Lignes sorties telles quelles :
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : dist/bouvier-avocats/awwwards/404.html
- §9 : 991-1992)Licence de spécialisation en droit fiscal, ULB (1992-1993)
- §9 : CLouvain (1988-1991)Licence de spécialisation en droit économique, UCLouvain (1988-…
- §9 : CLouvain (1989-1992)Licence de spécialisation en droit économique et des assura…
- Mentions : protection des données présente
- pied KYW : surcharge ≥ 17 px (font-size:.75rem font-size:1.0625rem )

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/cabinet/`
- `/honoraires/`
- `/mentions/`
- `/rendez-vous/`
