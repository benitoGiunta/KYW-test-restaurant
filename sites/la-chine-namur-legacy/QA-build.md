# QA build : la-chine-namur-legacy

Passe : build · Phase : test · Rôle : captures · Faits seulement (pas d'analyse de design).

Build : `pnpm`-équivalent `scripts/build-site.mjs sites/la-chine-namur-legacy` exécuté sans erreur (exit 0), sortie `dist/la-chine-namur/legacy/`. 3 pages construites (`/404.html`, `/carte/index.html`, `/index.html`).

Serveur de test : `serve.mjs dist --port 4503`, arrêté après les captures (PID 17280). Racine testée : `http://127.0.0.1:4503/la-chine-namur/legacy/`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/la-chine-namur/legacy/` | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-legacy-build/home/planche.png` |
| Carte `/la-chine-namur/legacy/carte/` | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-legacy-build/la-chine-namur-item/` | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-legacy-build/la-chine-namur-item/planche.png` |
| Page 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-legacy-build/404/planche.png` |

Chaque planche : 19 vignettes (1920 × 5280 px). Le résumé des captures est dans `/home/user/KYW-test-restaurant/.shots-la-chine-namur-legacy-build/summary.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contrastes à vérifier (axe review) | 7 | 0 | 0 |
| LCP desktop / mobile (ms) | 536 / 1084 | 528 / 1148 | 40 / 220 |
| CLS desktop / mobile | 0,035 / 0,002 | 0,022 / 0,023 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 8 / 0 | 6 / 0 | 1 / 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Survol : changement de couleur seul | 6 | 4 | 0 |
| Survol : éléments recouverts | 0 | 0 | 0 |
| Survol : sans changement | 1 | 2 | 2 |
| Cibles de survol testées | 7 | 7 | 2 |

Détail utile :
- Accueil, contrastes à vérifier : liens « Télécharger la carte 2026 en PDF », « n° 1 à 7 Potages dès 5,50 € », « Réserver au 081 41 47 88 », « Voir la carte », « 081 41 47 88 », « La maison » (survol en couleur seule) ; « La Chine, accueil » sans changement au survol.
- Accueil, cibles desktop trop petites : « Télécharger la carte 2026 237×20 », « Ouvrir l'itinéraire 121×20 », « info@lachinenamur.be 158×20 », « Itinéraire 254×22 », « 081 41 47 88 254×22 », « info@lachinenamur.be 254×22 », « La carte 254×22 », « Carte 2026 en PDF 254×22 ». Aucune sur mobile.
- Carte, survol en couleur seule : « Réserver au 081 41 47 88 », « Carte 2026 en PDF », « Potages », « Réserver au 081 41 47 88 » (second lien).
- 404 : contraste serious sur 2 nœuds (`color-contrast`).
- Mention dans le rapport : le FPS desktop est mesuré sur GPU logiciel (plancher, pas une mesure réelle) ; le mobile tourne à 4× de ralentissement CPU.

Accueil, LCP desktop : élément `img`. LCP mobile : `h1#h-titre`. Carte, LCP mobile : `img`. 404, LCP : `p`.

## Audit (audit.mjs, 2 pages explorées : accueil et carte)

Résultat : **0 FAIL, 20 WARN**.

Les WARN :
- Site : pas de `robots.txt`, pas de `sitemap` (2).
- Polices TTF/OTF livrées, à remplacer par WOFF2 : 5 fichiers, sur chacune des 2 pages (10).
- Poids des polices 14 622 KB, « fewer weights, variable font, subset » (2).
- Poids de page ~15 294 KB (accueil) et ~14 728 KB (carte) ; seuil visé < 3 MB (2).

Totaux de l'audit : HTML 5, JS 1 (gz), CSS 6 (gz), polices 14 622 KB, images 660 KB (page la plus lourde : accueil).

Le rapport d'audit ne signale aucune erreur sur la page 404 ; la violation axe `color-contrast` relevée ci-dessus n'apparaît que dans le rapport de capture de cette page.

## Pièges rencontrés (passe build)

- Un premier lancement de `shoot.mjs` a échoué (`ERR_CONNECTION_REFUSED`) : le serveur n'était pas encore démarré, car la commande `curl` a été refusée par le hook de sobriété. Captures refaites après démarrage du serveur ; seuls les résultats du second passage sont retenus.
- `scripts/planche.py` lit les valeurs des options `--colonnes` et `--largeur` comme des images (`ignoré 4`, `ignoré 480` dans le journal). Les planches sont produites correctement ; le script n'a pas été modifié.
