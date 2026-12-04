# QA revue 2 — de-vous-a-nous-legacy (captures, Haiku)

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, sortie dans `dist/de-vous-a-nous/legacy/`.
Serveur : `serve.mjs dist --port 4503`, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/de-vous-a-nous/legacy/`) | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-legacy-revue2/home/planche.png` (14 images) |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-legacy-revue2/404/planche.png` (19 images) |

Note : `shoot.mjs --crawl --nav` n'a trouvé que 2 pages (accueil et 404) ; `--nav` indique qu'aucun lien vers une autre page n'a pu être cliqué. Les planches ont été produites ; `planche.py` a signalé « ignoré » pour les arguments `--colonnes 4 --largeur 480` (lus comme fichiers), sans effet sur le fichier produit.

## Chiffres des report.json

| Mesure | Accueil (desktop / mobile) | 404 (desktop / mobile) |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contraste à vérifier (axe) | 70 | 0 |
| LCP (ms) | 592 / 876 (`img` / `p.lead`) | 76 / 264 (`p` / `p`) |
| CLS | 0,001 / 0 | 0 / 0 |
| Chargement load (ms) | 939 / 2825 | 55 / 419 |
| Premier écran stable (settledMs) | 3699 / 5275 | 2288 / 2410 |
| Débordement horizontal | non / non | non / non |
| Éléments cachés (glHidden) | 0 / 0 | 0 / 0 |
| Cibles tactiles petites | 0 / 0 | 1 / 1 (« la page d'accueil », 128×20) |
| FPS défilement | 60 / 61 | non relevé dans l'extrait |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 |
| Clavier : piège | non | non |
| Mouvement réduit : texte caché / en mouvement | 0 / non | 0 / non |

Clavier, accueil : 12 arrêts de tabulation, premier arrêt « Aller au contenu » (lien d'évitement présent en premier), focus non bloqué.
Clavier, 404 : 2 arrêts puis sortie du document (« la page d'accueil », « Réalisé par »), focus non bloqué.

Hover (accueil) : 5 paires repos/survol capturées (`h-01` à `h-05`).

## Audit (`audit.mjs`, accueil)

- Résultat : **0 FAIL, 6 WARN**. Une seule page explorée (1 page crawlée).
- WARN :
  1. `/de-vous-a-nous/legacy/` : phrase répétée 2× « Rue de Grand Bry 42, 6110 Montigny-le-Tilleul »
  2. `/de-vous-a-nous/legacy/` : phrase répétée 2× « Les produits sont frais : des changements peuvent survenir dans les pr… »
  3. `/de-vous-a-nous/legacy/` : phrase répétée 3× « Midi 12 h 00 à 14 h 00 Soir 19 h 00 à 21 h 00 »
  4. `site` : pas de robots.txt
  5. `site` : pas de sitemap
  6. `/de-vous-a-nous/legacy/` : police ttf/otf livrée (`ieVq2YZ…Ncs2Za4Q.ttf`, woff2 demandé)
- Poids de la page la plus lourde : ~1185 Ko (HTML 6, JS 1 gz, CSS 6 gz, polices 103 Ko, images 1068 Ko).

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit. Les captures et le journal sont dans `.shots-…` et `.logs/` (gitignorés).
