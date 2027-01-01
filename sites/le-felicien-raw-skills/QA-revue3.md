# QA revue 3 — le-felicien / raw-skills

Faits uniquement (build, captures, audit). Aucun fichier source modifié.

## Build

- `scripts/build-site.mjs sites/le-felicien-raw-skills` : exit 0, 5 pages construites, sortie dans `dist/le-felicien/raw-skills/`.
- Journal : `/home/user/KYW-test-restaurant/.logs/le-felicien-raw-skills-revue3-build.log`

## Captures et planches

| Page | Dossier de captures | Planche | Captures |
|---|---|---|---|
| Accueil `/le-felicien/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue3/home/planche.png` | 39 fichiers PNG |
| Carte `/le-felicien/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue3/le-felicien-item/` | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue3/le-felicien-item/planche.png` | 40 fichiers PNG |
| Page absente (sonde du crawl) `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue3/404/planche.png` | 40 fichiers PNG |

- Résumé global : `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue3/summary.json`
- Les planches ont été générées sans les options `--colonnes` et `--largeur` : le script a affiché « ignoré » pour ces valeurs et produit une planche de 1920 × 5280 px (19 vignettes).

## Mesures par page (report.json)

| Mesure | Accueil | Carte | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (`color-contrast`) |
| Needs review axe (contraste) | 47 | — | — |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 108 (`img.scene__photo`) | 84 (`img`) | 44 (`p`) |
| LCP mobile (ms) | 780 (`header.entete`) | 800 (`header.entete`) | 256 (`p`) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Texte caché (reduced motion) | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : blocage | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Survol changement couleur seul | 0 | 0 | 0 |
| Survol recouvert | 0 | 0 | 0 |
| Animation au repos | non | non | non |

Le rapport de la sonde 404 n'est pas une page du site : les chiffres de cette ligne concernent la page d'erreur générée pour une URL inconnue.

## Audit (`audit.mjs http://127.0.0.1:4504/le-felicien/raw-skills/`)

- Résultat : **0 FAIL, 10 WARN**.
- Pages crawlées : 4. Page la plus lourde : `/le-felicien/raw-skills/`, environ 513 KB (HTML 5, JS 1 gz, CSS 3 gz, polices 40, images 464).

WARN :
1. `/le-felicien/raw-skills/` : 2 tirets em/en dans le texte visible.
2. `/le-felicien/raw-skills/` : phrase répétée 2 fois : « Avenue d'Ecolys 2 bte 3, 5020 Suarlée (Namur) ».
3. `/le-felicien/raw-skills/carte/` : 2 tirets em/en dans le texte visible.
4. `/le-felicien/raw-skills/maison/` : méta-description de 173 caractères (cible 50 à 160).
5. `/le-felicien/raw-skills/maison/` : 2 tirets em/en dans le texte visible.
6. `/le-felicien/raw-skills/infos/` : 16 tirets em/en dans le texte visible.
7. `/le-felicien/raw-skills/infos/` : phrase répétée 2 fois : « Avenue d'Ecolys 2 bte 3, 5020 Suarlée (Namur) ».
8. `/le-felicien/raw-skills/infos/` : phrase répétée 2 fois : « Instagram (nouvel onglet) Facebook (nouvel onglet) ».
9. site : pas de `robots.txt`.
10. site : pas de `sitemap`.

Journal de l'audit : `/home/user/KYW-test-restaurant/.logs/le-felicien-raw-skills-revue3-audit.log`
