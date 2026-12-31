# QA revue 3 : yummy-ramen / raw-skills (faits)

Build : `dist/yummy-ramen/raw-skills/` (exit 0, 5 pages construites).
Serveur local : `http://127.0.0.1:4504/yummy-ramen/raw-skills/` (arrêté après les captures).
Captures : `shoot.mjs --crawl --nav` a produit 3 dossiers de page. Les pages `esprit/` et `infos/` ne sont pas capturées (l'audit les crawle, la capture non).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/yummy-ramen/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-raw-skills-revue3/home/planche.png` (1920 x 5280, 19 images) |
| La carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-raw-skills-revue3/yummy-ramen-item/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-raw-skills-revue3/yummy-ramen-item/planche.png` (1920 x 5280, 19 images) |
| 404 `/__shoot-missing-page-*` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-raw-skills-revue3/404/planche.png` (1920 x 5280, 19 images) |

Journaux : `.logs/yummy-ramen-raw-skills-revue3-shoot.log`, `.logs/yummy-ramen-raw-skills-revue3-audit.log`.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 règle `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Axe : contrastNeedsReview | 22 | 86 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 104 (`span.marque__nom`) | 64 (`h1#titre-carte`) | 40 (`p`) |
| LCP mobile (ms, throttle) | 1040 (`p.surtitre`) | 728 (`h1#titre-carte`) | 224 (`p`) |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments hors écran (offenders) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil » 128 x 20) |
| Éléments cachés WebGL (glHidden) | 0 | 0 | 0 |
| FPS défilement desktop (worst frame) | 60 (33 ms) | 60 (17 ms) | 60 (17 ms) |
| FPS défilement mobile (worst frame) | 60 (17 ms) | 60 (17 ms) | 61 (17 ms) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Clavier : drapeau skipLinkFirst | false (premier arrêt : « Aller au contenu ») | false (premier arrêt : « Aller au contenu ») | false (premier arrêt : « la page d'accueil ») |
| Clavier : sortie de page | non | non | oui, « (body: focus left the page) » après « Réalisé par » |
| Titre | Yummy Ramen · ramen à Namur, rue de Bruxelles | La carte · Yummy Ramen, Namur | Page introuvable · KYW |

Note : la mention « FPS desktop » est mesurée en headless sur GPU logiciel (plancher, pas une mesure réelle). Les chiffres mobiles sont ceux qui comptent (throttle 4x CPU, slow 4G).

## Audit (audit.mjs)

Quatre pages crawlées : `/`, `/carte/`, `/esprit/`, `/infos/`. Poids le plus lourd : `/carte/` (~393 KB ; html 6, JS 1 gz, CSS 6 gz, fonts 25, images 355).

Résultat : **0 FAIL, 7 WARN**.

Lignes WARN :
1. `/yummy-ramen/raw-skills/` : 5 tirets em/en dans le texte visible
2. `/yummy-ramen/raw-skills/carte/` : 3 tirets em/en dans le texte visible
3. `/yummy-ramen/raw-skills/esprit/` : 3 tirets em/en dans le texte visible
4. `/yummy-ramen/raw-skills/infos/` : 5 tirets em/en dans le texte visible
5. `/yummy-ramen/raw-skills/infos/` : phrase répétée 2 fois, « Rue de Bruxelles 26, 5000 Namur »
6. site : pas de `robots.txt`
7. site : pas de `sitemap`

## Écarts à noter

- Le shoot annonce 3 pages ; l'audit en crawle 4. `esprit/` et `infos/` n'ont pas de captures.
- La page 404 porte un contraste serious (footer, 4,36:1) : c'est le pied KYW, qui appartient au paquet `packages/kyw-footer`, non modifiable ici.
- Aucun fichier source modifié, aucun commit.
