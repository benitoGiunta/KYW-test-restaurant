# QA revue 2 : philfa / raw-skills (captures)

Build : `scripts/build-site.mjs sites/philfa-raw-skills` OK (5 pages, `dist/philfa/raw-skills/`).
Serveur local : `serve.mjs dist --port 4504`, arrêté après les captures.
Captures : `.shots-philfa-raw-skills-revue2/` (dossiers `home`, `philfa-item` = /carte/, `404`, chacun avec `report.json`).
Note : `shoot.mjs` a produit 3 dossiers ; l'audit a crawlé 4 pages dont `/maison/`, sans capture dédiée.

## Planches-contact

- `/home/user/KYW-test-restaurant/.shots-philfa-raw-skills-revue2/home/planche.png` (19 images)
- `/home/user/KYW-test-restaurant/.shots-philfa-raw-skills-revue2/philfa-item/planche.png` (19 images)
- `/home/user/KYW-test-restaurant/.shots-philfa-raw-skills-revue2/404/planche.png` (19 images)

## Chiffres par page

| Mesure | home `/` | philfa-item `/carte/` | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe : contrastNeedsReview | 16 | 10 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 80 / 1260 | 84 / 1204 | 36 / 240 |
| Load desktop / mobile (ms) | 55 / 1212 | 46 / 798 | 17 / 411 |
| FPS scroll desktop / mobile | 60 / 60 | 59 / 61 | 61 / 61 |
| Pire frame desktop / mobile (ms) | 17 / 17 | 33 / 17 | 17 / 17 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments hors cadre (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Survol : cibles testées | 7 | 5 | 2 |
| Survol : couleur seule | 1 | 0 | 0 |
| Survol : sans changement | 0 | 0 | 2 |
| Survol : recouvertes | 0 | 0 | 0 |
| Mouvement réduit : texte caché / mouvement | 0 / non | 0 / non | 0 / non |
| H1 | 1 (« PhilFa, brasserie rue de Marchovelette ») | 1 (« La carte ») | 1 (« Page introuvable ») |
| Titre | PhilFa · brasserie rue de Marchovelette, Namur | La carte · PhilFa, Namur | Page introuvable · KYW |

Détails utiles :
- home : survol « Toute la carte, 24 plats » (h-03) ne change que la couleur de bordure (`colorOnly`).
- 404 : axe color-contrast sur `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).
- 404 : cible trop petite « la page d'accueil » 128x20 px (desktop et mobile).
- Mise en garde du rapport : FPS desktop mesurés en headless sur GPU logiciel ; LCP et FPS mobile sont les mesures retenues.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 7 WARN** (4 pages crawlées, `/philfa/raw-skills/`).

- WARN `/philfa/raw-skills/` : 2 tirets em/en dans le texte visible.
- WARN `/philfa/raw-skills/carte/` : 2 tirets em/en dans le texte visible.
- WARN `/philfa/raw-skills/maison/` : 2 tirets em/en dans le texte visible.
- WARN `/philfa/raw-skills/infos/` : 2 tirets em/en dans le texte visible.
- WARN `/philfa/raw-skills/infos/` : phrase répétée 2 fois : « Fermé le dimanche et le lundi. »
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap.

Journal complet : `.logs/philfa-raw-skills-revue2-audit.log`.
