# QA revue 2 — yves-printz / portfolio (avocat-v1)

Build : `scripts/build-site.mjs sites/yves-printz-portfolio` → `dist/yves-printz/portfolio/` (38 pages, sans erreur).
Serveur local : `serve.mjs dist --port 4501`, arrêté après contrôle.
Note : une première tentative de capture a visé un serveur non démarré (ERR_CONNECTION_REFUSED) ; elle est remplacée par la capture ci-dessous.

## Pages capturées (3 types de page)

`shoot.mjs --crawl --nav` a retenu 3 pages représentatives. Dossiers de captures et planches :

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/yves-printz/portfolio/` | `.shots-yves-printz-portfolio-revue2/home/` | `.shots-yves-printz-portfolio-revue2/home/planche.png` |
| Fiche matière | `/yves-printz/portfolio/matieres/` | `.shots-yves-printz-portfolio-revue2/yves-printz-item/` | `.shots-yves-printz-portfolio-revue2/yves-printz-item/planche.png` |
| 404 | `/__shoot-missing-page-…` | `.shots-yves-printz-portfolio-revue2/404/` | `.shots-yves-printz-portfolio-revue2/404/planche.png` |

Les planches font 1920 × 5280 px (4 colonnes de 480 px, valeurs par défaut : `planche.py` ne lit pas `--colonnes` ni `--largeur`, ses options ont été ignorées). 19 images par planche.

## Chiffres par page (report.json)

| Indicateur | Accueil | Fiche matière | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sévérité serious) | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| Axe « needs review » (contraste) | 11 | 0 | 0 |
| LCP desktop | 108 ms (`p.panneau__resume`) | 52 ms (`h1`) | 24 ms (`p`) |
| LCP mobile | 976 ms (`p.scene__qui`) | 940 ms (`h1`) | 212 ms (`p`) |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0,021 | 0 | 0 |
| FPS scroll desktop (worst frame) | 60 (17 ms) | 60 (17 ms) | 61 (17 ms) |
| FPS scroll mobile (worst frame) | 60 (17 ms) | 60 (17 ms) | 60 (33 ms) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | 0 (desktop et mobile) | 0 (desktop et mobile) | 1 : « la page d'accueil » 128 × 20 px (desktop et mobile) |
| Texte masqué (réduction de mouvement) | 0 | 0 | 0 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) / lien d'évitement en premier | non / non | non / non | non / non |

Clavier, ordre des arrêts :
- Accueil : lien « Aller au contenu », « Yves Printz, avocat », Situations, Matières, Le cabinet, Honoraires, Contact, Prendre rendez-vous, téléphone, lien « Je veux divorcer… », boutons « Précédente » et « Suivante ».
- Fiche matière : lien d'évitement, marque, Situations, Matières, Le cabinet, Honoraires, Contact, Prendre rendez-vous, Droit civil, Rédaction de contrat, Rupture de contrats, Bail et location.
- 404 : lien « la page d'accueil », « Réalisé par », puis sortie du focus hors page.

Remarques du rapport : les FPS desktop sont mesurés en rendu logiciel headless (plancher, pas une mesure matérielle) ; les chiffres mobile sont ceux à retenir (4× ralentissement CPU, 4G lente).

Survol (hover) : des cibles réagissent au survol sur chaque page (couleur, soulignement, ombre, déplacement selon la cible) ; le détail est dans `hover` de chaque report.json.

## Audit (`audit.mjs`)

- 37 pages explorées (crawl).
- Page la plus lourde : `/yves-printz/portfolio/avocats/`, environ 323 Ko ; HTML 3, JS 5 (gz), CSS 5 (gz), polices 90, images 219.
- **0 FAIL, 10 WARN.**
  - 8 WARN « phrase répétée » sur la page d'accueil : « Vous devez faire face à une séparation… » (2×), « Nous pouvons répondre à ces questions… » (3×), « Me Yves Printz, avocat au barreau de Namur » (24×), « Licenciement, conflit… » (2×), « Nous pouvons vous aider dans la rédaction… » (4×), « Vous pouvez être confronté à une action… » (2×), « Le droit commercial concerne… » (3×), « Parfois, vous êtes confrontés… » (2×).
  - 2 WARN site : pas de `robots.txt`, pas de `sitemap` (côté audit ; le build produit pourtant `sitemap-index.xml`).
