# QA revue2 : wallaw-legacy (avocat-v2)

Build : `dist/wallaw/legacy/`, serveur local port 5797 (arrêté après la capture).
Captures : `.shots-wallaw-legacy-revue2/` (repo, non commité).
Journaux : `.logs/wallaw-legacy-revue2-*.log`.

## Pages capturées (crawl + navigation)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/wallaw/legacy/` | `.shots-wallaw-legacy-revue2/home/` | `.shots-wallaw-legacy-revue2/home/planche.png` |
| Équipe `/equipe/` | `.shots-wallaw-legacy-revue2/wallaw-item/` | `.shots-wallaw-legacy-revue2/wallaw-item/planche.png` |
| 404 du site `/404.html` | `.shots-wallaw-legacy-revue2/404-site/` | `.shots-wallaw-legacy-revue2/404-site/planche.png` |

Le dossier `.shots-wallaw-legacy-revue2/404/` est la 404 de la racine `dist/` (restaurants) : ignorée.
Note outil : `scripts/planche.py` traite `--colonnes 4` et `--largeur 480` comme des images (lignes « ignoré »), mais la planche est bien produite en 4 colonnes, 480 px.

## Chiffres (report.json)

| Mesure | Accueil (desktop / mobile) | Équipe (desktop / mobile) | 404 site (desktop / mobile) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 (0) | 0 (0) | 0 (0) |
| Contraste à vérifier | 0 | 0 | 0 |
| CLS | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP (ms) | 48 / 1128 | 52 / 1192 | 44 / 856 |
| LCP élément | img / img | img / img | p.pied__mot / p.pied__mot |
| Débordement horizontal | non / non | non / non | non / non |
| Cibles tactiles petites | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments hors cadre (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 12 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d’évitement premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Survol : changement de couleur seul | 3 (« Prendre rendez-vous », « Voir les matières », « Accueil ») | 1 (« Accueil ») | 1 (« Retour à l’accueil ») |
| Survol : aucun changement | 1 (« Wallaw, cabinet d’avocats », logo) | 1 (logo) | 0 |
| Mouvement réduit : texte caché / animations actives | 0 / non | 0 / non | 0 / non |
| FPS défilement (desktop) | 60 (pire trame 17 ms) | voir report.json | voir report.json |
| H1 | « Cabinet d’avocats au cœur de Namur » | « L’équipe » | « Page introuvable » |

Mesures desktop : FPS logiciel headless, à traiter comme indicatif. Mobile : throttle 4x CPU, slow 4G.

## Audit (audit.mjs)

- Crawl : 8 pages, poids le plus lourd `/wallaw/legacy/` ~266 Ko (html 5, JS 1 gz, CSS 4 gz, polices 66, images 190).
- Résultat : **0 FAIL, 4 WARN**.
  - WARN `/wallaw/legacy/equipe/` : phrase répétée 2 fois « Inscrite au barreau de Namur depuis le 1er octobre 2022. »
  - WARN `/wallaw/legacy/mentions-legales/` : phrase répétée 2 fois « WALLAW est une marque déposée et protégée. »
  - WARN site : pas de `robots.txt`.
  - WARN site : pas de `sitemap`. (Le build produit pourtant `sitemap-index.xml` dans `dist/` : à vérifier côté audit.)

## Contrôle métier (agents/avocat/v2/controle-metier.sh wallaw legacy)

Sortie complète (10 lignes, aucune ligne ALERTE, « à juger » ou « montant sur ») :

- `== wallaw/legacy : 8 pages`
- lien 200 `https://avocats.be/`, `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : `dist/wallaw/legacy/404.html`
- §9 : `class="liste"> Diplôme d’études spécialisées en droit international et européen`
- §9 : `e.La mission de l’avocat est garantie par l’Ordre professionnel auquel il `
- §9 : `�: son indépendance et son intégrité garantissent l’efficacité de son interventio` (caractères tronqués dans la sortie du script, à vérifier dans le journal)

## Pages non capturées par le crawl (à capturer par l’agent suivant)

Pages présentes dans `dist/wallaw/legacy/` mais sans captures dans cette passe :

- `/charte/`
- `/contact/`
- `/honoraires/`
- `/liens/`
- `/mentions-legales/`
- `/plan/`

## Contrôle présence (faits)

- `noindex` présent sur l’accueil : oui (1).
- Mention « Maquette KYW » présente sur l’accueil : oui (1).
