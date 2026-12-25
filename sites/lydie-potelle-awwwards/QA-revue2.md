# QA revue 2 — lydie-potelle-awwwards (avocat-v3)

Build : `scripts/q.sh lydie-potelle-awwwards-revue2-build` exit 0 (`dist/lydie-potelle/awwwards/`).
Serveur : port 6006, `serving` en première ligne, vivant pendant les captures, arrêté ensuite.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/lydie-potelle/awwwards/` | `.shots-lydie-potelle-awwwards-revue2/home/` | `.shots-lydie-potelle-awwwards-revue2/home/planche.png` |
| Matières `/lydie-potelle/awwwards/matieres/` | `.shots-lydie-potelle-awwwards-revue2/lydie-potelle-item/` | `.shots-lydie-potelle-awwwards-revue2/lydie-potelle-item/planche.png` |
| 404 du site `/lydie-potelle/awwwards/404.html` | `.shots-lydie-potelle-awwwards-revue2/404-site/` | `.shots-lydie-potelle-awwwards-revue2/404-site/planche.png` |

La page `404/` du dossier de captures est la 404 racine de `dist/` (ignorée, cf. consigne). Les planches ont été vérifiées à l'œil : pas de page d'erreur navigateur, serveur resté vivant.

Pages non capturées par le crawl (à capturer par l'agent suivant) : la page « Rendez-vous » (citée comme page la plus lourde par l'audit : `/lydie-potelle/awwwards/rendez-vous/`) et les autres pages crawlées qui n'apparaissent pas dans le résumé (l'audit annonce 5 pages au total ; la liste exacte n'est pas dans le journal).

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Axe (sérieux) | CLS mobile / desktop | LCP mobile / desktop | Débordement H | Cibles tactiles trop petites (m/d) | Éléments cachés (GL) |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 (8 contraste à revoir) | 0 / 0 | 904 ms / 104 ms | non / non | 0 / 0 | 0 |
| Matières | 0 | 0 | 0 (6 contraste à revoir) | 0,004 / 0 | 1700 ms / 124 ms | non / non | 0 / 0 | 0 |
| 404 du site | 0 | 0 | 0 (9 contraste à revoir) | 0,007 / 0 | 872 ms / 80 ms | non / non | 0 / 0 | 0 |

FPS défilement : accueil 60 (mobile), Matières 59 (mobile). Desktop FPS : software GPU headless, plancher uniquement.

Clavier : accueil, Matières et 404 du site ont des arrêts de focus visibles sur les liens de navigation, le CTA et le lien « Aller au contenu » en premier arrêt. `noVisibleFocus` et `invisibleFocus` : 0 sur les trois pages du site.

Note hors périmètre : la 404 racine de `dist/` (non ciblée) porte une violation axe sérieuse `color-contrast` sur `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) et deux cibles tactiles réduites.

## Audit (`audit.mjs`)

0 FAIL, 2 WARN :
- WARN site : pas de robots.txt
- WARN site : pas de sitemap

## Contrôle métier (`agents/avocat/v3/controle-metier.sh`)

- ALERTE : aucune
- À juger :
  - `§9 : an>Master en gestion à finalité spécialisée en droit, ULiège<sp`
  - `§9 : s médicales ou techniques : choix des experts, coordination des évaluations`
  - `§9 : span>Master en droit à finalité spécialisée en gestion, ULiège<`
  - `pied KYW : surcharge ≥ 17 px (font-size:1.0625rem )`
- Montant sur (lignes « montant sur ») : aucune
- Liens vérifiés : `https://avocats.be/aide-juridique` 200, `https://avocats.be/deontologie` 200
- Code de déontologie lié sur 6 page(s) ; polices tierces : 0 ; mentions : protection des données présente ; 404 du site : `dist/lydie-potelle/awwwards/404.html`

## Problèmes relevés (faits)

- Aucun FAIL d'audit, aucune erreur console, aucune requête en échec, aucun débordement horizontal.
- Matières : LCP mobile 1700 ms (les autres pages ≤ 904 ms), CLS mobile 0,004.
- 404 du site : CLS mobile 0,007 (faible).
- WARN : robots.txt et sitemap absents.
- Contrôle métier : 4 lignes « à juger », aucune ALERTE.
- Serveur : port 6006 utilisé sans EADDRINUSE.
