# QA final — gabarits/avocats-d13

Build : `scripts/build-site.mjs gabarits/avocats-d13` exit 0, 17 pages construites, sitemap créé (`gabarits/avocats-d13/dist`). build_ok : true.
Serveur local : `serve.mjs dist --port 4524`, arrêté après la passe.
Crawl : 16 pages découvertes ; 3 pages capturées (home, gabarits-item, 404).
Audit : 0 FAIL, 8 WARN. Journal : `.logs/avocats-d13-final-audit.log`.

## Captures et planches

| Page | Dossier captures | Planche |
|---|---|---|
| home (`/gabarits/avocats-d13/`) | `/home/user/KYW-test-restaurant/.shots-avocats-d13-final/home/` | `/home/user/KYW-test-restaurant/.shots-avocats-d13-final/home/planche.png` |
| gabarits-item (`/gabarits/avocats-d13/avocats/`) | `/home/user/KYW-test-restaurant/.shots-avocats-d13-final/gabarits-item/` | `/home/user/KYW-test-restaurant/.shots-avocats-d13-final/gabarits-item/planche.png` |
| 404 (URL de sonde inexistante) | `/home/user/KYW-test-restaurant/.shots-avocats-d13-final/404/` | `/home/user/KYW-test-restaurant/.shots-avocats-d13-final/404/planche.png` |

Planches : 19 images chacune, 1920 × 5280 px. Les options `--colonnes 4 --largeur 480` ne sont pas reconnues par `scripts/planche.py` : elles sont lues comme des fichiers (« ignoré ») et la planche est produite sans elles.

## Chiffres par page (report.json)

| Mesure | home | gabarits-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (color-contrast, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contrastes à vérifier (axe) | 18 | 6 | 0 |
| LCP desktop | 108 ms (`p.affiche__marque`) | 144 ms (`p.affiche__marque`) | 48 ms (`p`) |
| LCP mobile (throttled) | 1068 ms | 1116 ms | 244 ms |
| CLS desktop | 0,007 | 0 | 0 |
| CLS mobile | 0,002 | 0,002 | 0 |
| FPS scroll desktop / mobile | 56 / 59 | 60 / 60 | 60 / 60 |
| Débordement horizontal | non | non | non |
| Cibles tactiles < 24 px | 0 | 8 (tags de catégorie 21 px de haut : Construction, Assurances, Médical, Circulation, Bail et voisinage, Créances, …) | 1 (summary.json) |
| Texte caché (réduit) | 0 | 0 | 0 |
| Mouvement en réduit | non | non | non |
| Focus clavier invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Piège clavier | non | non | non |
| Survol sans changement | 1 (`a « HEGER »`) | 2 (`a « Construction »`, `a « HEGER »`) | 0 (summary.json) |
| Survol couleur seule | 2 (`a « 01 Créances »`, `a « Grégory de Fauconval associé »`) | 0 | 0 |
| Survol masqué (`covered`) | 1 (`a « Lire la matière »`) | 0 | 0 |
| Animation au repos | non | non | non |

Ordre de tabulation, home : « Aller au contenu », HEGER, Matières, Avocats, Honoraires, Mémos, Contact, puis les liens « Rendez-vous pour cette matière » et « Lire la matière ».

## Lignes FAIL de l'audit

Aucune (0 FAIL).

## Avertissements de l'audit (8 WARN)

1. `/gabarits/avocats-d13/` : phrase répétée 9 fois, « Rendez-vous pour cette matière Lire la matière ».
2. `/gabarits/avocats-d13/` : phrase répétée 2 fois, « Me Grégory de Fauconval · Me Marie-Luce Bayet · Me Emmanuelle van Hell ».
3. `/gabarits/avocats-d13/` : même phrase répétée 2 fois (second passage du même WARN).
4. `/gabarits/avocats-d13/avocats/` : phrase répétée 2 fois, « Titulaire d’un master en droit de l’UCL Prestation de serment au Barre ».
5. `/gabarits/avocats-d13/matieres/entreprises/` : titre de 85 caractères (maximum conseillé 70).
6. `/gabarits/avocats-d13/matieres/circulation/` : phrase répétée 2 fois, « La rubrique sur le site du cabinet ».
7. site : pas de `robots.txt`.
8. site : pas de sitemap détecté par l'audit (le sitemap est pourtant créé à la construction).

## Remarques

- La page 404 est la réponse à une URL inexistante (`/__shoot-missing-page-…`), non une page du gabarit.
- Aucune source modifiée.
