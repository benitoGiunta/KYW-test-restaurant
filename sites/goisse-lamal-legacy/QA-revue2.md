# QA revue 2 : goisse-lamal / legacy (avocat-v2)

Build : `pnpm build:site` équivalent (`scripts/build-site.mjs`), exit 0, 21 pages, sortie `dist/goisse-lamal/legacy/`.
Serveur de capture : `serve.mjs dist --port 5702`, arrêté après capture.
Faits uniquement, sans analyse de design.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| `/goisse-lamal/legacy/` (accueil, `index.html`) | `.shots-goisse-lamal-legacy-revue2/home/` | `.shots-goisse-lamal-legacy-revue2/home/planche.png` |
| `/qui-sommes-nous/` | `.shots-goisse-lamal-legacy-revue2/goisse-lamal-item/` | `.shots-goisse-lamal-legacy-revue2/goisse-lamal-item/planche.png` |
| `/goisse-lamal/legacy/404.html` (404 du site) | `.shots-goisse-lamal-legacy-revue2/404-site/` | `.shots-goisse-lamal-legacy-revue2/404-site/planche.png` |
| 404 racine (`/__shoot-missing-page-…`, non retenue) | `.shots-goisse-lamal-legacy-revue2/404/` | `.shots-goisse-lamal-legacy-revue2/404/planche.png` |

Note planche : `planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré ») ; les planches sont sorties à la largeur par défaut (1920 px, 19 images pour les pages du crawl, 14 pour la 404 du site).

## Chiffres (report.json)

| Mesure | Accueil | /qui-sommes-nous/ | 404 du site | 404 racine (ignorée) |
|---|---|---|---|---|
| Erreurs console | 0 | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| LCP bureau (ms, élément) | 88 (h1) | 56 (h1) | 40 (h1) | 28 (p) |
| LCP mobile (ms, ralenti x4) | 732 (h1) | 708 (h1) | 688 (h1) | 220 (p) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non | non | non | non |
| Cibles tactiles petites | 0 | 0 | n/d | 1 |
| Texte caché (réduit) / mouvement | 0 / non | 0 / non | n/d | 0 / non |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Piège clavier | non | non | non | non |
| Survols sans changement / survols couleur seule | 1 / 4 | 3 / 1 | n/d | 2 / 0 |
| FPS bureau / mobile | 61 / 60 | 60 / 60 | n/d | 61 / 61 |

Détail axe 404 racine (ignorée) : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).
Mesure mobile 404 racine : LCP 220 ms (p), CLS 0. Mesure mobile 404 du site : LCP 688 ms (h1), CLS 0.
FPS bureau en headless sur GPU logiciel : plancher, pas une mesure matérielle.

Parcours clavier (accueil) : premier arrêt « Aller au contenu », puis le logo, les entrées de menu, puis le numéro de téléphone. Le focus sort de la page en fin de parcours (« body: focus left the page »), sur la 404 racine.

## Audit (audit.mjs, `https://…/goisse-lamal/legacy/`)

- Résultat : 0 FAIL, 6 WARN.
- WARN /nos-specialites/ : phrase répétée 2 fois « Me Gaëtan Goisse, Me Eléonore Goisse ».
- WARN /nos-specialites/ : phrase répétée 2 fois « Me Gaëtan Goisse, Me Vincent Lamal ».
- WARN /specialites/avocat-planification-patrimoniale-et-successorale/ : titre de 71 caractères (cible ≤ 70).
- WARN /specialites/avocat-droit-civil/ : meta description de 44 caractères (cible 50 à 160).
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap (le build écrit pourtant `sitemap-index.xml` dans `dist/` ; à vérifier).

## Contrôle métier (controle-metier.sh goisse-lamal legacy, 20 pages)

- Liens 200 : https://avocats.be/aide-juridique ; https://avocats.be/deontologie
- Code de déontologie lié sur 1 page(s).
- Polices tierces : 0.
- 404 du site : `dist/goisse-lamal/legacy/404.html`.
- Aucune ligne ALERTE, « à juger » ni « montant sur » dans le journal (0 occurrence).

## Pages non capturées par le crawl (18 pages, à capturer par l'agent suivant)

- /avocat-politique-de-confidentialite/
- /avocat-politique-de-confidentialite/mentions-legales/
- /avocats/
- /contact/
- /equipe/avocat-maitre-eleonore-goisse/
- /equipe/avocat-maitre-gaetan-goisse/
- /equipe/avocat-maitre-ronan-goisse/
- /equipe/avocat-maitre-vincent-lamal/
- /honoraires/
- /nos-actualites/
- /nos-specialites/
- /specialites/avocat-bail-a-ferme-namur/
- /specialites/avocat-droit-civil/
- /specialites/avocat-droit-familial/
- /specialites/avocat-droit-penal/
- /specialites/avocat-droit-reel-immobilier/
- /specialites/avocat-droit-rural/
- /specialites/avocat-planification-patrimoniale-et-successorale/
