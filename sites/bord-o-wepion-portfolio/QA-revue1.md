# QA revue 1 : bord-o-wepion, variante portfolio

Faits seulement (build, captures, audit). Build : `scripts/q.sh` exit 0, 7 pages, `dist/bord-o-wepion/portfolio/`.
Serveur local : `serve.mjs dist --port 4501`, arrêté après les captures.

## Captures

Dossiers et planches (planche = `planche.png`, 4 colonnes, 480 px) :

| Page | Dossier | Planche | Fichiers |
|---|---|---|---|
| Accueil `/bord-o-wepion/portfolio/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-portfolio-revue1/home/planche.png` | 37 fichiers |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-portfolio-revue1/bord-o-wepion-item/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-portfolio-revue1/bord-o-wepion-item/planche.png` | 39 fichiers |
| Page 404 (sonde `__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-portfolio-revue1/404/planche.png` | 27 fichiers |

Écart : l'audit crawle 6 pages (accueil, carte, écailler, terrasse, histoire, réservation), mais `shoot.mjs --crawl --nav` n'a produit que 3 dossiers (accueil, carte, 404). Les pages écailler, terrasse, histoire et réservation n'ont pas de capture dans ce run.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 règle : `color-contrast`, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| LCP mobile (ms) | 1044 (`span.nom__w`) | 884 (`p.lead`) | 228 (`p`) |
| LCP desktop (ms) | 100 (`span.nom__l1`) | 84 (`p.lead`) | 40 (`p`) |
| CLS mobile | 0,016 | 0 | 0 |
| CLS desktop | 0,031 | 0,001 | 0 |
| Débordement horizontal (mobile / desktop) | non / non | non / non | non / non |
| Cibles tactiles petites | 0 | 0 | 1 : « la page d'accueil » 128x20 (mobile et desktop) |
| Texte caché réduit / mouvement réduit | 0 / non | 0 / non | 0 / non |
| FPS défilement mobile / desktop | 60 / 60 | 60 / 60 | 61 / 61 (desktop headless, plancher) |
| Chargement mobile (ms, load / réglages) | 2677 / settled 4895 | 2009 / settled 4012 | 396 / settled 2343 |
| Survol | h-01 « Réserver » : transform ; h-02 « Réserver en ligne » : fond, bordure, transform | figure : transform et follower | `noHoverChange` sur les liens testés |
| Clavier | premier arrêt « Aller au contenu » ; pas de focus invisible ni bloqué | premier arrêt « Aller au contenu » ; pas de focus invisible ni bloqué | pas de focus invisible ni bloqué |
| Mouvement idle | oui, à `top` | oui, à `top` | non |
| Fichiers publiés (`files`) | 37 | 39 | 27 |

Titres : accueil « Bord'O | Brasserie au bord de la Meuse, Wépion » ; carte « La carte | Bord'O » ; 404 « Page introuvable · KYW ».

Note du rapport : les FPS desktop tournent en headless sur GPU logiciel (plancher, pas une mesure matérielle). Les chiffres mobiles sont à 4x de ralentissement CPU, slow 4G.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 10 WARN** sur 6 pages crawlées (poids le plus lourd : `/terrasse/`, environ 538 KB).

WARN :
- Phrase répétée 6x « 12:00 à 14:30, 18:30 à 22:30 » : accueil, carte, écailler, terrasse, histoire, réservation (6 WARN).
- Phrase répétée 2x « 4 € la boule / 8 € les deux boules » : carte.
- Phrase répétée 2x « 2 huîtres plates de Zélande 3/0 » : écailler.
- Site : pas de `robots.txt` à la racine de l'URL testée.
- Site : pas de `sitemap` à la racine de l'URL testée (le build a pourtant créé `sitemap-index.xml` dans `sites/bord-o-wepion-portfolio/dist`).

Journal complet : `/home/user/KYW-test-restaurant/.logs/bord-o-wepion-portfolio-revue1-audit.log`.
