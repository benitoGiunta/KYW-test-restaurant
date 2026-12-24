# QA revue1 : gilson-avocat / legacy (version avocat-v2)

Faits seulement, extraits des captures et des rapports (`report.json`). Serveur local : `dist/` sur port 6172, chemin `/gilson-avocat/legacy/`. Build : OK (15 pages, exit 0).

## Captures par page

| Page capturée | Dossier de captures | Planche |
|---|---|---|
| `/gilson-avocat/legacy/` (accueil) | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue1/home/planche.png` |
| `/gilson-avocat/legacy/competences/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue1/gilson-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue1/gilson-avocat-item/planche.png` |
| `/gilson-avocat/legacy/404.html` (404 du site) | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue1/404-site/planche.png` |

La 404 racine de `dist/` (restaurants) n'est pas celle du site et n'est pas traitée.

## Chiffres par page

| Mesure | Accueil | Compétences | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 (serious 0) | 0 (serious 0) | 0 (serious 0) |
| Axe : contrastNeedsReview | 14 | 0 | 0 |
| LCP desktop (ms) | 80 | 60 | 44 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile throttled (ms) | 952 | 796 | 788 |
| CLS mobile | 0,072 | 0,072 | 0,07 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Texte caché (reduced) | 0 | 0 | 0 |
| Mouvement en réduit | non | non | non |
| FPS défilement desktop | 60 | 60 | n.d. |

Clavier : ordre de tabulation relevé sur les trois pages (liens de navigation, puis contenu). Les quatre focus `k-0x` sont capturés pour chaque page.

Survol : sur l'accueil, 6 cibles (`h-01` à `h-06`) ; sur la page compétences, 6 cibles ; sur la 404, 1 cible. La cible `h-01` de la 404 (« Revenir à l'accueil ») change de couleur de fond et de bordure au survol.

Sur la 404, le rapport de survol liste `colorOnly` pour `h-01` (changement de couleur seulement).

## Audit (`audit.mjs`)

- 14 pages explorées par le crawl de l'audit.
- FAIL : 0.
- WARN : 35.
- Journal complet : `/home/user/KYW-test-restaurant/.logs/gilson-avocat-legacy-revue1-audit.log`.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh gilson-avocat legacy`)

- Liens 200 : https://avocats.be/aide-juridique, https://avocats.be/deontologie, https://avocats.be/trouver-une-avocate, https://www.avocats.be/.
- Code de déontologie lié sur 2 page(s).
- Polices tierces : 0.
- 404 du site : `dist/gilson-avocat/legacy/404.html`.
- Lignes « §9 » du contrôle (à juger) :
  - `§9 : M)Pension, prépension, revenu garanti aux personnes âgéesAllocatio`
  - `§9 : roit (UCL)Diplôme d'études spécialisées en droit social (ULiège)`
- Aucune ligne ALERTE ni « montant sur » dans le journal.

## Pages du site non capturées par le crawl (à capturer par l'agent suivant)

- `/gilson-avocat/legacy/avocats/`
- `/gilson-avocat/legacy/avocats/clara-degueldre/`
- `/gilson-avocat/legacy/avocats/france-lambinet/`
- `/gilson-avocat/legacy/avocats/guillaume-van-de-laer/`
- `/gilson-avocat/legacy/avocats/olivier-van-de-laer/`
- `/gilson-avocat/legacy/avocats/rita-dortona/`
- `/gilson-avocat/legacy/avocats/steve-gilson/`
- `/gilson-avocat/legacy/avocats/tessa-lecrit/`
- `/gilson-avocat/legacy/contact/`
- `/gilson-avocat/legacy/liens/`
- `/gilson-avocat/legacy/mentions/`
- `/gilson-avocat/legacy/publications/`

## Notes de méthode

- Le crawl (`shoot.mjs --crawl --nav`) a produit 3 dossiers de pages seulement ; les dossiers sont nommés par route.
- `planche.py` a ignoré les options `--colonnes` et `--largeur` (traitées comme fichiers) ; les planches ont été produites avec la mise en page par défaut (1920 px de large).
- Le serveur (PID 3972) a été arrêté après les captures.
