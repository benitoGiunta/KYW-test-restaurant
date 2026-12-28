# QA revue 2 : be-belge / raw-skills

Faits extraits des `report.json` et de l'audit. Build : `dist/be-belge/raw-skills/` (exit 0, 5 pages construites).
Serveur de test : `http://127.0.0.1:4504/be-belge/raw-skills/` (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche | Captures |
|---|---|---|---|
| Accueil (`/be-belge/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-revue2/home/planche.png` | 13 bureau, 6 mobile |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-revue2/be-belge-item/` | `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-revue2/be-belge-item/planche.png` | 13 bureau, 6 mobile |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-revue2/404/planche.png` | 13 bureau, 6 mobile |

Le crawl de `shoot.mjs` a produit 3 dossiers. L'audit a parcouru 4 pages (accueil, carte, `maison/`, `infos/`) : les pages `maison/` et `infos/` n'ont pas de dossier de captures.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| Axe : « à revoir » (contraste) | 23 | 42 | 0 |
| LCP bureau (ms) | 68 | 88 | 36 |
| LCP mobile (ms, throttlé) | 1000 | 896 | 208 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites (mobile) | 1 | 1 | 1 |
| Texte masqué (mouvement réduit) | 1 | 0 | 0 |
| Mouvement en réduit | non | non | non |
| Arrêts clavier | 12 | 12 | 3 |
| Clavier bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol : réactions | couleur 2, déplacement 5 | couleur 1, déplacement 6 | aucune (2 cibles) |

Détails utiles :
- Accueil, cible petite mobile : « Be Belge… et d'ailleurs, 160x20 » (logo).
- Accueil, premier arrêt clavier : « Aller au contenu » (premier arrêt de la liste `keyboard.stops`) ; le drapeau `skipLinkFirst` vaut pourtant false dans le rapport, à vérifier.
- LCP : élément `img.photo` sur les trois mesures à LCP renseigné.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 4
  - `/be-belge/raw-skills/` : phrase répétée 2 fois, « Dernier menu publié, prix à confirmer ».
  - `/be-belge/raw-skills/infos/` : 7 tirets cadratin ou demi-cadratin dans le texte visible.
  - site : pas de `robots.txt`.
  - site : pas de `sitemap`.
- Pages parcourues : 4. Page la plus lourde : `/be-belge/raw-skills/maison/`, environ 788 Ko (746 Ko d'images).

Journaux : `/home/user/KYW-test-restaurant/.logs/be-belge-raw-skills-revue2-build.log`, `...-shoot.log`, `...-audit.log`.
