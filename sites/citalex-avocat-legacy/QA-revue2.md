# QA revue 2 : citalex-avocat legacy (avocat-v1)

Build : `scripts/q.sh citalex-avocat-legacy-revue2-build` (exit 0), sortie `dist/citalex-avocat/legacy/`.
Serveur local : port 4604 (le port 4503 était déjà occupé par un autre processus ; arrêté après la capture).
Captures : `.shots-citalex-avocat-legacy-revue2/<page>/` (report.json dans chaque dossier).
Journaux : `.logs/citalex-avocat-legacy-revue2-{build,shoot,audit}.log`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/citalex-avocat/legacy/` | `.shots-citalex-avocat-legacy-revue2/home/` | `.shots-citalex-avocat-legacy-revue2/home/planche.png` |
| Fiche `/citalex-avocat/legacy/citalex/` | `.shots-citalex-avocat-legacy-revue2/citalex-avocat-item/` | `.shots-citalex-avocat-legacy-revue2/citalex-avocat-item/planche.png` |
| 404 (`__shoot-missing-page`) | `.shots-citalex-avocat-legacy-revue2/404/` | `.shots-citalex-avocat-legacy-revue2/404/planche.png` |

Remarque : le crawl de l'audit a trouvé 20 pages, mais la capture n'a produit que ces 3 dossiers.

## Chiffres par page (report.json)

| Indicateur | Accueil | Fiche | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 : `color-contrast`, 2 nœuds (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1) |
| LCP desktop | 544 ms | 356 ms | 44 ms |
| LCP mobile (throttled) | 904 ms | 1088 ms | 212 ms |
| CLS desktop | 0 | 0,001 | 0 |
| CLS mobile | 0,035 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors gabarit (offenders) | 0 | 0 | 0 |
| Petites cibles tactiles | 0 | 0 | 1 : « la page d'accueil » 128x20 |
| Clavier : pile de focus | Aller au contenu, accueil, téléphone, Le cabinet, Avocates, Équipe, Matières, Tarification, Contact, ... | idem | « la page d'accueil », « Réalisé par », sortie du document |
| Clavier : lien d'évitement en premier | oui | oui | non |
| Clavier : focus invisible / bloqué | 0 / non | 0 / non | 0 / non |
| Mouvement réduit : texte masqué / animé | 0 / non | 0 / non | 0 / non |
| FPS défilement desktop | 61 | 60 | 61 |

Notes du rapport : les FPS desktop viennent d'un GPU logiciel headless (plancher, pas une mesure matérielle) ; les données mobile sont prises à 4x de ralentissement CPU, slow 4G.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 147 WARN**.
- Les WARN relevés dans le journal concernent les polices : fichiers `.ttf`/`.otf` livrés (à convertir en woff2) et « fonts 337 KB (fewer weights, variable font, subset) ». Ils apparaissent sur les pages faillite, règlement collectif de dettes, liquidation de sociétés et mentions, et sur les pages des matières.
- Poids de la page la plus lourde : `/citalex-avocat/legacy/equipe-administrative/`, ~613 KB (HTML 3, JS 1 gz, CSS 5 gz, polices 337, images 268).
