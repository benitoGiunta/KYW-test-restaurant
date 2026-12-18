# QA revue 2 : diabolo-events, variante legacy (faits seuls)

Serveur local : `dist/` servi sur http://127.0.0.1:4503/diabolo-events/legacy/ (arrêté après les mesures).
Build : `scripts/build-site.mjs sites/diabolo-events-legacy` : exit 0, 3 pages (404, entreprises, index), sitemap-index.xml créé.

## Captures et planches

| Page | URL capturée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /diabolo-events/legacy/ | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-revue2/home/planche.png` |
| Entreprises | /diabolo-events/legacy/entreprises/ | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-revue2/diabolo-events-item/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-revue2/diabolo-events-item/planche.png` |
| 404 | /__shoot-missing-page-… (page inexistante) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-revue2/404/planche.png` |

Planches : 19 images chacune, 1920 px de large (4 colonnes de 480 px, valeurs par défaut). Les options `--colonnes` et `--largeur` ne sont pas reconnues par `scripts/planche.py` : elles sont lues comme des noms de fichiers (« ignoré »).

## Mesures (report.json)

| Mesure | Accueil | Entreprises | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 serious, 0 à revoir) | 0 (0 serious, 0 à revoir) | 1 (color-contrast, serious) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms, élément) | 108 (img) | 72 (img) | 32 (p) |
| LCP mobile (ms, élément) | 1260 (img) | 1708 (img) | 220 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Petites cibles desktop | 1 (« 0499 47 94 95», 83x14) | 3 (« 0499 47 94 95 » 83x14 et 94x19 ; « info@lapiste-bistro.be » 155x19) | 1 (« la page d'accueil », 128x20) |
| Petites cibles mobile | 0 | 0 | 1 (« la page d'accueil », 128x20) |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS défilement mobile (pire trame) | 60 (17 ms) | 60 (17 ms) | 61 (17 ms) |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué | non | non | non (le focus quitte la page après « Réalisé par ») |
| Lien d'évitement en premier | non | non | non |
| Survol : changement de couleur seul | 5 cibles | 4 cibles | 0 |
| Survol : cible recouverte | 0 | 0 | 0 |
| Survol : aucun changement | 2 (« 0499 47 94 95 », « La Piste Mettet, accueil ») | 3 (« 0499 47 94 95 » ×2, « La Piste Mettet, accueil ») | 2 (« la page d'accueil », « Réalisé par ») |

Détail de la violation axe (404) : `color-contrast`, impact serious. Le sélecteur n'est pas extrait ici.

Accueil, parcours clavier (ordre des arrêts) : « Aller au contenu », « 0499 47 94 95 », « La Piste Mettet, accueil », « Règlement », « La carte », « Qualifs », « Entreprises », « INSCRIRE MON ÉQUIPE », « INSCRIRE MON ÉQUIPE », « VOIR LA CARTE », « AJOUTER LES QUALIFS », « INSCRIRE MON ÉQUIPE ».

Entreprises, parcours clavier : mêmes premiers arrêts jusqu'à « Entreprises », puis « INSCRIRE MON ÉQUIPE », « DEMANDER UN DEVIS », « 0499 47 94 95 », « info@lapiste-bistro.be », « INPUT » (champ de saisie).

## Audit (audit.mjs, http://127.0.0.1:4503/diabolo-events/legacy/)

- 2 pages explorées ; page la plus lourde ~375 KB ; html 8, JS 1 (gz), CSS 6 (gz), polices 44, images 317.
- Résultat : **0 FAIL, 2 WARN**.
- WARN : « no robots.txt » ; WARN : « no sitemap » (le build a pourtant créé `sitemap-index.xml` ; l'audit ne le reconnaît pas).

## Notes de méthode

- Le premier lancement du serveur a échoué (refus de la commande curl par le hook de sobriété) ; relancé ensuite, les captures sont celles d'un serveur qui répond (HTTP 200).
- FPS desktop : rendu headless logiciel, donnée indicative. Le FPS mobile et les LCP mobiles sont les chiffres retenus par le rapport.
