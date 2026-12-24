# QA revue 2 : arcis-avocats / legacy (avocat-v2)

Build : `dist/arcis-avocats/legacy/` (6 pages, 0 erreur de build).
Serveur de test : port 4937, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/arcis-avocats/legacy/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-legacy-revue2/home/planche.png` |
| Fiche avocate `/avocats/helene-preumont/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-legacy-revue2/arcis-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-legacy-revue2/arcis-avocats-item/planche.png` |
| 404 du site `/404.html` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-legacy-revue2/404-site/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-legacy-revue2/404-site/planche.png` |

Le dossier `.shots-arcis-avocats-legacy-revue2/404/` est la 404 racine de `dist/` (restaurants), ignorée.

## Chiffres des report.json

| Mesure | Accueil | Fiche Helene Preumont | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, contrast needs-review 17) | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile | 52 ms / 884 ms (img.photo) | 64 ms / 1048 ms (img.photo) | 40 ms / 764 ms (h1) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier arrêt (`skipLinkFirst`) | false | false | false |
| Survol : colorOnly / noHoverChange / covered | 2 / 2 / 0 | 2 / 1 / 0 | 1 / 0 / 0 |
| Reduced motion : texte caché / mouvement | 0 / non | 0 / non | 0 / non |

Note : `skipLinkFirst` vaut false alors que le premier arrêt clavier est « Aller au contenu » sur les trois pages. Le champ mesure peut-être autre chose : à vérifier par l'agent suivant.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 3
- Page la plus lourde : `/arcis-avocats/legacy/`, ~326 KB (html 5, JS 1 gz, CSS 4 gz, polices 87, images 229).

## Contrôle métier

Commande : `agents/avocat/v2/controle-metier.sh arcis-avocats legacy`. Aucune ligne ALERTE, « à juger » ou « montant sur ».

Lignes du contrôle (pour information, sans marqueur d'alerte) :
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- lien 200 https://avocats.be/trouver-une-avocate
- code de déontologie lié sur 6 page(s)
- polices tierces : 0
- 404 du site : dist/arcis-avocats/legacy/404.html
- trois lignes « §9 » qui citent des extraits de parcours (fonction, publication, master) sans marqueur d'alerte

## Pages non capturées par le crawl

À capturer par l'agent suivant :
- `/avocats/coralie-devies/`
- `/mentions-legales/`
- `/politique-de-confidentialite/`
