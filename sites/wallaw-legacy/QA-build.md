# QA build : wallaw / legacy (avocat-v2, passe build)

Serveur : `serve.mjs dist` port 5797 (arrêté). Build : `scripts/build-site.mjs sites/wallaw-legacy` exit 0, 9 pages.
Captures : `.shots-wallaw-legacy-build/`. Planches : `planche.png` dans chaque dossier.

## Pages capturées

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/wallaw/legacy/` | `.shots-wallaw-legacy-build/home/` | `.shots-wallaw-legacy-build/home/planche.png` |
| Équipe `/wallaw/legacy/equipe/` | `.shots-wallaw-legacy-build/wallaw-item/` | `.shots-wallaw-legacy-build/wallaw-item/planche.png` |
| 404 du site `/wallaw/legacy/404.html` | `.shots-wallaw-legacy-build/404-site/` | `.shots-wallaw-legacy-build/404-site/planche.png` |

La 404 racine (`__shoot-missing-page`, dossier `.shots-wallaw-legacy-build/404/`) n'est pas celle du site : ignorée.

## Chiffres (report.json)

| Mesure | Accueil | Équipe | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 0 (serious 0) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop | 140 ms | 56 ms | 60 ms |
| LCP mobile (throttle) | 1 096 ms | 1 196 ms | 892 ms |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop / mobile | 61 / 60 | 60 / 61 | 60 / 61 |
| Focus clavier : arrêts / sans focus visible / focus invisible / bloqué | 12 / 0 / 0 / non | 12 / 0 / 0 / non | 12 / 0 / 0 / non |
| Survol sans changement (`noHoverChange`) | 1 | 1 | 2 |
| Survol changement couleur seule (`colorOnly`) | 3 | 1 | 0 |
| Mouvement idle | non | non | non |

Notes : `consoleErr`, `failed` = 0 sur les 3 pages. Le FPS desktop est un plancher (rendu logiciel headless).

Point axe, page 404 racine (hors site, ignoré) : color-contrast x2, 1 petite cible.
Point axe, 404 du site : 0 violation.

## Audit (`audit.mjs`)

0 FAIL, 4 WARN :
- `/wallaw/legacy/equipe/` : phrase répétée 2 fois, « Inscrite au barreau de Namur depuis le 1er octobre 2022. »
- `/wallaw/legacy/mentions-legales/` : phrase répétée 2 fois, « WALLAW est une marque déposée et protégée. »
- site : pas de `robots.txt`
- site : pas de `sitemap`

Poids de la page la plus lourde (`/wallaw/legacy/`) : ~266 KB ; HTML 5, JS 1 (gz), CSS 4 (gz), polices 66, images 190.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh wallaw legacy`)

Aucune ligne ALERTE, « à juger » ou « montant sur ». Lignes émises :
- `== wallaw/legacy : 8 pages`
- lien 200 https://avocats.be/
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : dist/wallaw/legacy/404.html
- §9 : class="liste"> Diplôme d'études spécialisées en droit international et européen

## Pages non capturées par le crawl

Le crawl a capturé l'accueil et l'équipe seulement (`--crawl --nav`, 3 entrées avec la 404 du site). Restent à capturer :
- `/wallaw/legacy/charte/`
- `/wallaw/legacy/contact/`
- `/wallaw/legacy/honoraires/`
- `/wallaw/legacy/liens/`
- `/wallaw/legacy/mentions-legales/`
- `/wallaw/legacy/plan/`

## Anomalies d'outil

- `scripts/planche.py` : `opts=dict(zip(...))` lit les valeurs `--colonnes 4` et `--largeur 480` comme fichiers (« ignoré 4 », « ignoré 480 »). La planche est produite avec 4 colonnes et 480 px, mais ces deux lignes d'avertissement apparaissent à chaque appel.
