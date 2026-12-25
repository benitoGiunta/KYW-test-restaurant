# QA revue1 : helius-avocats, portfolio (avocat-v3)

Build : `dist/helius-avocats/portfolio/` (14 pages, OK). Serveur : port 5100, arrêté après les captures.

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `.shots-helius-avocats-portfolio-revue1/home/` | `.shots-helius-avocats-portfolio-revue1/home/planche.png` |
| Matières `/matieres/` | `.shots-helius-avocats-portfolio-revue1/helius-avocats-item/` | `.shots-helius-avocats-portfolio-revue1/helius-avocats-item/planche.png` |
| 404 du site `/404.html` | `.shots-helius-avocats-portfolio-revue1/404-site/` | `.shots-helius-avocats-portfolio-revue1/404-site/planche.png` |

La 404 racine (`.shots-helius-avocats-portfolio-revue1/404/`, URL de test inexistante) est celle de `dist/` (restaurants), elle est ignorée.

Vérification des planches : aucune page d'erreur navigateur, serveur vivant pendant tous les shoots. Les planches accueil et matières montrent les pages attendues.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, contrastNeedsReview 69) | 0 (serious 0, contrastNeedsReview 8) | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | n.d. (non relevé) |
| LCP desktop / mobile | 120 ms (p.reponse) / 896 ms | 72 ms (p.reponse) / 772 ms | n.d. |
| Débordement horizontal desktop / mobile | non / non | non / non | n.d. |
| Éléments cachés (offenders desktop) | 0 | 0 | n.d. |
| Clavier : focus invisible / bloqué / sans focus visible | 0 / non / 0 | 0 / non / 0 | n.d. |
| Clavier : lien d'évitement en premier | non (`skipLinkFirst` false) | non | n.d. |

Remarque clavier : `skipLinkFirst` vaut false sur les deux pages, bien que la première tabulation atteigne « Aller au contenu ». Fait à vérifier, non tranché ici.

## Audit (audit.mjs)

- 13 pages crawlées, page la plus lourde `/helius-avocats/portfolio/` (~195 KB, 144 images, 36 polices).
- **0 FAIL, 3 WARN** :
  - `/helius-avocats/portfolio/` : phrase répétée 2 fois, « Me Gilles Vandermeeren , droit de l'urbanisme et de l'environnement ».
  - site : pas de `robots.txt`.
  - site : pas de `sitemap`.

## Contrôle métier (controle-metier.sh, 13 pages)

- ALERTE préférentiel (annuaire de la personne ?) : texte « …rvient lors de colloques et publie. Matières préférentielles Droit des biens… » (extrait de la section §9 de la page concernée).
- à juger : aucune ligne « à juger » ni « montant sur ».
- Contrôles OK : liens avocats.be 200 (`aide-juridique`, `deontologie`) ; code de déontologie lié sur 14 pages ; polices tierces : 0 ; 404 du site présente ; mentions : protection des données présente.
- Pied KYW : surcharge de taille ≥ 17 px (`font-size:.75rem font-size:1.0625rem`).

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/avocats/`
- `/contact/`
- `/honoraires/`
- `/matieres/droit-administratif/`
- `/matieres/droit-communal/`
- `/matieres/droit-immobilier/`
- `/matieres/environnement/`
- `/matieres/marches-publics/`
- `/matieres/urbanisme/`
- `/mentions/`
- `/rendez-vous/`

## Lignes FAIL

Aucune (0 FAIL).
