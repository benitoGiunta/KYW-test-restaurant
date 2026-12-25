# QA revue 1 : stubla / portfolio (avocat-v3)

Faits uniquement, mesurés le build courant (`dist/stubla/portfolio/`, 19 pages construites, 18 auditées).

## Captures et planches

| Gabarit | Dossier de captures | Planche | État |
|---|---|---|---|
| Accueil `/stubla/portfolio/` | `/home/user/KYW-test-restaurant/.shots-stubla-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-stubla-portfolio-revue1/home/planche.png` | OK (desktop, mobile, survol, clavier) |
| Patrimoine `/stubla/portfolio/patrimoine/` | `/home/user/KYW-test-restaurant/.shots-stubla-portfolio-revue1/stubla-item/` | `/home/user/KYW-test-restaurant/.shots-stubla-portfolio-revue1/stubla-item/planche.png` | OK (desktop, mobile, survol, clavier) |
| 404 du site `404.html` | `/home/user/KYW-test-restaurant/.shots-stubla-portfolio-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-stubla-portfolio-revue1/404-site/planche.png` | Capture partielle : 8 images (d-00 à d-07, k-01, k-02), pas de mobile, pas de survol, pas de transitions. Le script a levé une erreur de navigation (`navigating to .../404.html`) ; log : `.logs/stubla-portfolio-revue1-404.log`. La page affichée est bien « Page introuvable » (pas une page d'erreur du navigateur). |

Remarque outil : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches sont sorties en 1920 px de large (19 images pour l'accueil et le gabarit patrimoine, 8 pour le 404). Les vérifications visuelles ont été faites sur ces planches.

Mobile : 6 captures `m-*` par gabarit (accueil et patrimoine).

Pages du site non capturées (le crawl n'a capturé que 2 gabarits) : `/avocats/`, `/conferences/`, `/contact/`, `/entreprise/`, `/exposer-votre-situation/`, `/honoraires/`, `/matieres/civil-commercial/`, `/matieres/controles-contentieux/`, `/matieres/fiscalite-immobiliere/`, `/matieres/fiscalite-internationale/`, `/matieres/planification-patrimoniale/`, `/matieres/regularisation-fiscale/`, `/matieres/restructuration/`, `/matieres/transmission/`, `/matieres/tva/`, `/mentions/`. L'agent suivant doit les capturer.

## Chiffres (report.json)

Accueil (`home/report.json`) :
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation, 0 sérieuse, 16 contrastes « à revoir »
- LCP desktop 124 ms (`h2.porte__titre`), LCP mobile 1056 ms (`p.porte__intro`)
- CLS desktop 0, CLS mobile 0
- Débordement horizontal : non (desktop et mobile)
- Cibles tactiles trop petites : 0 (desktop et mobile)
- Chargement : 176 ms desktop, 2131 ms mobile
- Clavier : 16 éléments masqués avec texte ; ordre de focus relevé dans le rapport
- Survol : 7 cibles mesurées, réaction pixels

Patrimoine (`stubla-item/report.json`) :
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation, 0 sérieuse, 4 contrastes « à revoir »
- LCP desktop 48 ms (`h1.t-xl`), LCP mobile 2308 ms (`p.muted`)
- CLS desktop 0, CLS mobile 0
- Débordement horizontal : non (desktop et mobile)
- Cibles tactiles trop petites : 0 (desktop et mobile)
- Chargement : 77 ms desktop, 2291 ms mobile

## Audit (`.logs/stubla-portfolio-revue1-audit.log`)

- 18 pages crawlées ; page la plus lourde `/stubla/portfolio/` ~302 KB
- **0 FAIL**
- **8 WARN** (ex. meta description trop longue : 202 à 211 caractères sur `/matieres/planification-patrimoniale/`, `/matieres/controles-contentieux/`, `/matieres/fiscalite-internationale/`, alors que la cible est 50 à 160)

## Contrôle métier (`.logs/stubla-portfolio-revue1-metier.log`)

- `== stubla/portfolio : 18 pages`
- Liens externes : `https://avocats.be/aide-juridique` 200, `https://avocats.be/deontologie` 200
- Code de déontologie lié sur 19 page(s)
- Polices tierces : 0
- 404 du site : `dist/stubla/portfolio/404.html`
- Mentions : protection des données présente
- Pied KYW : surcharge ≥ 17 px (`font-size:.75rem font-size:1.0625rem`)
- ALERTE préférentiel (annuaire de la personne ?) : « lle en matière fiscale Matières préférentielles Droit fi… » (à juger)
- §9 (à juger) : « privé, à destination des comptables, experts-comptables et conseillers fiscaux » ; « s honoraires visés ci-avant, en cas de succès complet ou partiel dans un litige, l’ » ; « ss="t-m">AgrémentReconnu comme expert agréé en matière de création et tra » ; « ces d’état civil, traducteur juré, expert-conseil, avocat extérieur hors arrondi »

## Lignes FAIL de l'audit

Aucune.

## Pièges

- Le 404 du site n'a pas été capturé en entier (erreur de navigation dans le script `shoot.mjs`).
- `planche.py` ne lit pas `--colonnes` ni `--largeur` (traités comme fichiers).
