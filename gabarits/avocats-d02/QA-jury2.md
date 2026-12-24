# QA jury 2 : gabarits/avocats-d02

Build : `scripts/build-site.mjs gabarits/avocats-d02` : OK (22 pages, 1,76 s). Sortie : `dist/gabarits/avocats-d02/`.
Serveur local : `serve.mjs dist --port 4502`, arrêté après contrôle.
Captures : `/home/user/KYW-test-restaurant/.shots-avocats-d02-jury2/` (une sous-trame par page : `home/`, `gabarits-item/`, `404/`).
Journaux : `.logs/avocats-d02-jury2-shoot.log`, `.logs/avocats-d02-jury2-audit.log`.

## Pages captées (shoot : `--crawl --nav`, 3 pages)

| Page | Dossier captures | Planche | Rapport |
|---|---|---|---|
| Accueil `/gabarits/avocats-d02/` | `.shots-avocats-d02-jury2/home/` | `.shots-avocats-d02-jury2/home/planche.png` | `.shots-avocats-d02-jury2/home/report.json` |
| Matières `/gabarits/avocats-d02/matieres/` | `.shots-avocats-d02-jury2/gabarits-item/` | `.shots-avocats-d02-jury2/gabarits-item/planche.png` | `.shots-avocats-d02-jury2/gabarits-item/report.json` |
| 404 `/__shoot-missing-page-…` | `.shots-avocats-d02-jury2/404/` | `.shots-avocats-d02-jury2/404/planche.png` | `.shots-avocats-d02-jury2/404/report.json` |

Note : `planche.py` a reçu `--colonnes 4 --largeur 480` comme fichiers (« ignoré 4 », « ignoré 480 »). Les planches sont produites en 1920 × 5280, 19 images chacune, sans ces réglages.

## Chiffres des rapports

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (23 contrastes à vérifier) | 0 (23 contrastes à vérifier) | 1 sérieuse : `color-contrast` ×2 (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (élément) | 100 ms (img) | 212 ms (img) | 52 ms (p) |
| LCP mobile (élément) | 1084 ms (img) | 1008 ms (img) | 236 ms (p) |
| Débordement horizontal | non | non | non |
| Éléments hors écran (offenders) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil », 128 × 20) |
| Mouvement réduit (`moving`) | non | non | non |
| Texte caché (réduit) | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 58 | 60 / 59 | 60 / 61 |
| Accueil idle motion | oui (idle en haut de page) | non | non |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège | non | non | non |
| Survol sans changement | 0 | 0 | 2 (`la page d'accueil`, `Réalisé par`) |
| Survol changement couleur seule | 5 | 4 | 0 |
| Chargement desktop / mobile (ms) | 157 / 2475 | 333 / 2513 | 37 / 418 |
| Stabilisation écran desktop / mobile (ms) | 2396 / 4732 | 2804 / 4715 | 2309 / 2529 |
| Hauteur page desktop / mobile (px) | 11951 / 10459 | 9977 / 7363 | 900 / 844 |

Hauteur de page et chargement : rapportés tels quels. Les FPS desktop sont mesurés en rendu logiciel headless.

## Audit (`scripts/audit`, `--crawl`)

Résultat : **0 FAIL, 9 WARN**. 21 pages explorées.

WARN :
1. `/matieres/circulation/` : phrase répétée 2× « Vous avez été impliqué dans un accident de la circulation ? »
2. `/matieres/responsabilite-medicale/` : phrase répétée 2× « Vous avez été victime d’une faute médicale ? »
3. `/matieres/bail-voisinage/` : phrase répétée 2× « Bail, voisinage et dégâts de gibier »
4. `/matieres/bail-voisinage/` : phrase répétée 2× « Qu’est-ce qu’un contrat de bail ? »
5. `/matieres/penal/` : phrase répétée 2× « Quelles sont les compétences de la Chambre du Conseil ? »
6. `/matieres/entreprises/` : phrase répétée 2× « Obligations professionnelles : créances et contrats »
7. `/avocats/pierard/` : phrase répétée 2× « Bail, voisinage et dégâts de gibier »
8. site : pas de `robots.txt`
9. site : pas de `sitemap`

Poids de la page la plus lourde (`/gabarits/avocats-d02/`) : ~274 Ko ; HTML 6, JS 5 (gz), CSS 5 (gz), polices 158, images 100.

## Limites du contrôle

- Le shoot a couvert 3 pages ; l'audit en a exploré 21. Les 18 autres pages n'ont pas de capture ni de rapport.
- Les captures n'ont pas été relues visuellement dans cette session ; seules les planches ont été produites.
- Aucune source modifiée.
