# QA revue 2 — chez-guillaume / raw-skills

Faits extraits des `report.json` et de l'audit. Aucune analyse de design.

## Build

- `scripts/q.sh … build-site.mjs sites/chez-guillaume-raw-skills` : exit 0, 5 pages construites, sortie dans `dist/chez-guillaume/raw-skills/`.
- Journal : `.logs/chez-guillaume-raw-skills-revue2-build.log`.

## Captures et planches

Le shoot a produit 3 dossiers (`shoot.mjs` annonce « 3 pages shot »). L'audit crawle 4 pages : `maison/` et `infos/` n'ont pas de dossier de captures.

| Page | Dossier de captures | Planche |
|---|---|---|
| `/chez-guillaume/raw-skills/` (accueil) | `/home/user/KYW-test-restaurant/.shots-chez-guillaume-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-chez-guillaume-raw-skills-revue2/home/planche.png` |
| `/chez-guillaume/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-chez-guillaume-raw-skills-revue2/chez-guillaume-item/` | `/home/user/KYW-test-restaurant/.shots-chez-guillaume-raw-skills-revue2/chez-guillaume-item/planche.png` |
| Contrôle 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-chez-guillaume-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-chez-guillaume-raw-skills-revue2/404/planche.png` |

Les trois planches font 1920 px de large (4 colonnes × 480 px) et 5280 px de haut, 19 vignettes chacune. Note : `scripts/planche.py` lit `--colonnes`/`--largeur` comme des fichiers (elles apparaissent comme « ignoré » dans le journal) ; la mise en page 4×480 est quand même appliquée.

## Chiffres par page (report.json)

| Page | Erreurs console | Requêtes en échec | LCP desktop / mobile (ms) | CLS desktop / mobile | Débordement X desktop / mobile | Cibles tactiles trop petites desktop / mobile | Clavier (focus invisible, sans focus visible, lien d'évitement en premier, bloqué) | Hover sans changement | Axe serious / violations | Contraste à revoir |
|---|---|---|---|---|---|---|---|---|---|---|
| accueil | 0 | 0 | 160 / 932 | 0 / 0 | non / non | 0 / 1 | 0 / 0, skip-link non premier, non bloqué | 0 | 0 / 0 | 22 |
| carte | 0 | 0 | 64 / 908 | 0 / 0 | non / non | 0 / 1 | 0 / 0, skip-link non premier, non bloqué | 0 | 0 / 0 | 19 |
| 404 (contrôle) | 0 | 0 | 36 / 240 | 0 / 0 | non / non | 1 / 1 | 0 / 0, skip-link non premier, non bloqué | 2 | 1 / 1 | 0 |

Détails :

- Accueil et carte, cibles trop petites mobile : « Chez Guillaume, accueil 128x21 ».
- Contrôle 404, cibles trop petites : « la page d'accueil 128x20 » (desktop et mobile).
- Contrôle 404, hover sans changement : `h-01 a "la page d'accueil"`, `h-02 a "Réalisé par"`.
- Contrôle 404, axe serious : `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).
- Mouvement réduit : 0 texte caché, animation non active (accueil, carte, 404).
- FPS desktop : rapporté par l'outil comme plancher (rendu logiciel headless), non mesuré sur matériel réel.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 6 WARN**.
- WARN :
  - `/chez-guillaume/raw-skills/` : 2 tirets em/en dans le texte visible.
  - `/chez-guillaume/raw-skills/carte/` : 2 tirets em/en.
  - `/chez-guillaume/raw-skills/maison/` : 2 tirets em/en.
  - `/chez-guillaume/raw-skills/infos/` : 4 tirets em/en.
  - site : pas de `robots.txt`.
  - site : pas de `sitemap`.
- Page la plus lourde : `maison/`, ~266 KB (HTML 5, JS 1 gz, CSS 5 gz, polices 30, images 225).

## Journaux

- Shoot : `.logs/chez-guillaume-raw-skills-revue2-shoot.log`
- Audit : `.logs/chez-guillaume-raw-skills-revue2-audit.log`
- Planches : `.logs/chez-guillaume-raw-skills-revue2-planche.log`
- Serveur : arrêté (PID 30128 lancé, `kill` exécuté).
