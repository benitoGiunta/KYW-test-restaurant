# QA build : yummy-ramen / raw-skills

Build : `scripts/build-site.mjs` exit 0, 5 pages construites, sortie `dist/yummy-ramen/raw-skills/`. Journal : `.logs/yummy-ramen-raw-skills-build-build.log`.
Serveur de test : `dist` sur port 4504, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `.shots-yummy-ramen-raw-skills-build/home/` | `.shots-yummy-ramen-raw-skills-build/home/planche.png` |
| Carte `/carte/` | `.shots-yummy-ramen-raw-skills-build/yummy-ramen-item/` | `.shots-yummy-ramen-raw-skills-build/yummy-ramen-item/planche.png` |
| 404 (page absente) | `.shots-yummy-ramen-raw-skills-build/404/` | `.shots-yummy-ramen-raw-skills-build/404/planche.png` |

Planches : `planche.py` a ignoré `--colonnes 4 --largeur 480` (lus comme des fichiers, « ignoré »). Les planches sont sorties à 1920 × 5280 px, 19 images chacune.
Le `shoot.mjs --crawl` a rapporté « 3 pages shot » : `/esprit/` et `/infos/` n'ont pas de dossier de captures.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe : contraste à vérifier | 22 | 87 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 84 (`span.marque__nom`) | 60 (`h1#titre-carte`) | 32 (`p`) |
| LCP mobile (ms) | 1076 (`p.surtitre`) | 732 (`h1#titre-carte`) | 216 (`p`) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Survol : sans changement / cibles | 0 / 0 | 2 (`Tout`, `Ramen 19`) | 2 (`la page d'accueil`, `Réalisé par`) |
| Mouvement réduit : texte caché / animé | 0 / non | 0 / non | 0 / non |

Détail 404 : `.kyw-footer__note` et un `span` en `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).
Détail clavier accueil : 12 arrêts, aucun focus invisible.

## Audit (audit.mjs)

Résultat : 0 FAIL, 6 WARN.
- WARN `/yummy-ramen/raw-skills/` : 3 tirets em/en dans le texte visible
- WARN `/yummy-ramen/raw-skills/carte/` : 3 tirets em/en
- WARN `/yummy-ramen/raw-skills/esprit/` : 3 tirets em/en
- WARN `/yummy-ramen/raw-skills/infos/` : 5 tirets em/en
- WARN site : pas de robots.txt
- WARN site : pas de sitemap

Note : l'audit a parcouru `/esprit/` et `/infos/` (non capturées).
Journal de l'audit : `.logs/yummy-ramen-raw-skills-build-audit.log`.

Note : le build a écrit `sitemap-index.xml` (journal build) ; l'audit signale « no sitemap » (il ne trouve peut-être pas ce nom de fichier).
