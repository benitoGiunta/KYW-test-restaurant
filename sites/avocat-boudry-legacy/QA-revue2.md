# QA revue 2 — avocat-boudry, variante legacy

Faits seulement (build, captures, audit). Aucun fichier source modifié.

## Build

- `scripts/q.sh avocat-boudry-legacy-revue2-build` : exit 0, 12 pages construites, sitemap créé. Journal : `.logs/avocat-boudry-legacy-revue2-build.log`.

## Captures et planches

Dossier racine : `/home/user/KYW-test-restaurant/.shots-avocat-boudry-legacy-revue2/`

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocat-boudry/legacy/` | `.shots-avocat-boudry-legacy-revue2/home/` (40 fichiers) | `.shots-avocat-boudry-legacy-revue2/home/planche.png` |
| Cabinet `/cabinet-d-avocats-a-namur/` | `.shots-avocat-boudry-legacy-revue2/avocat-boudry-item/` (40 fichiers) | `.shots-avocat-boudry-legacy-revue2/avocat-boudry-item/planche.png` |
| Page 404 (URL inexistante, crawl) | `.shots-avocat-boudry-legacy-revue2/404/` (28 fichiers) | `.shots-avocat-boudry-legacy-revue2/404/planche.png` |

Rapport global : `.shots-avocat-boudry-legacy-revue2/summary.json`. Rapports par page : `<dossier>/report.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | Cabinet | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, impact serious, 2 nœuds) |
| Contraste à vérifier | 0 | 0 | 0 |
| LCP desktop (ms) | 60 | 40 | 44 |
| LCP mobile (ms) | 712 | 728 | 224 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil 128x20 ») |
| Éléments cachés (WebGL/glHidden) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Mouvement en réduit (`moving`) / texte caché | non / 0 | non / 0 | non / 0 |
| Survol : cibles testées | 7 | 7 | 2 |
| Survol : changement de couleur seul (colorOnly) | 4 | 4 | 0 |
| Survol : cible recouverte | 0 | 0 | 0 |
| Survol : aucun changement au survol | 2 | 1 | 2 |

Détail des points relevés :
- Accueil, survol colorOnly : `h-01 a "Prendre rendez-vous"`, `h-02 a "081 46 01 45"` (et 2 autres).
- 404, violation `color-contrast` : 2 nœuds ; cible petite : « la page d'accueil 128x20 » (desktop et mobile).

## Audit (`scripts/q.sh avocat-boudry-legacy-revue2-audit`)

- Résultat final : **0 FAIL, 14 WARN**. Journal : `.logs/avocat-boudry-legacy-revue2-audit.log`.
- WARN relevés :
  - `twitter:card` absent sur 11 pages (accueil, cabinet, domaines, conditions, contact, 4 domaines de prédilection, mentions, utilisation et vie privée).
  - Titre trop long : `/domaines-de-predilection/familial-divorce-garde-d-enfants/` (75 caractères, limite 70).
  - Site : pas de `robots.txt`, pas de `sitemap` (signalé par l'audit).
- Page la plus lourde : `/conditions-generales-et-tarifs/`, ~69 Ko.
