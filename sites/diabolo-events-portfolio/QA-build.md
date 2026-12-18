# QA build : diabolo-events / portfolio

Serveur local : `dist/` servi sur http://127.0.0.1:4501 (arrêté après les captures). Chiffres issus des `report.json` et du journal d'audit. Aucun fichier source modifié.

## Pages et captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/diabolo-events/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-build/home/planche.png` |
| La carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-build/diabolo-events-item/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-build/diabolo-events-item/planche.png` |
| Page 404 témoin (`__shoot-missing-page`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-build/404/planche.png` |

Le crawl a trouvé 5 pages (accueil, carte, la-piste, entreprises, reservation) ; le shoot n'a capturé que 3 dossiers (accueil, carte, 404). Les pages la-piste, entreprises et reservation n'ont pas de dossier de captures.

Note planche : `scripts/planche.py` lit `--colonnes` et `--largeur` comme des fichiers ; ces deux valeurs sont ignorées avec un message « ignoré ». La planche reste produite (1920 px de large, 19 images par dossier).

## Chiffres par page (desktop / mobile)

| Mesure | Accueil | Carte | 404 témoin |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 2 nœuds `color-contrast` (3) | 1 règle `color-contrast` (2 nœuds, pied de page) |
| LCP desktop / mobile (ms) | 68 / 888 | 48 / 884 | 28 / 212 |
| CLS desktop / mobile | 0,011 / 0 | 0,001 / 0,01 | 0 / 0 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments hors cadre (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | 0 / 0 | 0 / 0 | 1 / 1 |
| Canvas WebGL masqué | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop | 60 | 60 | 60 |
| Clavier : focus sans indicateur visible | aucun | aucun | aucun |

Détail axe `color-contrast` :
- Carte : `.formule__prix > small` en #e3352b sur #f4eedf, 3,77:1 (seuil 4,5:1), 3 nœuds.
- 404 : `.kyw-footer__note` et un `span` en #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).

Clavier (ordre de tabulation) : accueil et carte commencent par le lien « Aller au contenu ». Sur la page 404, le focus sort de la page après deux arrêts (« la page d'accueil », « Réalisé par »).

## Audit (journal `.logs/diabolo-events-portfolio-build-audit.log`)

- Résultat : **0 FAIL, 9 WARN**.
- Pages crawlées : 5 ; page la plus lourde : la-piste (~554 Ko).
- WARN :
  - tirets em/en dans le texte visible : accueil (8), carte (3) ;
  - phrase répétée 2 fois « Du jeudi au dimanche dès 18 h, jusqu’au 7 février » : accueil, carte, la-piste, entreprises, reservation ;
  - site : pas de `robots.txt` ;
  - site : pas de `sitemap`.

Note : le sitemap est généré par Astro (`sitemap-index.xml` créé au build) ; l'audit ne le détecte pas à la racine.
