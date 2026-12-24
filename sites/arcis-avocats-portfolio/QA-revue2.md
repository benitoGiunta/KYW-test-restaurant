# QA revue 2 — arcis-avocats / portfolio (avocat-v2)

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, 8 pages, sortie `dist/arcis-avocats/portfolio/`.
Serveur de test : `dist/` sur `http://127.0.0.1:4935/` (arrêté après les captures).

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/arcis-avocats/portfolio/`) | `.shots-arcis-avocats-portfolio-revue2/home/` | `.shots-arcis-avocats-portfolio-revue2/home/planche.png` |
| Matières (`/arcis-avocats/portfolio/matieres/`) | `.shots-arcis-avocats-portfolio-revue2/arcis-avocats-item/` | `.shots-arcis-avocats-portfolio-revue2/arcis-avocats-item/planche.png` |
| 404 du site (`/arcis-avocats/portfolio/404.html`) | `.shots-arcis-avocats-portfolio-revue2/404-site/` | `.shots-arcis-avocats-portfolio-revue2/404-site/planche.png` |

La 404 racine (`.shots-arcis-avocats-portfolio-revue2/404/`) est celle de `dist/` (restaurants) et n'est pas comptée.

Pages du site non capturées par le crawl (à capturer par l'agent suivant) : `avocates/`, `contact/`, `mentions/`, `publications/`, `rendez-vous/`.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | — |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast` x2) |
| LCP desktop | 112 ms (`p`) | 44 ms (`p.chapeau`) | — |
| LCP mobile | 964 ms (`img`) | 864 ms (`p.chapeau`) | 228 ms |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | — |
| Débordement horizontal | non | non | non |
| FPS desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Cibles tactiles trop petites | 0 | 0 | 1 |
| Texte caché réduit | 0 | 0 | 0 |
| Mouvement réduit respecté | non | non | non |
| Focus clavier invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Survol sans changement | 1 | 3 | 2 |
| Information par couleur seule | 5 | 3 | 0 |
| Lien d'évitement en premier (champ `skipLinkFirst`) | false | false | — |

Note : le champ `skipLinkFirst` vaut `false`, alors que la séquence clavier de l'accueil commence par « Aller au contenu ». Écart à vérifier par le contrôle du champ, non tranché ici.

Audit (`audit.mjs`) : 7 pages crawlées, page la plus lourde `avocates/` (~374 KB ; 4 HTML, 5 JS gz, 6 CSS gz, 92 polices, 267 images). **0 FAIL, 5 WARN.**

Les 5 WARN :
- `/arcis-avocats/portfolio/avocates/` : phrase répétée 2 fois, « Elle accepte d’intervenir dans le cadre de l’aide juridique. »
- `/arcis-avocats/portfolio/publications/` : 6 tirets em/en dans le texte visible.
- `/arcis-avocats/portfolio/mentions/` : phrase répétée 3 fois, « Rue du Lombard 21, 5000 Namur ».
- site : pas de `robots.txt`.
- site : pas de `sitemap`.

## Contrôle métier

Sortie de `agents/avocat/v2/controle-metier.sh arcis-avocats portfolio` (7 pages) :
- Liens externes : `https://avocats.be/aide-juridique` 200 ; `https://avocats.be/deontologie` 200.
- Code de déontologie lié sur 8 page(s).
- Polices tierces : 0.
- 404 du site : `dist/arcis-avocats/portfolio/404.html`.

Lignes ALERTE : aucune.
Lignes « à juger » : aucune.
Lignes « montant sur » : aucune.
Ligne §9 à relire (extraits de références, sans verdict) :
- `§9 : 8">H. Preumont & C. Nassaut (dir.), Expertise. Vision transversale et pratique en …`
- `§9 : s octobre 2014. Titre de spécialiste en droit du travail (nomenclature 10.`
- `§9 : urMaster en droit à finalité spécialisée « justice civile et pénale », Uni…`

## Fichiers

- Journaux : `.logs/arcis-avocats-portfolio-revue2-{build,shoot,audit,404,planche,metier}.log`
- Journal serveur : `.logs/arcis-avocats-portfolio-serve.log`
