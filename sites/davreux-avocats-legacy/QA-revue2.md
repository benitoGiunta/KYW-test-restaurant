# QA revue 2 : davreux-avocats / legacy (avocat-v2, lot 11)

Build : `dist/davreux-avocats/legacy/` (12 pages HTML, sitemap généré), exit 0.
Serveur de test : `http://127.0.0.1:4522/davreux-avocats/legacy/` (arrêté après capture).
Journaux : `.logs/davreux-avocats-legacy-revue2-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/davreux-avocats/legacy/`) | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-legacy-revue2/home/planche.png` |
| Fiche avocat-Namur (`/avocats-namur/`) | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-legacy-revue2/davreux-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-legacy-revue2/davreux-avocats-item/planche.png` |
| 404 du site (`/davreux-avocats/legacy/404.html`) | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-legacy-revue2/404-site/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-legacy-revue2/404-site/planche.png` |

Dossier `404/` : capture de la 404 racine de `dist/` (restaurants), à ignorer pour ce site.
Note outil : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers ignorés (« ignoré 4 », « ignoré 480 »). Les planches ont été produites en largeur 1920 px (4 colonnes de 480 px), donc le résultat est correct, mais les options ne sont pas lues.

## Chiffres par page (report.json)

| Mesure | Accueil | Fiche avocat-Namur | 404 du site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 0 |
| CLS mobile / desktop | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP mobile (ms, élément) | 1228 (img) | 892 (img) | 852 (p) |
| LCP desktop (ms, élément) | 144 (img) | 76 (img) | 68 (h1) |
| FPS mobile / desktop | 60 / 60 | 61 / 60 | 61 / 61 |
| Débordement horizontal (mobile) | non | non | non |
| Cibles tactiles trop petites | 0 | 0 | 0 |
| Texte caché réduit / mouvement réduit | 0 / non | 0 / non | 0 / non |
| Lien d'évitement en premier | non | non | non |
| Focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Survol : changement de couleur seul (colorOnly) | 2 | 0 | 1 |
| Focus bloqué (clavier) | oui | non | non |
| Arrêts clavier | 12 | 12 | 12 |
| Survol sans changement | 1 | 2 | non extrait (la 404 du site n'est pas dans summary.json) |
| Mouvement au repos | non | non | non |

Pages du crawl en 404 racine (hors site) : 1 violation axe sérieuse (`color-contrast`, 2 nœuds), 1 cible tactile petite. Non concerné par ce site.

## Audit (`audit.mjs`)

- FAIL : 0.
- WARN : 26 (11 pages crawlées, poids le plus élevé : `/davreux-avocats/legacy/vision/`, ~213 Ko).
- Types de WARN relevés : site sans `sitemap` ni `robots.txt` (au niveau du dossier de test, `sitemap-index.xml` est bien généré) ; `canonical` absent sur `vision`, `matieres`, `informations-juridiques`, `contact` ; `twitter:card` absent sur `vision`, `matieres`, `informations-juridiques`, `contact` ; `matieres` : 3 tirets cadratins/demi-cadratins dans le texte visible ; `informations-juridiques` : « Rue du Lombard 67, 5000 Namur. » répétée 2 fois.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh davreux-avocats legacy`)

Lignes du contrôle, sans jugement :
- `== davreux-avocats/legacy : 11 pages`
- `lien 200 https://avocats.be/deontologie`
- `code de déontologie lié sur 1 page(s)`
- `polices tierces : 0`
- `404 du site : dist/davreux-avocats/legacy/404.html`
- `§9 : Droit du bail de tous types` suivi de `Expertise immobilière <p` (ligne du journal tronquée à cet endroit par le script)

Aucune ligne « ALERTE », « à juger » ou « montant sur ».

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/davreux-avocats/legacy/avocat/francois-davreux/`
- `/davreux-avocats/legacy/avocat/frederic-loute/`
- `/davreux-avocats/legacy/avocat/jean-francois-davreux/`
- `/davreux-avocats/legacy/avocat/lionel-albert-baum/`
- `/davreux-avocats/legacy/avocat/sylvianne-leprince/`
- `/davreux-avocats/legacy/contact/`
- `/davreux-avocats/legacy/informations-juridiques/`
- `/davreux-avocats/legacy/matieres/`
- `/davreux-avocats/legacy/vision/`
