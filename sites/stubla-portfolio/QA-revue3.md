# QA revue 3 — stubla / portfolio (avocat-v3)

Build : `scripts/q.sh stubla-portfolio-revue3-build` exit 0, 19 pages dans `dist/stubla/portfolio/`.
Serveur : port 4865, journal « serving », arrêté après les captures.

## Captures et planches

| Page | Dossier | Planche |
|---|---|---|
| Accueil `/stubla/portfolio/` | `.shots-stubla-portfolio-revue3/home/` | `.shots-stubla-portfolio-revue3/home/planche.png` |
| `/patrimoine/` | `.shots-stubla-portfolio-revue3/stubla-item/` | `.shots-stubla-portfolio-revue3/stubla-item/planche.png` |
| 404 du site | `.shots-stubla-portfolio-revue3/404-site/` | `.shots-stubla-portfolio-revue3/404-site/planche.png` |

Le dossier `.shots-stubla-portfolio-revue3/404/` (racine restaurants) est ignoré. Les planches ont été lues : pas de page d'erreur navigateur.
Note : `planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré »), les planches sont sorties avec les valeurs par défaut.

## Chiffres (report.json)

| Mesure | Accueil | /patrimoine/ | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 0 |
| Contrastes « needs review » axe | 16 | 4 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | — / — |
| LCP bureau (ms) | 88 | 120 | 44 |
| LCP mobile (ms) | 996 | 2200 | 964 |
| Débordement horizontal | non | non | non |

Notes des rapports : FPS bureau mesuré sur GPU logiciel (plancher, non représentatif) ; mobile simulé 4x CPU, 4G lente.
Clavier : séquence de focus relevée (liens « Aller au contenu », adresse, téléphone, navigation). Survol : cibles interactives mesurées sur accueil et /patrimoine/.

## Audit (audit.mjs)

0 FAIL, 9 WARN :
- méta-description trop longue : planification-patrimoniale (202), tva (179), controles-contentieux (220), fiscalite-internationale (202), regularisation-fiscale (234), restructuration (274) caractères (cible 50-160)
- titre trop long : regularisation-fiscale (88 caractères, cible ≤ 70)
- site : pas de robots.txt ; pas de sitemap (le sitemap est pourtant généré dans `dist/`, à vérifier)

Poids : page la plus lourde `/stubla/portfolio/` ~302 Ko.

## Contrôle métier (controle-metier.sh stubla portfolio)

- ALERTE préférentiel (annuaire de la personne ?) : extrait « …lle en matière fiscale Matières préférentielles Droit fi… »
- À juger : §9 (mentions de type « privé, à destination des comptables… », honoraires en cas de succès, « Agrément », « expert-conseil, avocat extérieur »)
- Montant sur : aucune ligne
- Contrôles OK : liens 200 vers avocats.be (aide juridique, déontologie) ; code de déontologie lié sur 19 pages ; 0 police tierce ; 404 du site présent ; protection des données présente ; pied KYW surcharge ≥ 17 px (à juger)

## Pages non capturées par le crawl (à capturer par l'agent suivant)

/avocats/, /conferences/, /contact/, /entreprise/, /exposer-votre-situation/, /honoraires/, /mentions/, /matieres/civil-commercial/, /matieres/controles-contentieux/, /matieres/fiscalite-immobiliere/, /matieres/fiscalite-internationale/, /matieres/planification-patrimoniale/, /matieres/regularisation-fiscale/, /matieres/restructuration/, /matieres/transmission/, /matieres/tva/.
