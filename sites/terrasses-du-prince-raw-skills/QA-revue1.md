# QA revue 1 : terrasses-du-prince / raw-skills

Build : `sites/terrasses-du-prince-raw-skills` → `dist/terrasses-du-prince/raw-skills/` (exit 0, 5 pages, 116 entrées d'image).
Serveur local : `http://127.0.0.1:4504/terrasses-du-prince/raw-skills/` (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/terrasses-du-prince/raw-skills/` | `.shots-terrasses-du-prince-raw-skills-revue1/home/` | `.shots-terrasses-du-prince-raw-skills-revue1/home/planche.png` |
| Carte `/carte/` | `.shots-terrasses-du-prince-raw-skills-revue1/terrasses-du-prince-item/` | `.shots-terrasses-du-prince-raw-skills-revue1/terrasses-du-prince-item/planche.png` |
| 404 (page inexistante, générée par le crawl) | `.shots-terrasses-du-prince-raw-skills-revue1/404/` | `.shots-terrasses-du-prince-raw-skills-revue1/404/planche.png` |

Note : `planche.py` a traité `--colonnes 4 --largeur 480` comme fichiers (« ignoré ») et a produit une planche 1920 px de large, 4 colonnes par défaut.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations sérieuses | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : contraste à vérifier | 11 | 9 | 0 |
| LCP desktop (ms) | 132 | 108 | 40 |
| LCP mobile (ms) | 1696 | 1668 | 256 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop) | « 081 877 008 » 97×23 | « l'accueil » 63×23 ; « 081 877 008 » 97×23 | « la page d'accueil » 128×20 |
| Cibles tactiles petites (mobile) | « 081 877 008 » 97×23 | « l'accueil » 63×23 ; « 081 877 008 » 97×23 | « la page d'accueil » 128×20 |
| FPS scroll desktop / mobile | 61 / 58 | 60 / 59 | 61 / 60 |
| Mouvement réduit (texte masqué / animé) | 0 / non | 0 / non | 0 / non |
| Mouvement au repos | non | non | non |
| Focus clavier : sans focus visible / focus invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement premier | non | non | non |
| Survol sans changement (noHoverChange) | 1 (h-02 « Toute la carte ») | 0 | 2 (« la page d'accueil », « Réalisé par ») |

Le focus clavier de l'accueil passe par « Aller au contenu » puis les liens de navigation ; sur la carte, la séquence est identique puis les catégories (« Pour débuter », « Entrées », etc.). Sur la 404, le focus quitte la page après « Réalisé par ».

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 4
  - `/terrasses-du-prince/raw-skills/` : phrase répétée 2 fois, « Avenue des Combattants 95, 5030 Gembloux »
  - `/terrasses-du-prince/raw-skills/infos/` : 13 tirets cadratins/demi-cadratins dans le texte visible
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Audit : 4 pages explorées ; page la plus lourde `/carte/` (~586 Ko ; images 522, polices 50).

## Lignes à retenir

- Contraste insuffisant (AA) : `.kyw-footer__note` et un `span` à #6b787d sur #fbfaf8 (404 seulement, dans l'axe de la page d'erreur).
- Cibles tactiles sous 24 px : le numéro de téléphone (97×23) sur toutes les pages, et « l'accueil » (63×23) sur la carte.
