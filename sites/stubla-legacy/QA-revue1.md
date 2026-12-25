# QA revue 1 — stubla / legacy (avocat-v3)

Build : `dist/stubla/legacy/` (11 pages, exit 0). Serveur local port 4867, arrêté après capture.
Journaux : `.logs/stubla-legacy-revue1-*.log`.

## Captures

| Page | Dossier | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-stubla-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-stubla-legacy-revue1/home/planche.png` |
| Expertise (fiche) | `/home/user/KYW-test-restaurant/.shots-stubla-legacy-revue1/stubla-item/` | `/home/user/KYW-test-restaurant/.shots-stubla-legacy-revue1/stubla-item/planche.png` |
| 404 du site | `/home/user/KYW-test-restaurant/.shots-stubla-legacy-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-stubla-legacy-revue1/404-site/planche.png` (sans planche mobile : aucune capture m-*) |

Le dossier `404/` racine (restaurants) est ignoré, conformément à la consigne.
Pages du site non capturées par le crawl (à capturer par l'agent suivant) : `contact`, `equipe`, `cookies`, `mentions-legales`, `vie-privee`. Le crawl de l'audit a parcouru 10 pages ; seules 3 ont un dossier de captures.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Axe (sérieux) | CLS mobile | LCP mobile | LCP desktop | Débordement | Cibles petites | Focus invisible | Hover sans effet |
|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | — | 0 | 0 | 976 ms | — | non | 0 | 0 | 0 |
| Fiche expertise | 0 | — | 0 | 0 | 804 ms | — | non | 0 | 0 | 1 |
| 404 (crawl, racine) | 0 | — | 1 (color-contrast ×2) | 0 | 244 ms | — | non | 1 | 0 | 2 |

Autres mesures accueil : FPS desktop 60, FPS mobile 61, hero stabilisé après 3 279 ms. Fiche : FPS desktop 61, FPS mobile 60. Éléments « couleur seule » : accueil 4, fiche 1.
Clavier : pas de focus visible manquant (0) sur les trois pages.

Note : le rapport de la 404 du site (`404-site/report.json`) ne contient pas les clés attendues (structure différente) ; ses chiffres ne sont pas repris ici, seule la capture est disponible.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 21

## Contrôle métier

- ALERTE titre en question : « 2. Quelles sont les données personnelles qui sont traitées par le cabinet et d’où proviennent-elles ? »
- ALERTE titre en question : « 7. Quels sont les droits des clients et comment nous contacter ? »
- ALERTE titre en question : « 8. Quel est le droit applicable et la juridiction compétente ? »
- ALERTE préférentiel (annuaire de la personne ?) : « professionnelle en matière fiscale Matières préférentielles Droit f… »
- 404 du site : `dist/stubla/legacy/404.html`
- Pied KYW : surcharge ≥ 17 px (`font-size:.75rem font-size:1.0625rem`) — à juger.
- À juger : passages §9 (transferts de données, honoraires, intervenants) listés par le script, sans écart chiffré.
- Liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie` ; code de déontologie lié sur 1 page.
- Polices tierces : 0. Mentions : protection des données présente.
