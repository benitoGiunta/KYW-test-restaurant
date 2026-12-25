# QA revue 2 : stubla / portfolio (avocat-v3)

Serveur local : port 4865 (arrêté après les captures). Build : `sites/stubla-portfolio` → `dist/stubla/portfolio/`, 19 pages, sans erreur.

## Captures et planches

| Page | Dossier de captures | Planche | Remarque |
|---|---|---|---|
| Accueil (`/stubla/portfolio/`) | `.shots-stubla-portfolio-revue2/home/` | `.shots-stubla-portfolio-revue2/home/planche.png` | 13 PNG desktop/transition, 6 mobile, 16 hover, 2 focus clavier |
| Patrimoine (`/patrimoine/`) | `.shots-stubla-portfolio-revue2/stubla-item/` | `.shots-stubla-portfolio-revue2/stubla-item/planche.png` | même jeu de captures |
| 404 du site (`/404.html`) | `.shots-stubla-portfolio-revue2/404-site/` | `.shots-stubla-portfolio-revue2/404-site/planche.png` | « Page introuvable », pied de page présent ; pas de report.json |

Contrôle v3 : les planches de l'accueil et de la 404 du site montrent des pages réelles, aucune page d'erreur du navigateur (ERR_CONNECTION_REFUSED ou page blanche) : pas de nouvelle passe de captures.
La 404 racine de `dist/` (restaurants) est ignorée, conformément à la consigne.

## Chiffres (report.json)

| Mesure | Accueil | Patrimoine |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Axe : violations | 0 (serious 0) | 0 (serious 0) |
| Axe : contrast à vérifier | 16 | voir report.json |
| CLS desktop / mobile | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 84 / 1056 | 88 / 2336 |
| Débordement horizontal | non | non |
| Petites cibles | 0 | 0 |
| Fond WebGL | non | non |
| Mouvement en réduction | aucun | aucun |
| Clavier : lien d'évitement en premier | non | non |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 56 |

Mobile : LCP élément `p.porte__intro` (accueil), `p.muted` (patrimoine). Mobile lancé en profil ralenti.

## Audit (audit.mjs)

18 pages explorées. Résultat : 0 FAIL, 9 WARN. Lignes :
- WARN  /stubla/portfolio/matieres/planification-patrimoniale/  meta description is 202 chars (aim 50-160)
- WARN  /stubla/portfolio/matieres/tva/  meta description is 179 chars (aim 50-160)
- WARN  /stubla/portfolio/matieres/controles-contentieux/  meta description is 220 chars (aim 50-160)
- WARN  /stubla/portfolio/matieres/fiscalite-internationale/  meta description is 202 chars (aim 50-160)
- WARN  /stubla/portfolio/matieres/regularisation-fiscale/  title is 88 chars (keep <= 70)
- WARN  /stubla/portfolio/matieres/regularisation-fiscale/  meta description is 234 chars (aim 50-160)
- WARN  /stubla/portfolio/matieres/restructuration/  meta description is 274 chars (aim 50-160)
- WARN  site                          no robots.txt
- WARN  site                          no sitemap

## Contrôle métier (controle-metier.sh)

- polices tierces : 0
- ALERTE préférentiel (annuaire de la personne ?) : lle en matière fiscale Matières préférentiellesDroit fi
- Mentions : protection des données présente
- pied KYW : surcharge ≥ 17 px (font-size:.75rem font-size:1.0625rem )

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- /stubla/portfolio/avocats/
- /stubla/portfolio/conferences/
- /stubla/portfolio/contact/
- /stubla/portfolio/entreprise/
- /stubla/portfolio/exposer-votre-situation/
- /stubla/portfolio/honoraires/
- /stubla/portfolio/index.html/
- /stubla/portfolio/matieres/civil-commercial/
- /stubla/portfolio/matieres/controles-contentieux/
- /stubla/portfolio/matieres/fiscalite-immobiliere/
- /stubla/portfolio/matieres/fiscalite-internationale/
- /stubla/portfolio/matieres/planification-patrimoniale/
- /stubla/portfolio/matieres/regularisation-fiscale/
- /stubla/portfolio/matieres/restructuration/
- /stubla/portfolio/matieres/transmission/
- /stubla/portfolio/matieres/tva/
- /stubla/portfolio/mentions/
