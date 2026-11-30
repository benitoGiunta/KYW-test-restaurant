# QA build : oh-happy-food / legacy

Faits relevés par l'agent captures (étape build, phase test). Serveur local : `dist/` sur port 4503, URL `http://127.0.0.1:4503/oh-happy-food/legacy/`.

## Pages et captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `.shots-oh-happy-food-legacy-build/home/` | `.shots-oh-happy-food-legacy-build/home/planche.png` |
| `/about-us/` | `.shots-oh-happy-food-legacy-build/oh-happy-food-item/` | `.shots-oh-happy-food-legacy-build/oh-happy-food-item/planche.png` |
| Page 404 (sonde) | `.shots-oh-happy-food-legacy-build/404/` | `.shots-oh-happy-food-legacy-build/404/planche.png` |

Le shoot n'a capturé que 3 pages (accueil, `/about-us/`, 404). L'audit a crawlé 9 pages (voir plus bas).

## Chiffres par page

| Indicateur | Accueil | /about-us/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contraste à revoir (axe) | 74 | 41 | 0 |
| LCP desktop (ms) | 548 (img) | 528 (img) | 44 (p) |
| LCP mobile (ms) | 2428 (img) | 824 (p) | 232 (p) |
| CLS desktop / mobile | 0.001 / 0 | 0.001 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors zone desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop | 8 (ex. « Accueil » 56x21, « Ateliers culinaires » 138x21) | idem | 1 («la page d'accueil» 128x20) |
| Cibles tactiles trop petites mobile | 0 | 0 | 1 («la page d'accueil» 128x20) |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus sans indicateur visible | 3 (« Voir les ateliers », « Voir le teambuilding », « Voir les ateliers enfants ») | 0 | 0 |
| Clavier : focus bloqué | non | non | non ; focus sorti de la page après « Réalisé par » |
| Animation idle / fond WebGL | aucun / non | aucun / non | aucun / non |
| FPS scroll desktop / mobile | 61 / 60 | - | - |
| Chargement desktop / mobile (ms) | 819 / 2385 | - | - |

Remarques de mesure : aucun cas de « hover sans changement » hors accueil (2 cas `noHoverChange` sur l'accueil), 1 cas `colorOnly` sur l'accueil.

## Audit (audit.mjs)

- 0 FAIL, 21 WARN.
- WARN par page : `og:image` absent et `twitter:card` absent sur `/agenda/`, `/contactus/`, `/ateliers/`, `/teambuilding/`, `/ateliers-extrascolaires/`, `/stages-pour-enfants/`. `twitter:card` seul absent sur `/our-services/`.
- `/our-services/` : phrase répétée 2 fois, « Enfants de 6 à 12 ans ».
- Site : pas de `robots.txt`, pas de `sitemap`.
- Poids de la page la plus lourde (`/`) : ~801 Ko ; HTML 5, JS 1 (gz), CSS 6 (gz), polices 42, images 747.
- Pages crawlées par l'audit (9) : `/`, `/about-us/`, `/our-services/`, `/agenda/`, `/contactus/`, `/ateliers/`, `/teambuilding/`, `/ateliers-extrascolaires/`, `/stages-pour-enfants/`. `/about-us/` n'a aucun WARN.

Journal : `.logs/oh-happy-food-legacy-build-audit.log`, `.logs/oh-happy-food-legacy-build-shoot.log`.
