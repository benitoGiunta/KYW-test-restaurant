# QA build : wallaw / portfolio (avocat-v2, passe build)

Build : `scripts/build-site.mjs sites/wallaw-portfolio` exit 0, 8 pages, `dist/wallaw/portfolio/`.
Serveur de contrôle : port 5795, arrêté après les captures.

## Pages capturées

| Page | Dossier captures | Planche | Images |
|---|---|---|---|
| Accueil `/wallaw/portfolio/` | `.shots-wallaw-portfolio-build/home/` | `.shots-wallaw-portfolio-build/home/planche.png` | 19 |
| Matières `/wallaw/portfolio/matieres/` (crawl --nav) | `.shots-wallaw-portfolio-build/wallaw-item/` | `.shots-wallaw-portfolio-build/wallaw-item/planche.png` | 19 |
| 404 du site `/wallaw/portfolio/404.html` | `.shots-wallaw-portfolio-build/404-site/` | `.shots-wallaw-portfolio-build/404-site/planche.png` | 14 |

Note : la 404 de la racine `.shots-wallaw-portfolio-build/404/` (restaurants) est ignorée, elle n'appartient pas au site.
Note outil : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré ») ; la planche a été produite quand même, en 1920 px de large.

## Chiffres (report.json)

| Page | Console (erreurs) | Requêtes en échec | Axe violations | Contraste à revoir | LCP desktop / mobile (ms) | CLS desktop / mobile | Débordement X desktop / mobile | Éléments hors écran (offenders) | Petites cibles | Focus clavier sans trace / invisible / bloqué | Skip link en premier |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 5 | 96 / 928 | 0 / 0 | non / non | 0 / 0 | 0 / 0 | 0 / 0 / non | non |
| Matières | 0 | 0 | 0 | 5 | 76 / 1044 | 0 / 0 | non / non | 0 / 0 | 0 / 0 | 0 / 0 / non | non |
| 404 site | 0 | 0 | 0 | 5 | 84 / 1024 | 0 / 0 | non / non | 0 / 0 | 0 / 0 | 0 / 0 / non | non |

Autres champs : scroll mobile 60 fps (pire trame 17 ms) sur les trois pages ; `glHidden` 0 ; `hover` : accueil avec cibles interactives détectées (`h-01`), 404 avec « Retour à l’accueil » couvert et curseur suiveur détecté.
Notes du rapport : FPS desktop mesuré en rendu logiciel (plancher, pas une mesure matérielle) ; LCP mobile en 4x CPU et 4G lente.

## Audit (audit.mjs)

Crawl : 7 pages, `/wallaw/portfolio/`, poids le plus lourd `/wallaw/portfolio/avocats/` (~198 KB). Fonts 95, images 88.
Résultat : **0 FAIL, 5 WARN**.

- WARN `/wallaw/portfolio/avocats/` phrase répétée 4x : « Droit de la famille et des personnes »
- WARN `/wallaw/portfolio/avocats/` phrase répétée 2x : « Surendettement et règlement collectif de dettes »
- WARN `/wallaw/portfolio/avocats/` phrase répétée 2x : « Avocate au barreau de Namur-Dinant, inscription en octobre 2022. »
- WARN `site` : pas de robots.txt
- WARN `site` : pas de sitemap

## Contrôle métier (controle-metier.sh wallaw portfolio, 7 pages)

Aucune ligne ALERTE. Lignes à juger et « montant sur » :

- lien 200 `https://avocats.be/aide-juridique`
- lien 200 `https://avocats.be/deontologie`
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : `dist/wallaw/portfolio/404.html`
- §9 (à juger) : « son indépendance et son intégrité garantissent l’efficacité de son interventio… »
- §9 (à juger) : « ation Diplôme d’études spécialisées en droit international et européen »
- §9 (à juger) : « pte sa pratique.Sa mission est garantie par l’Ordre professionnel auquel il… »

## Pages non capturées par le crawl (à capturer par l'agent suivant)

Le crawl a fait trois captures (accueil, matières, 404 du site). Pages du site restantes :

- `/wallaw/portfolio/avocats/`
- `/wallaw/portfolio/cabinet/`
- `/wallaw/portfolio/contact/`
- `/wallaw/portfolio/honoraires/`
- `/wallaw/portfolio/mentions/`

Les captures ne couvrent donc pas ces cinq pages. `avocats/` est la page la plus lourde et porte les trois WARN de répétition.
