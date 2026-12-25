# QA revue1 : bouvier-avocats / awwwards (avocat-v3)

Build : `dist/bouvier-avocats/awwwards/`, exit 0, 7 pages construites.
Serveur : port 4656, arrêté après les captures.

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bouvier-avocats/awwwards/` | `.shots-bouvier-avocats-awwwards-revue1/home/` | `.shots-bouvier-avocats-awwwards-revue1/home/planche.png` |
| Matières `/matieres/` | `.shots-bouvier-avocats-awwwards-revue1/bouvier-avocats-item/` | `.shots-bouvier-avocats-awwwards-revue1/bouvier-avocats-item/planche.png` |
| 404 du site (`404.html`) | `.shots-bouvier-avocats-awwwards-revue1/404/` (+ `404-site/`) | `.shots-bouvier-avocats-awwwards-revue1/404/planche.png` |

Pages du site non capturées par le crawl (à capturer par l'agent suivant) : `/cabinet/`, `/honoraires/`, `/mentions/`, `/rendez-vous/`.
Note : la 404 racine de `dist/` (restaurants) est ignorée, comme demandé.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 (serious 0) | 0 (serious 0) | 1 serious (color-contrast, `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4.36:1) |
| Axe : contrast à vérifier | 28 | 11 | 0 |
| LCP desktop | 124 ms | 52 ms | 40 ms |
| LCP mobile (throttled) | 2140 ms | 880 ms | 240 ms |
| CLS desktop / mobile | 0 / 0 | 0 / 0,004 | 0 / 0 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments hors cadre (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites | 0 / 0 | 0 / 0 | 0 desktop / 1 mobile |
| FPS scroll desktop (headless) | 60 | 60 | 60 |
| Clavier : focus invisible / bloqué | 0 / non | 0 / non | 0 / non |

Clavier, accueil : ordre de tabulation complet (« Aller au contenu », logo, Matières, Le cabinet, Honoraires, Rendez-vous, téléphone, puis les matières).
Clavier, 404 : « Aller au contenu » absent en premier arrêt ; focus sort de la page après « Réalisé par » (`body: focus left the page`), `skipLinkFirst: false`.

## Audit (audit.mjs)

6 pages crawlées. Résultat : **0 FAIL, 4 WARN**.
- WARN `/matieres/` : phrase répétée 2x « Droit de la responsabilité civile et des contrats »
- WARN `/matieres/` : phrase répétée 2x « Droit de la santé et du dommage corporel »
- WARN site : pas de robots.txt
- WARN site : pas de sitemap (le sitemap existe pourtant dans `dist/` : `sitemap-index.xml`, à vérifier)

Page la plus lourde : `/cabinet/` (~1009 Ko ; images 850 Ko, polices 88 Ko, JS 61 Ko gz, CSS 5 Ko gz).

## Contrôle métier (controle-metier.sh)

- Liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`
- Code de déontologie lié sur 1 page(s)
- Polices tierces : 0
- 404 du site : `dist/bouvier-avocats/awwwards/404.html`
- À juger : §9, diplômes listés sans séparation (« …991-1992)Licence de spécialisation en droit fiscal, ULB (1992-1993)… », « …CLouvain (1988-1991)Licence… », « …CLouvain (1989-1992)Licence… ») : les années et intitulés se collent dans le texte extrait
- Mentions : protection des données présente
- À juger : pied KYW : surcharge de taille ≥ 17 px (`font-size:.75rem font-size:1.0625rem`)
- ALERTE : aucune
- Montant sur : aucun
