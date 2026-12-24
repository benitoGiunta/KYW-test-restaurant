# QA revue 2 — themis-ambre portfolio (avocat-v1)

Base testée : `dist/themis-ambre/portfolio/` servi en local sur http://127.0.0.1:4501/themis-ambre/portfolio/ (build `scripts/build-site.mjs sites/themis-ambre-portfolio`, 16 pages, exit 0).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-themis-ambre-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-portfolio-revue2/home/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-themis-ambre-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-portfolio-revue2/404/planche.png` |
| Matières (`/matieres/`, nommée `themis-ambre-item` par le shoot) | `/home/user/KYW-test-restaurant/.shots-themis-ambre-portfolio-revue2/themis-ambre-item/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-portfolio-revue2/themis-ambre-item/planche.png` |

Les planches font 1920 × 5280 px, 19 images chacune (`planche.py` n'accepte pas `--colonnes` ni `--largeur` : ces options ont été lues comme des fichiers et ignorées).

## Chiffres par page

| Mesure | Accueil | 404 | Matières |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 1 (color-contrast, serious, 2 nœuds) | 0 |
| Axe : contraste à vérifier | 109 | 0 | 54 |
| LCP desktop / mobile (ms) | 116 / 932 | 32 / 208 | 56 / 932 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0,001 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments hors cadre (overflow) | 0 | 0 | 0 |
| Cibles tactiles petites (desktop / mobile) | 0 / 0 | 1 / 1 | 0 / 0 |
| Éléments WebGL masqués | 0 | 0 | 0 |
| FPS défilement desktop / mobile | 60 / 60 | 61 / 60 | 60 / 60 |
| Hauteur de page desktop (px) | 3479 | 900 | 1692 |
| Focus clavier : arrêts | 12 | 3 | 12 |
| Focus clavier : focus invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Blocage du clavier | non | non | non |
| Survol sans changement | 0 | 2 | 1 |
| Survol changement de couleur seul | 1 | 0 | 0 |
| Texte caché | 0 | 0 | 0 |
| Mouvement réduit actif | non | non | non |

Détail des points notables :
- 404 : violation `color-contrast` (serious) sur `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8` à 4,36:1 (seuil 4,5:1).
- 404 : survol sans changement sur « la page d'accueil » et « Réalisé par ».
- 404 : 1 cible tactile petite (desktop et mobile).
- Accueil : survol changement de couleur seul sur « Droit des sociétés et des entreprises » (h-06).
- Matières : survol sans changement sur le lien « Matières » (h-04).
- Accueil : pas de lien d'évitement en premier dans l'ordre de tabulation (`skipLinkFirst: false`), contrairement à ce que l'ordre des arrêts laisse supposer (premier arrêt « Aller au contenu »). À vérifier.

## Audit (`audit.mjs`, 15 pages explorées)

- Résultat : **0 FAIL, 3 WARN**.
- WARN `/themis-ambre/portfolio/` : phrase répétée 4 fois, « § 1 § 2 § 3 § 4 § 5 ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap` (le build a produit `sitemap-index.xml` dans `dist/`, non détecté par l'audit).
- Page la plus lourde : `/themis-ambre/portfolio/`, environ 298 Ko (HTML 4, JS 8 gz, CSS 6 gz, polices 142, images 137).

## Lignes FAIL

Aucune.

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/themis-ambre-portfolio-revue2-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/themis-ambre-portfolio-revue2-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/themis-ambre-portfolio-revue2-audit.log`

## Incidents de l'exécution

- Premier lancement du serveur : arrêt immédiat (port 4501 déjà occupé). Relancé en détaché, réponse HTTP 200, puis captures et audit réussis. Les captures de la première tentative (échec de connexion) ont été supprimées avant la relance.
- Le hook de sobriété a refusé un `curl` direct ; la requête a été relancée via `scripts/q.sh`.
- Le serveur 4501 de cette session est arrêté. Les processus restants (ports 4502 et 4517) appartiennent à d'autres runs et n'ont pas été touchés.
- Aucun fichier source modifié, aucun commit.
