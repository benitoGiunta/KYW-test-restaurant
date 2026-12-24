# QA revue 3 — avocat-boudry, variante legacy (avocat-v1)

Faits uniquement, mesurés sur le build local (`dist/avocat-boudry/legacy/`, serveur `127.0.0.1:4503`). Aucune analyse de design.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-legacy-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-legacy-revue3/home/planche.png` |
| Fiche cabinet (`cabinet-d-avocats-a-namur/`) | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-legacy-revue3/avocat-boudry-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-legacy-revue3/avocat-boudry-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-legacy-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-legacy-revue3/404/planche.png` |

Remarque : la capture a traité 3 pages (accueil, fiche cabinet, 404) alors que l'audit a crawlé 11 pages. Les 8 autres pages (mentions, utilisation-et-vie-privee, conditions-generales-et-tarifs, contact, domaines, etc.) n'ont pas de dossier de captures dans cette passe.

Remarque : `planche.py` a reçu `--colonnes 4 --largeur 480` comme fichiers (options non reconnues, ignorées avec erreur « No such file or directory » dans le journal). Les planches ont été produites avec les réglages par défaut, 1920 × 5280 px, 19 images chacune.

## Chiffres par page

| Mesure | Accueil | Fiche cabinet | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 |
| Contrast à vérifier (axe) | 0 | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop | 56 ms (h1) | 32 ms (h1) | 28 ms (p) |
| LCP mobile | 712 ms (p.chapo) | 704 ms (p.chapo) | 224 ms (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (desktop) | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| FPS scroll desktop / mobile (minimum) | 60 / 60 | 60 / 61 | 61 / 60 |
| Clavier : focus invisible / sans focus visible / lien d'évitement en premier / focus bloqué | 0 / 0 / non / non | 0 / 0 / non / non | 0 / 0 / non / non |
| Mouvement réduit : texte caché / animations actives | 0 / non | 0 / non | 0 / non |

Détail des violations axe :
- 404 : `color-contrast` (serious), 2 nœuds, `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).

Ordre de focus clavier (accueil) : lien « Aller au contenu », logo / accueil, téléphone, navigation (Accueil, Le cabinet, Matières, Conditions et tarifs, Contact), CTA « Prendre rendez-vous », téléphone, cartes de matières.

## Audit (`audit.mjs`, 11 pages crawlées)

- Résultat : **0 FAIL, 14 WARN**.
- Pages les plus lourdes : `conditions-generales-et-tarifs/` (~69 Ko ; html 5, JS 1 gz, CSS 5 gz, polices 35, images 24).
- WARN relevés dans le journal (extraits) : `twitter:card` absent sur `mentions/` et `utilisation-et-vie-privee/` ; absence de `robots.txt` et de `sitemap` au niveau site.
- Journal complet : `/home/user/KYW-test-restaurant/.logs/avocat-boudry-legacy-revue3-audit.log`.

## Notes de mesure

- FPS desktop mesuré en headless sur GPU logiciel : plancher, pas une mesure matérielle.
- Mobile : ralentissement CPU x4, slow 4G ; LCP et FPS mobile sont les chiffres retenus.
- Aucun fichier source modifié, aucun commit.
