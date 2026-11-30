# QA build : coulisses-de-namur / legacy (phase test, passe build)

Build : `node scripts/build-site.mjs sites/coulisses-de-namur-legacy` : exit 0, 8 pages, sortie dans `dist/coulisses-de-namur/legacy/`.
Serveur de test : `http://127.0.0.1:4503/coulisses-de-namur/legacy/` (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche | Report |
|---|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-legacy-build/home/planche.png` | `.../home/report.json` (complet) |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-legacy-build/carte/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-legacy-build/carte/planche.png` | `.../carte/report.json` (complet) |
| Carte (1re tentative du crawl) | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-legacy-build/coulisses-de-namur-item/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-legacy-build/coulisses-de-namur-item/planche.png` | absent (run interrompu) |
| 404 | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-legacy-build/404/` | aucune (aucun PNG) | absent (run interrompu) |

Pages auditées (audit.mjs, 7 pages crawlées) non capturées : boissons-vins, menus, photos, take-away-noel, contact, kyw (pas de dossier de captures). Le crawl de shoot.mjs a été interrompu : une tâche a été arrêtée pendant la capture de la page carte ; la capture ciblée de carte a ensuite été refaite seule.

Remarque sur les planches : pour le dossier `coulisses-de-namur-item`, aucun `m-*.png` n'existe ; `planche.py` a signalé des arguments ignorés (`4`, `480`) à cause d'un glob sans correspondance, la planche a été produite quand même.

## Chiffres (report.json : accueil et carte)

| Indicateur | Accueil (desktop / mobile) | Carte (desktop / mobile) |
|---|---|---|
| LCP | 408 ms (h1) / 764 ms (h1) | 348 ms (p.lead) / 692 ms (p.lead) |
| CLS | 0,032 / 0,044 | 0,014 / 0,005 |
| loadMs | 727 / 1577 | 697 / 1446 |
| Débordement horizontal | non / non | non / non |
| Éléments cachés (glHidden) | 0 / 0 | 0 / 0 |
| FPS défilement (headless, plancher) | 61 (pire trame 17 ms) / 60 (mobile, 4x CPU) | 61 / 60 |
| Cibles tactiles petites | 4 desktop / 1 mobile | 3 desktop / 1 mobile |
| Violations axe | 0 (serious 0) ; 17 contrastes à vérifier | 0 (serious 0) ; 5 contrastes à vérifier |
| Requêtes en échec (failed) | aucune | aucune |
| Erreurs console | 1 : 404 (ressource non identifiée), desktop | 1 : 404 (ressource non identifiée), desktop |
| Clavier : arrêts de tabulation | 12 | 12 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non |
| Clavier : skipLinkFirst | false (le premier arrêt est pourtant « Aller au contenu ») | false (idem) |
| Hover (éléments testés) | 5 | 5 |
| Reduced motion : texte caché / mouvement | 0 / non | 0 / non |

Cibles tactiles petites (desktop, accueil) : « Voir le plan » 81x20, « 081/83.43.83 » 81x18, « Les Coulisses sur Facebook » 175x18, « Horaires et accès » 109x18.
Cibles tactiles petites (desktop, carte) : « 081/83.43.83 » 81x18, « Les Coulisses sur Facebook » 175x18, « Horaires et accès » 109x18.

Notes du report : FPS desktop mesurés en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; mobile à 4x de ralentissement CPU, slow 4G.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 76 au total. Les lignes affichées par audit.mjs (16) sont des « ttf/otf font shipped » (polices .ttf/.otf au lieu de woff2) sur menus, photos, take-away-noel, contact. Le total de 76 n'a pas été détaillé par page ; le détail complet est dans `.logs/coulisses-de-namur-legacy-build-audit.log`. Poids de la page la plus lourde : `/coulisses-de-namur/legacy/photos/` ~578 KB ; fonts 244, images 325.

## Non fait / limites

- Pas de report.json pour les pages boissons-vins, menus, photos, take-away-noel, contact, kyw.
- Pas de planche pour la page 404 (aucune capture).
- Les 404 console ne sont pas identifiées dans le report ; à identifier par la session de correction si besoin.
- Aucun fichier source modifié, aucun commit.
