# QA revue 1 : gecko-thai, variante legacy (captures, faits)

Build : `scripts/q.sh gecko-thai-legacy-revue1-build` (exit 0, 9 pages, dist/gecko-thai/legacy/).
Serveur local : port 4503 (arrêté en fin de passe).
Journaux : `.logs/gecko-thai-legacy-revue1-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/gecko-thai/legacy/`) | `.shots-gecko-thai-legacy-revue1/home/` | `.shots-gecko-thai-legacy-revue1/home/planche.png` |
| Namur (`/gecko-thai/legacy/namur/`) | `.shots-gecko-thai-legacy-revue1/gecko-thai-item/` | `.shots-gecko-thai-legacy-revue1/gecko-thai-item/planche.png` |
| 404 | `.shots-gecko-thai-legacy-revue1/404/` | `.shots-gecko-thai-legacy-revue1/404/planche.png` |

Note : `shoot.mjs --crawl --nav` n'a produit que ces 3 dossiers, alors que `audit.mjs` a crawlé 8 pages (accueil, namur, grez-doiceau, galerie, contact, traiteur, carte-namur, carte-grez-doiceau). Les captures des 5 autres pages n'existent pas dans ce run.

## Chiffres par page (report.json)

| Mesure | Accueil | Namur | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| LCP desktop | 244 ms | 232 ms | 32 ms |
| CLS desktop | 0,003 | 0,002 | 0 |
| LCP mobile (throttled) | 916 ms | 812 ms | 220 ms |
| CLS mobile | 0 | 0,14 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 5 / 0 | 4 / 0 | 1 / 1 |
| FPS scroll desktop / mobile | 61 / 61 | 60 / 60 | 61 / n.d. |
| Clavier : focus invisible | aucun | `a "081 / 41 48 88"` | aucun |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Mouvement en réduction (reduced motion) | 0 texte caché, pas de mouvement | idem | idem |

Cibles tactiles petites (desktop, accueil) : téléphones et e-mail du pied et des coordonnées (19 px de haut), `la page d'accueil` sur la 404 (20 px).

## Audit (audit.mjs)

- FAIL : 0
- WARN : 81, dont :
  - 24 : police `.ttf` / `.otf` livrée (use woff2), sur 8 pages ;
  - 8 : `no canonical link` ;
  - 8 chacun : `missing twitter:card`, `missing og:title`, `missing og:image`, `missing og:description` ;
  - 8 : horaires répétés 5 fois (« 11:30 à 14:30 17:30 à 21:30 » ou « 11:00 à 14:00 17:00 à 21:30 ») ;
  - 1 : `title is 75 chars (keep <= 70)` ;
  - 1 : phrase répétée 3 fois (« dès 9,50 € végétarien 9,50 €, poulet 10 €, boeuf 10,50 €, canard/scamp »).
- Poids de la page la plus lourde : `/gecko-thai/legacy/galerie/`, environ 819 Ko (images 670 Ko, polices 139 Ko).

## Pièges relevés

- `planche.py --largeur 480` : l'option n'est pas reconnue, « 480 » est traitée comme un fichier (ignoré). Les planches sortent quand même à 1920 px de large (1920 x 5280, 19 images).
- `curl -s -o` est refusé par le hook de sobriété : utiliser `scripts/q.sh` ou `wget -q -O`.
