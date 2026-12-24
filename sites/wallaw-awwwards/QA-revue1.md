# QA revue 1 : wallaw, awwwards (avocat-v2)

Build : `scripts/q.sh wallaw-awwwards-revue1-build` exit 0, 7 pages construites dans `dist/wallaw/awwwards/`.
Serveur : port 5796, arrêté après les captures.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| / (accueil) | `/home/user/KYW-test-restaurant/.shots-wallaw-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-wallaw-awwwards-revue1/home/planche.png` |
| /matieres/ | `/home/user/KYW-test-restaurant/.shots-wallaw-awwwards-revue1/wallaw-item/` | `/home/user/KYW-test-restaurant/.shots-wallaw-awwwards-revue1/wallaw-item/planche.png` |
| 404 du site (`404.html`) | `/home/user/KYW-test-restaurant/.shots-wallaw-awwwards-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-wallaw-awwwards-revue1/404-site/planche.png` |

La 404 racine (`/__shoot-missing-page-…`) est celle de `dist/`, ignorée : `/home/user/KYW-test-restaurant/.shots-wallaw-awwwards-revue1/404/`.

## Chiffres par page

| Mesure | / (accueil) | /matieres/ | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 0 |
| CLS bureau / mobile | 0,005 / 0,007 | 0 / 0 | 0 / 0,002 |
| LCP bureau / mobile (ms) | 124 / 964 | 56 / 1920 | 72 / 952 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (bureau) | 0 | 0 | 0 |
| Cibles tactiles petites (bureau / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus invisible / sans focus visible / piégé | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 60 / 60 |

Remarques du rapport : le FPS bureau tourne en headless sur GPU logiciel (plancher, non mesure matérielle) ; le mobile tourne avec ralentissement CPU x4 et 4G lente.

## Audit (`audit.mjs`)

Résultat : 0 FAIL, 7 WARN (journal `.logs/wallaw-awwwards-revue1-audit.log`).

- `/cabinet/` : phrase répétée 3x « Intervient dans le cadre de l’aide juridique. »
- `/cabinet/` : phrase répétée 4x « Droit de la famille et des personnes »
- `/cabinet/` : phrase répétée 2x « Faillites, réorganisation judiciaire, liquidations et entreprises en d… »
- `/cabinet/` : phrase répétée 2x « Surendettement et règlement collectif de dettes »
- `/cabinet/` : phrase répétée 2x « Inscrite au barreau de Namur depuis le 1er octobre 2022. »
- site : pas de `robots.txt`
- site : pas de `sitemap`

## Contrôle métier (`agents/avocat/v2/controle-metier.sh wallaw awwwards`)

Journal : `.logs/wallaw-awwwards-revue1-metier.log`.

- « à juger » : `§9 : ation Diplôme d’études spécialisées en droit international et européen` (à vérifier par un humain).
- Liens externes : `https://avocats.be/aide-juridique` 200 ; `https://avocats.be/deontologie` 200.
- Code de déontologie lié sur 1 page.
- Polices tierces : 0.
- 404 du site : `dist/wallaw/awwwards/404.html`.
- Aucune ligne ALERTE ni « montant sur ».

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/cabinet/`
- `/honoraires/`
- `/rendez-vous/`
- `/mentions/`

## Faits à noter (hors pages capturées)

- Axe sur la 404 racine de `dist/` : `color-contrast` (serious), 2 nœuds `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1). Page racine, hors site, non traitée ici.
