# QA revue 2 : derenne-associes / legacy (avocat-v3)

Build : `sites/derenne-associes-legacy` → `dist/derenne-associes/legacy/` (16 pages, OK).
Serveur : port 5872 (arrêté après captures). Journaux : `.logs/derenne-associes-legacy-revue2-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `.shots-derenne-associes-legacy-revue2/home/` | `.shots-derenne-associes-legacy-revue2/home/planche.png` |
| `/domaines-dactivite/` | `.shots-derenne-associes-legacy-revue2/derenne-associes-item/` | `.shots-derenne-associes-legacy-revue2/derenne-associes-item/planche.png` |
| 404 du site (`404.html`) | `.shots-derenne-associes-legacy-revue2/404-site/` | `.shots-derenne-associes-legacy-revue2/404-site/planche.png` |

La 404 racine (`__shoot-missing-page`, restaurants) est ignorée, comme demandé. Sa ligne figure dans `summary.json` (axe 1, petite cible 1, hover 2) : elle ne concerne pas ce site.

## Chiffres (report.json)

| Mesure | Accueil | Domaines d'activité | 404 du site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 0 |
| CLS mobile / desktop | 0 / 0 | 0 / 0 | non relevé dans summary (report : 0 / 0) |
| LCP mobile (élément) | 668 ms (h1) | 612 ms (p) | 652 ms (p.lead) |
| LCP desktop (élément) | 80 ms (h1) | 48 ms (h1) | 72 ms (h1) |
| FPS desktop / mobile | 60 / 61 | 61 / 60 | 60 / 60 |
| Débordement horizontal | non | non | non |
| Petites cibles tactiles | 0 | 0 | non relevé |
| Focus invisible / absent | 0 / 0 | 0 / 0 | non relevé |
| Hover sans changement | 0 | 0 | 0 (1 cible à changement de couleur seul : « Retour à l'accueil ») |
| Drapeau `movingReduced` (summary) | false | false | non relevé |
| Stabilisation du héros | 2272 ms | 2229 ms | 2159 ms |

Clavier (accueil) : premier arrêt « Aller au contenu » (lien d'évitement présent), puis navigation, téléphone et « Prendre rendez-vous ». Le drapeau `skipLinkFirst` vaut `false` dans summary, sans précision dans le rapport.

## Audit (audit.mjs)

- 0 FAIL, 19 WARN (15 pages crawlées, page la plus lourde : `/equipe/` à ~238 KB, 206 images, 24 polices).

## Contrôle métier (controle-metier.sh, 15 pages)

- ALERTE préférentiel (annuaire de la personne ?) : Collaborateur, Barreau de Namur-Dinant. Matières préférentielles : Circulation routière ; Responsabilité civile ; Assurances (deux lignes).
- montant sur `informations/honoraires/index.html` : taux horaire 140 € HTVA par défaut (fourchette 120 à 160 €) ; 150 à 250 € HTVA pour expertise ; déplacements à 60 € HTVA par heure ; dactylographie forfait 10 € par page. Montants à vérifier par un humain.
- Liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`. Code de déontologie lié sur 1 page. Polices tierces : 0. Mentions : protection des données présente.
- Pied KYW : surcharge ≥ 17 px (`font-size:.75rem` puis `font-size:1.0625rem`), à juger.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/`, `/domaines-dactivite/` et la 404 du site sont capturées. Restent :
- `/blog/`, `/contact/`, `/equipe/`
- `/domaines-dactivite/assurances/`, `/domaines-dactivite/circulation-routiere/`, `/domaines-dactivite/contrats-obligations/`, `/domaines-dactivite/reparation-du-dommage/`, `/domaines-dactivite/responsabilite/`
- `/informations/honoraires/`, `/informations/mission-de-lavocat/`, `/informations/publications/`, `/informations/votre-assurance-defense-en-justice/`
- `/mentions-legales/`

## Pièges

- `scripts/planche.py` lit `--colonnes` et `--largeur` comme des images : il affiche « ignoré 4 » et « ignoré 480 ». Les planches sont bien produites (1920 px = 4 × 480).
- Le crawl a produit des captures sur 3 pages seulement (accueil, domaines d'activité, 404 racine), malgré 15 pages crawlées.
