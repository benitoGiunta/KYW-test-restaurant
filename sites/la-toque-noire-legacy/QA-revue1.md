# QA revue 1 — la-toque-noire / legacy (captures, faits uniquement)

Build : `sites/la-toque-noire-legacy` → `dist/la-toque-noire/legacy/` (exit 0, 4 pages générées).
Serveur local : `serve.mjs dist --port 4503`, arrêté après captures.
Dossier de captures : `/home/user/KYW-test-restaurant/.shots-la-toque-noire-legacy-revue1/`

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/la-toque-noire/legacy/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-legacy-revue1/home/planche.png` |
| Avis `/la-toque-noire/legacy/avis/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-legacy-revue1/la-toque-noire-item/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-legacy-revue1/la-toque-noire-item/planche.png` |
| Page 404 (URL inexistante, capturée par `--nav`) | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-legacy-revue1/404/planche.png` |

Note : la page Contact (`/contact/`) est crawlée par l'audit mais n'a pas de dossier de captures dans le shoot.

Planches : 19 images chacune, 1920 × 5280 px. `planche.py` a été lancé avec `--colonnes 4 --largeur 480` ; le script n'a pas reconnu ces options (il les traite comme des fichiers, « ignoré 4 », « ignoré 480 ») et a utilisé ses valeurs par défaut.

## Chiffres (report.json)

| Mesure | Accueil | Avis | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contrast à revoir (axe) | 4 | 0 | 0 |
| CLS desktop / mobile | 0,001 / 0,001 | 0,015 / 0,035 | 0 / n.d. |
| LCP desktop / mobile (ms) | 456 / 752 (`h1#h-hero`) | 424 / 748 (`h1#h-avis`, mobile `p.avis-texte`) | 36 / 212 (`p`) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < seuil desktop / mobile | 2 / 1 (ex. « Vins » 24×44, « Tous les avis » 70×18) | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| FPS scroll desktop / mobile | 60 / 61 | 60 / 60 | 61 / 61 |
| Temps de chargement desktop / mobile (ms) | 810 / 1436 | 809 / 1465 | 29 / 403 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible / focus non visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : premier arrêt = lien d'évitement | non (champ brut `skipLinkFirst: false` ; le premier arrêt relevé est « Aller au contenu ») | idem | idem |
| Survol : cibles testées / sans réaction | 7 / 0 | 6 / 0 | 2 / 2 |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |

Notes du rapport : FPS desktop mesuré en headless sur GPU logiciel (plancher, pas mesure matérielle) ; mobile en ralentissement CPU 4x et 4G lente (`throttled: true`).

## Audit (audit.mjs)

Résultat : **0 FAIL, 24 WARN**. 3 pages crawlées (accueil, avis, contact). Page la plus lourde : `/la-toque-noire/legacy/`, environ 851 KB (HTML 6, JS 1 gz, CSS 5 gz, polices 376 KB, images 463).

Lignes WARN (24, vérifiées dans le journal) :
- site : `no robots.txt`, `no sitemap` (2)
- polices TTF/OTF livrées au lieu de WOFF2 : 4 par page, sur les 3 pages (12)
- « fonts 376 KB (fewer weights, variable font, subset) » : 1 par page (3)
- `missing og:image` : accueil, avis, contact (3)
- phrase répétée : « Chaussée de Nivelles 338 5020 Namur (Temploux) » (2x sur accueil et contact) et « 12 h 00 à 14 h 30 et 18 h 30 à 22 h 00 » (5x sur accueil et contact) (4)
- Total : 2 + 12 + 3 + 3 + 4 = 24, conforme au décompte de l'audit.

Journal complet : `/home/user/KYW-test-restaurant/.logs/la-toque-noire-legacy-revue1-audit.log`.

## Divers

- Aucun fichier source modifié, aucun commit.
- Le champ `a11y.contrastNeedsReview` (4 sur l'accueil) est une liste de contrôles à vérifier manuellement, non des violations.
