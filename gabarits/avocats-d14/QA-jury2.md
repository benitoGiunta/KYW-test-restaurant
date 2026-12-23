# QA jury 2 : gabarits/avocats-d14

Faits seuls. Build : `scripts/q.sh avocats-d14-jury2-build` (exit 0, 17 pages construites en 2,69 s, `dist/gabarits/avocats-d14/`).
Serveur statique : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4526` (PID 10790, arrêté).

## Captures et planches

Capture crawl : 16 pages découvertes, 3 dossiers de capture produits (`--crawl --nav`).

| Page | Dossier | Planche | Captures |
|---|---|---|---|
| Accueil | `.shots-avocats-d14-jury2/home/` | `.shots-avocats-d14-jury2/home/planche.png` | d-*, m-*, h-*, k-*, r-* (report.json) |
| Fiche matière (`/matieres/famille/`) | `.shots-avocats-d14-jury2/gabarits-item/` | `.shots-avocats-d14-jury2/gabarits-item/planche.png` | idem |
| 404 | `.shots-avocats-d14-jury2/404/` | `.shots-avocats-d14-jury2/404/planche.png` | idem |

Note : `scripts/planche.py` ne reconnaît pas `--colonnes` ni `--largeur` (ils sont lus comme des fichiers, avertissements « ignoré » dans le journal). Les trois planches sont sorties en 1920 x 5280 px, 19 images chacune.

## Rapport par page (report.json)

| Mesure | Accueil | Fiche matière | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast x2) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 216 (h1.fourche__titre) | 120 (h1.fourche__titre) | 44 (p) |
| LCP mobile (ms, throttled) | 1100 (p) | 1036 (p) | 244 (p) |
| Débordement horizontal | non | non | non |
| Éléments cachés (GL / texte) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop / mobile) | 0 / 1 (« Heger Association » 141x22) | 0 / 1 (idem) | 1 (« la page d'accueil » 128x20) / 0 |
| FPS scroll desktop / mobile | 60 / 58 | 60 / 60 | 60 / 60 |
| Focus clavier non visible | 2 | 2 | 0 |
| Focus clavier invisible | 0 | 0 | 0 |
| Survol sans changement | 2 | 1 | 2 |
| Information par couleur seule | 0 | 1 | 0 |
| Lien d'évitement en premier | non | non | non |
| Mouvement réduit respecté | non | non | non |
| Mouvement en veille | non | non | non |
| Titre de page | « HEGER Association d'avocats | Avocats à Namur » | « Droit de la famille | HEGER Association d'avocats » | « Page introuvable · KYW » |

Parcours de navigation : l'accueil mène à `/matieres/famille/` ; la fiche revient à l'accueil. La 404 mène à `/`.

Titre de l'accueil : h1 « DROIT DE LA FAMILLE : Comment divorcer ? » (texte du héros, pas le nom du cabinet).

## Audit (scripts/audit.mjs)

Résultat : **0 FAIL, 62 WARN**.

- WARN `site` : absence de `robots.txt`.
- WARN `site` : absence de `sitemap`.
- 60 WARN « phrase répétée » sur 16 pages. Exemples : « » sur le site du cabinet » (8 occurrences sur l'accueil), « Droit des assurances et des responsabilités » (4 sur `/avocats/`), « Comment divorcer par consentement mutuel ? » (2 sur `/matieres/famille/`). Liste complète dans `.logs/avocats-d14-jury2-audit.log`.

Fichiers : `.logs/avocats-d14-jury2-shoot.log`, `.logs/avocats-d14-jury2-audit.log`, `.logs/planche-avocats-d14-*.log`.
