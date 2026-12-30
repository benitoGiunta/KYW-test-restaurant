# QA revue 2 — kolanta / raw-skills (faits, sans analyse de design)

Build : `sites/kolanta-raw-skills` → `dist/kolanta/raw-skills/` (exit 0, 5 pages construites).
Serveur local : `dist/` sur http://127.0.0.1:4504/kolanta/raw-skills/ (arrêté après les captures).
Journaux : `.logs/kolanta-raw-skills-revue2-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/kolanta/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-kolanta-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-kolanta-raw-skills-revue2/home/planche.png` |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-kolanta-raw-skills-revue2/kolanta-item/` | `/home/user/KYW-test-restaurant/.shots-kolanta-raw-skills-revue2/kolanta-item/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-kolanta-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-kolanta-raw-skills-revue2/404/planche.png` |

Remarques : `shoot.mjs --crawl` a capturé 3 pages ; `audit.mjs` en a crawlé 4 (dont `/kolanta/raw-skills/maison/`, non capturée). `scripts/planche.py` n'a pas reconnu `--colonnes` ni `--largeur` (traités comme fichiers, ignorés) : les planches sont sorties à la largeur par défaut, 1920 × 5280 px, 19 images chacune.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (dont serious) | 0 (0) | 0 (0) | 1 (1) : `color-contrast`, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| axe contrastNeedsReview | 24 | 185 | 0 |
| LCP desktop | 80 ms (img.arche__img) | 72 ms (img.arche__img) | 32 ms (p) |
| LCP mobile | 956 ms (img.arche__img) | 964 ms (img.arche__img) | 228 ms (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles tactiles desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS scroll desktop / mobile | 61 / 60 | 60 / 61 | 60 / 61 |
| Éléments de focus invisibles / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Arrêts clavier (stops) | 12 | 12 | 3 |
| Bloqué au clavier | non | non | non |
| Survols testés (hover) | 5 | 5 | 5 |

Mesures de FPS desktop : rendu headless sur GPU logiciel, à traiter comme un plancher (indication du rapport).

## Audit (audit.mjs, 4 pages crawlées, `/kolanta/raw-skills/maison/` incluse : ~757 KB, 37 polices, 709 images)

- FAIL : 0
- WARN : 3
  - `/kolanta/raw-skills/` : phrase répétée 2 fois : « Chaussée de Dinant 717, 5100 Wépion »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

Le journal de l'audit ne liste aucune autre ligne d'alerte. Les 4 pages crawlées ne sont pas toutes capturées (voir remarques).
