# QA revue 3 : helius-avocats, variante awwwards (avocat-v3)

Faits seulement (mécanique). Build : `dist/helius-avocats/awwwards/`, 7 pages HTML (`404.html`, `cabinet/`, `honoraires/`, `index.html`, `matieres/`, `mentions/`, `rendez-vous/`). Serveur local `http://127.0.0.1:5101/helius-avocats/awwwards/`, arrêté après les captures.

## Captures et planches par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/`) | `/home/user/KYW-test-restaurant/.shots-helius-avocats-awwwards-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-helius-avocats-awwwards-revue3/home/planche.png` |
| Matières (`/matieres/`) | `/home/user/KYW-test-restaurant/.shots-helius-avocats-awwwards-revue3/helius-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-helius-avocats-awwwards-revue3/helius-avocats-item/planche.png` |
| 404 du site (`404.html`) | `/home/user/KYW-test-restaurant/.shots-helius-avocats-awwwards-revue3/404-site/` (pas de report.json, captures seulement) | `/home/user/KYW-test-restaurant/.shots-helius-avocats-awwwards-revue3/404-site/planche.png` |

La 404 racine de `dist/` (restaurants) est ignorée, comme demandé. Les planches ont été produites à la largeur par défaut du script (1920 px) : les options `--colonnes` et `--largeur` ont été lues comme des fichiers et ignorées.

## Chiffres (report.json)

| Mesure | Accueil | Matières |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 (0 sérieuse) ; 15 contrastes « à revoir » | 0 (0 sérieuse) ; 9 contrastes « à revoir » |
| LCP desktop | 148 ms (img) | 88 ms |
| LCP mobile | 1144 ms (img) | 984 ms (p.intro) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 |
| Éléments hors champ (offenders) desktop / mobile | 0 / 0 | 0 / 0 |
| Chargement (load) desktop / mobile | 118 ms / 1986 ms | 117 ms / 1780 ms |
| FPS scroll desktop (plancher headless) | 60 (frame max 17 ms) | 60 (frame max 17 ms) |
| Clavier : piège de focus / focus invisible / focus absent | non / 0 / 0 | non / 0 / 0 |

Clavier, ordre de tabulation accueil : lien « Aller au contenu », logo, Matières, Le cabinet, Honoraires, Rendez-vous, téléphone, Prendre rendez-vous, Appeler, puis les trois cartes de matières. Lien d'évitement en premier : oui.

Page 404 du site (sans report.json) : aucune mesure chiffrée ; les captures montrent une page « Cette page est introuvable » avec ses liens de retour, sans page d'erreur du navigateur.

## Audit (`audit.mjs`)

- Pages crawlées : 6 (`/`, `/matieres/`, `/rendez-vous/`, et trois autres du crawl).
- FAIL : 0
- WARN : 5
  - `/matieres/` : phrase répétée 2 fois, « Recours contre les décisions sur les permis »
  - `/matieres/` : phrase répétée 2 fois, « Droit de l’urbanisme et de l’environnement »
  - `/rendez-vous/` : phrase répétée 2 fois, « Rue Henri Lemaître 86 5000 Namur »
  - site : pas de robots.txt
  - site : pas de sitemap

Note : le serveur de test ne sert ni robots.txt ni sitemap ; la sitemap est pourtant générée dans `dist/` par le build (`sitemap-index.xml`).

## Contrôle métier (`agents/avocat/v3/controle-metier.sh`)

- Pages : 6
- Liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`, `https://avocats.be/trouver-une-avocate`
- Code de déontologie lié sur 1 page(s)
- Polices tierces : 0
- 404 du site : `dist/helius-avocats/awwwards/404.html`
- Mentions : protection des données présente
- ALERTE / « à juger » / « montant sur » : une ligne sans libellé complet (`§9 : (frais de justice, d’huissier ou d’expert). Provisions et rel…`), tronquée dans le journal ; à lire dans `.logs/helius-avocats-awwwards-revue3-metier.log` ligne 8.
- Pied KYW : surcharge de taille ≥ 17 px (`font-size:.75rem font-size:1.0625rem`), ligne 10 du journal.

## Pages non capturées par le crawl

Non capturées : `/cabinet/`, `/honoraires/`, `/mentions/`, `/rendez-vous/`. Le crawl n'a capturé que l'accueil et `/matieres/` (plus la 404 racine, ignorée). L'agent suivant doit capturer ces quatre pages (`shoot.mjs <url> --out …`).

## Notes d'exécution

- Serveur : PID 8954, journal « serving », pas d'EADDRINUSE. Arrêté à l'étape 5.
- Captures : aucune page d'erreur du navigateur dans les planches de l'accueil et de la 404 ; pas de relance nécessaire.
- Hors périmètre de cette revue : la 404 racine de `dist/` a un axe sérieux (1) dans `summary.json` ; non traité ici.
